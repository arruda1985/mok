# Carregado pelos outros scripts.
RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ -f "$RAIZ/deploy/.env.deploy" ]; then set -a; . "$RAIZ/deploy/.env.deploy"; set +a; fi
CONTAINER_DB="${CONTAINER_DB:-supabase-db}"
CONTAINER_FUNCTIONS="${CONTAINER_FUNCTIONS:-supabase-edge-functions}"

falta() { echo "Faltou configurar $1 em deploy/.env.deploy (modelo: deploy/.env.deploy.example)" >&2; exit 1; }

# psql_run [args do psql]: lê o SQL da entrada padrão
psql_run() {
  if [ -n "${DB_URL:-}" ]; then
    psql "$DB_URL" -v ON_ERROR_STOP=1 -q "$@"
  else
    [ -n "${SUPABASE_SSH:-}" ] || falta SUPABASE_SSH
    ssh "$SUPABASE_SSH" "docker exec -i $CONTAINER_DB psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q $*"
  fi
}
