# Publicar o Mok (Supabase self-hosted + app estático)

Duas partes independentes: o **Supabase** (login, banco, funções do Stripe) e o **app** (arquivos estáticos).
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
| `FUNCTIONS_VERIFY_JWT` | `false` — o `config.toml` não vale no self-hosted; sem isso o gateway barra o webhook do Stripe |
| `SMTP_*` + `SMTP_ADMIN_EMAIL` | para o e-mail de confirmação (ou `ENABLE_EMAIL_AUTOCONFIRM=true` para testar) |

Segredos das funções: o `docker-compose.yml` do Supabase, no serviço `functions`, em `environment:`, acrescente

```yaml
      APP_URL: ${APP_URL}
      STRIPE_SECRET_KEY: ${STRIPE_SECRET_KEY}
      STRIPE_WEBHOOK_SECRET: ${STRIPE_WEBHOOK_SECRET}
```

e ponha os três valores no `.env`. (`SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY` o compose já repassa.)
`APP_URL` é o endereço do app (vira o CORS e o retorno do Stripe).

Rede: só o proxy HTTPS (Kong, 8000) fica público. Não exponha o Postgres nem o Studio.

## 2. Enviar banco e funções (desta máquina)

```bash
cp deploy/.env.deploy.example deploy/.env.deploy   # preencha ssh e caminhos
deploy/aplicar-migrations.sh      # cria tabelas, RLS e creditar(); roda cada migration uma vez
deploy/publicar-funcoes.sh        # copia criar-checkout, stripe-webhook e _shared; reinicia o edge-runtime
```

## 3. Stripe

Webhook em `https://<api>/functions/v1/stripe-webhook`, eventos `checkout.session.completed` e
`checkout.session.async_payment_succeeded`. Comece com chaves de teste (`sk_test_...`).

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
node deploy/verificar.mjs https://mok.sun7.cloud
```

Testa Auth, as tabelas e o RLS, o bloqueio de `creditar()`, as duas funções, o CORS e o estado do cadastro por e-mail.
Depois, ponta a ponta: criar conta → comprar com o cartão de teste do Stripe (`4242 4242 4242 4242`) → conferir que o plano ativou e o histórico passou a ser salvo.

## Backup

O app local usa `npm run backup` (SQLite). No Supabase, agende `pg_dump` do container do banco e copie para fora da máquina:
`docker exec supabase-db pg_dump -U postgres -d postgres -n public -n auth > mok-$(date +%F).sql`
