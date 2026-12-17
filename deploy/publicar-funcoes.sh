#!/usr/bin/env bash
# Copia as Edge Functions para o volume do edge-runtime e reinicia o container.
# Uso: deploy/publicar-funcoes.sh
set -euo pipefail
. "$(dirname "$0")/lib.sh"
[ -n "${SUPABASE_SSH:-}" ] || falta SUPABASE_SSH
[ -n "${FUNCTIONS_DIR:-}" ] || falta FUNCTIONS_DIR

# _shared fica ao lado das funções: elas importam ../_shared/app.settings.json
for d in _shared criar-checkout stripe-webhook; do
  rsync -az --delete "$RAIZ/supabase/functions/$d/" "$SUPABASE_SSH:$FUNCTIONS_DIR/$d/"
  echo "enviado: $d"
done
ssh "$SUPABASE_SSH" "docker restart $CONTAINER_FUNCTIONS" >/dev/null
echo "reiniciado: $CONTAINER_FUNCTIONS"
