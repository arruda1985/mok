#!/usr/bin/env bash
# Compila o app (com as variáveis de .env.production.local) e envia o dist/ por rsync.
# Alternativa: docker build (ver Dockerfile na raiz).
# Uso: deploy/publicar-app.sh
set -euo pipefail
. "$(dirname "$0")/lib.sh"
[ -n "${APP_SSH:-}" ] || falta APP_SSH
[ -n "${APP_DIR:-}" ] || falta APP_DIR
cd "$RAIZ"

if [ -f .env.production.local ]; then set -a; . ./.env.production.local; set +a; fi
[ -n "${VITE_SUPABASE_URL:-}" ] && [ -n "${VITE_SUPABASE_ANON_KEY:-}" ] \
  || { echo "Faltam VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (.env.production.local; modelo: .env.example)" >&2; exit 1; }

npm run build
rsync -az --delete dist/ "$APP_SSH:$APP_DIR/"
echo "publicado em $APP_SSH:$APP_DIR"
