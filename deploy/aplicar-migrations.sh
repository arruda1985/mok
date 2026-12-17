#!/usr/bin/env bash
# Aplica supabase/migrations/*.sql no Postgres do Supabase self-hosted, uma vez cada (em transação).
# Uso: deploy/aplicar-migrations.sh
set -euo pipefail
. "$(dirname "$0")/lib.sh"

echo 'create schema if not exists mok_deploy; create table if not exists mok_deploy.migracoes (nome text primary key, aplicada_em timestamptz not null default now());' | psql_run

for f in "$RAIZ"/supabase/migrations/*.sql; do
  nome="$(basename "$f")"
  ja="$(echo "select 1 from mok_deploy.migracoes where nome = '$nome'" | psql_run -tA)"
  if [ -n "$ja" ]; then echo "já aplicada: $nome"; continue; fi
  echo "aplicando:   $nome"
  { echo 'begin;'; cat "$f"; echo; echo "insert into mok_deploy.migracoes (nome) values ('$nome');"; echo 'commit;'; } | psql_run
done
# o PostgREST guarda o esquema em cache
echo "notify pgrst, 'reload schema'" | psql_run
echo ok
