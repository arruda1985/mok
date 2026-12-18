# Publicar o Mok (Supabase + app estático)

Duas partes independentes: o **Supabase** (login e banco) e o **app** (arquivos estáticos).
O app precisa só de duas coisas do Supabase: a URL pública da API e a `ANON_KEY`.

## 1. Configurar o Supabase (na máquina dele)

No `.env` do `docker compose` oficial do Supabase:

| Variável | Valor |
|---|---|
| `POSTGRES_PASSWORD`, `JWT_SECRET`, `DASHBOARD_PASSWORD`, etc. | gere os seus, nada de padrão |
| `ANON_KEY`, `SERVICE_ROLE_KEY` | gerados a partir do `JWT_SECRET` (gerador na doc do Supabase) |
| `SITE_URL` | endereço do app, ex. `https://mok.sun7.cloud` |
| `ADDITIONAL_REDIRECT_URLS` | o mesmo endereço |
| `API_EXTERNAL_URL` / `SUPABASE_PUBLIC_URL` | endereço público da API, ex. `https://api.sun7.cloud` |
| `SMTP_*` + `SMTP_ADMIN_EMAIL` | para o e-mail de confirmação (ou `ENABLE_EMAIL_AUTOCONFIRM=true` para testar) |

Não há mais Edge Functions nem segredos do Stripe: o app só usa Auth e o banco.

Rede: só o proxy HTTPS (Kong, 8000) fica público. Não exponha o Postgres nem o Studio.

## 2. Banco

No sun7, a cada publicação do app o painel aplica `supabase/migrations/*.sql` em ordem, uma vez cada. Sem o sun7, rode `deploy/aplicar-migrations.sh` (precisa de ssh ou `DB_URL`).
As migrations não são idempotentes: nunca edite uma já aplicada, crie outra.

## 3. Apoio (Pix e Bitcoin)

Preencha `src/apoio.json` antes do build. Nada de segredo ali: são dados públicos de recebimento.

## 4. Publicar o app

```bash
cp .env.example .env.production.local     # URL da API e ANON_KEY
deploy/publicar-app.sh                    # build + rsync para APP_SSH:APP_DIR
# ou, com Docker:
docker build -t mok --build-arg VITE_SUPABASE_URL=... --build-arg VITE_SUPABASE_ANON_KEY=... .
```

`deploy/nginx.conf` serve o `dist/` (a imagem Docker já o usa). Ponha HTTPS na frente (Caddy, Traefik, nginx + certbot).
O app é aberto no navegador, então a `ANON_KEY` fica visível: é normal, quem protege os dados é o RLS.

## 5. Conferir

```bash
node deploy/verificar.mjs                    # Auth, tabelas e RLS
node deploy/verificar.mjs --usuario-teste    # cria uma conta de teste e confere o que um usuário logado pode e não pode
```

A conta de teste fica no banco; apague no Studio → Authentication.

## Backup

O app local usa `npm run backup` (SQLite). No Supabase, agende `pg_dump` do container do banco e copie para fora da máquina:
`docker exec supabase-db pg_dump -U postgres -d postgres -n public -n auth > mok-$(date +%F).sql`
