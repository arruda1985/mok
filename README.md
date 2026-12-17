# Mok

App de estudo para concursos (cobaia: BACEN — TI). Vue 3 + Vuetify + Pinia, sem backend: conteúdo em JSON estático (`public/data/`), progresso no navegador.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

- `public/data/<concurso>/` — edital, provas e questões por matéria (ver PLANO.md, seção 4)
- `tools/` — scripts de ingestão (PDF do Cebraspe → JSON)
- `fontes/` — PDFs oficiais baixados (não vão para o build)

Regenerar questões do BCB 2024 (TI):
```bash
python3 -I tools/extrair_prova_cebraspe.py fontes/bcb24-cebraspe/pdf/959_BCB_002_01.PDF fontes/bcb24-cebraspe/pdf/GAB_DEFINITIVO_959_BCB_002_01.PDF /tmp/ti_raw.json
python3 -I tools/montar_bcb2024_ti.py /tmp/ti_raw.json
```

## Histórico no seu computador (uso pessoal)

O histórico de erros e acertos fica num arquivo SQLite: `dados/mok.db` (fora do git). Não precisa de conta, rede, Docker nem instalar banco; usa o SQLite embutido no Node.

- **Estudar no dia a dia:** `npm run estudar` e abrir http://localhost:4310 (compila o app e sobe a API local).
- **Desenvolver:** `npm run dev` (a mesma API roda dentro do Vite, em http://localhost:5173).
- **Backup:** `npm run backup` grava uma cópia em `dados/backups/`. Funciona com o app aberto. Copie essa pasta de vez em quando para outro disco ou nuvem.
- **Histórico antigo (feito antes do banco):** ele está no navegador, no endereço onde você usava o app (http://localhost:5173). Abra o app **uma vez nesse endereço, com `npm run dev`**: ele é copiado para o banco e removido do navegador.
- A API só responde ao próprio computador e à própria página; outros sites não conseguem ler nem gravar.

## Contas e pagamento (opcional, não usado no uso pessoal)

Para publicar com Supabase self-hosted, veja [deploy/README.md](deploy/README.md) (scripts, Dockerfile e verificador). Os passos abaixo são para o Supabase na nuvem.


Preços e períodos: `supabase/functions/_shared/app.settings.json` (em centavos; o app e o servidor leem o mesmo arquivo).

Sem configuração, `npm run dev` abre em modo demonstração (compra simulada). Para ligar de verdade (Stripe em modo de teste):

1. Crie o projeto no Supabase e copie URL e chave anônima para `.env.local` (modelo em `.env.example`).
2. `npx supabase login && npx supabase link --project-ref <ref> && npx supabase db push`
3. No Supabase, em Authentication → URL Configuration, informe o endereço do app.
4. `npx supabase secrets set STRIPE_SECRET_KEY=sk_test_... APP_URL=https://seu-app`
5. `npx supabase functions deploy criar-checkout && npx supabase functions deploy stripe-webhook`
6. No Stripe, crie um webhook para `https://<ref>.supabase.co/functions/v1/stripe-webhook` com os eventos `checkout.session.completed` e `checkout.session.async_payment_succeeded`, e grave o segredo: `npx supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...`
