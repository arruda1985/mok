# Gabba

App de estudo para concursos (cobaia: BACEN — TI). Vue 3 + Vuetify + Pinia, sem backend: conteúdo em JSON estático (`public/data/`), progresso no navegador.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

- `public/data/<concurso>/` — edital, provas e questões por matéria (ver PLANO.md, seção 4)
- `tools/` — scripts de ingestão (PDF do Cebraspe → JSON)
- `fontes/` — PDFs oficiais baixados (não vão para o build)

### Vários concursos e certificações

Cada pasta em `public/data/<id>/` é um pacote (listado em `public/data/index.json`); o seletor no menu lateral troca o concurso ativo. Hoje: `bacen-ti` e `ai-103` (Microsoft, questões autorais).

Tipos de questão (`tipo`) e formato do `gabarito` (sempre string, ≤ 50 caracteres):

| tipo | gabarito | campos |
|---|---|---|
| `certo-errado` | `C` ou `E` | — |
| `multipla-escolha` | uma letra (`B`) | `alternativas` |
| `multipla-resposta` | letras certas em ordem (`AC`) → "marque 2" | `alternativas` |
| `sim-nao` | um `S`/`N` por item (`SNS`) | `itens` (afirmações) |
| `sequencia` | letras na ordem certa (`CADB`); as que sobram são distratores | `alternativas` |
| `associacao` | uma letra de alternativa por item (`BACD`) | `itens` + `alternativas` |

No `concurso.json`, opcionais: `proporcao` (simulado no formato da prova) e `escala` (ex.: 0–1000 com aprovação 700).

```bash
node tools/montar_ai103.mjs        # fontes/ai-103/questoes.json → public/data/ai-103/
node tools/validar_pacote.mjs      # confere todos os pacotes (ou: ... ai-103)
```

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

## Contas

O Gabba é gratuito. A conta (e-mail e senha, via Supabase) só serve para guardar o histórico de estudo; sem conta o histórico vale só na aba aberta. Não há plano pago.

- **Publicar com Supabase self-hosted:** veja [deploy/README.md](deploy/README.md).
- **Cobrança (arquivada):** o código do Stripe (Edge Functions e preços) está em `arquivo/stripe/`, fora de `supabase/` para não ser publicado. As tabelas `perfis` e `pagamentos` e a função `creditar()` continuam no banco, sem uso.
