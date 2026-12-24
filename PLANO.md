# Gabba — Plano do Produto

> Framework de estudo para concursos públicos. Cobaia: **BACEN**. Estrutura central: **Exercícios + Teoria**, alimentada por uma base de questões de provas anteriores.

---

## 1. Visão

Um app que, dado um **edital**, monta o caminho de estudo: teoria por tópico, questões de provas passadas por tópico, e um motor que decide o que estudar/revisar a seguir com base no desempenho.

**Princípio de design:** nada é específico do BACEN no código. O BACEN é só o primeiro *pacote de concurso* (dados + configuração). Um novo concurso = novo pacote, sem mexer no núcleo.

**Hipótese a validar com a cobaia:** estudar questões reais + teoria ancorada no tópico + revisão espaçada te leva a passar mais rápido do que o fluxo atual (PDFs + cursinho + caderno de questões avulso). Se funcionar pra você no BACEN, vira produto.

---

## 2. Escopo

### Dentro (MVP)
- Importar edital → árvore de Disciplinas > Tópicos.
- Base de questões históricas (BACEN + bancas relacionadas), classificadas por tópico.
- Teoria por tópico (resumos, links entre conceitos).
- Resolver questões (modo por tópico, por prova, simulado).
- Correção com gabarito + comentário.
- Caderno de erros e revisão espaçada.
- Painel de desempenho por disciplina/tópico.

### Fora (por enquanto)
- Multiusuário/pagamento, marketplace de conteúdo, app mobile nativo, vídeo-aulas, comunidade/fórum, correção de discursiva por IA (fase posterior).

---

## 3. Modelo de domínio (agnóstico de concurso)

```
Concurso ──< Edital (versão/ano) ──< Disciplina ──< Tópico ──< (Subtópico)
   │
   └── Banca (Cesgranrio, FGV, Cebraspe, FCC...)

Questão ──> Tópico (N:N, com confiança da classificação)
Questão ──> Prova (concurso, ano, banca, cargo, caderno)
Questão: enunciado, alternativas | certo/errado, gabarito, comentário, status (ativa/anulada/desatualizada)

Teoria ──> Tópico (N:N)   [markdown, versionado, com referências a fontes]

Usuário ──< Tentativa (questão, resposta, tempo, data)
Usuário ──< EstadoDeRevisão (item, próximo_agendamento, estabilidade)
```

Pontos importantes:
- **Questão ↔ Tópico é N:N e probabilística**: o mapeamento é feito por IA/regras e precisa de revisão humana nos casos de baixa confiança.
- **Anuladas e desatualizadas** (lei/norma mudou) precisam de flag — questão desatualizada ensina errado.
- **Formato por banca**: Cebraspe = Certo/Errado com penalidade por erro; Cesgranrio/FGV/FCC = múltipla escolha. O motor de simulado deve respeitar a regra de pontuação da banca.

---

## 4. Pacote de concurso e estrutura dos JSONs

Sem backend: tudo é **JSON estático** servido junto com o app Vue. Cada concurso é uma pasta de dados; o núcleo só lê esse formato.

```
public/data/
  index.json                         # lista de concursos disponíveis
  bacen-ti/
    concurso.json                    # metadados, banca, cargos, regras de pontuação
    conhecimentos.json               # EDITAL: conhecimentos > matérias > tópicos
    provas.json                      # catálogo de provas (de onde cada questão veio)
    materias/
      banco-de-dados/
        teoria.json                  # teoria por tópico
        questoes.json                # questões da matéria
      redes-de-computadores/
        teoria.json
        questoes.json
```

**Por que particionar por matéria:** o app carrega só o que o usuário abriu (lazy `fetch`), sem precisar de backend nem de um JSON de 20 MB. `conhecimentos.json` é pequeno e carrega sempre — é o índice de tudo.

**Hierarquia (a que você descreveu):** `Conhecimento` (ex.: Específicos, Gerais) → `Matéria` (ex.: Banco de Dados) → `Tópico` (ex.: Normalização). Questão e teoria apontam para matéria + tópicos por **id estável (slug)**, nunca por posição.

### 4.1 `conhecimentos.json` (o edital)
```json
{
  "edital": { "versao": "provisorio-2024", "status": "provisorio", "fonte": "edital anterior, aguardando novo" },
  "cargos": [{ "id": "analista-ti", "nome": "Analista — TI" }, { "id": "auditor", "nome": "Auditor" }],
  "conhecimentos": [
    {
      "id": "especificos",
      "nome": "Conhecimentos Específicos",
      "cargos": ["analista-ti"],
      "materias": [
        {
          "id": "banco-de-dados",
          "nome": "Banco de Dados",
          "peso": 1.0,
          "topicos": [
            { "id": "normalizacao", "nome": "Normalização" },
            { "id": "sql-consultas", "nome": "SQL: consultas e junções" }
          ]
        }
      ]
    }
  ]
}
```
`cargos` por conhecimento permite um mesmo concurso ter TI e Auditor com matérias parcialmente compartilhadas. `status: provisorio` deixa claro que o edital FGV ainda não saiu; quando sair, vira uma nova versão e re-mapeamos os tópicos.

### 4.2 `questoes.json` (por matéria)
```json
{
  "materia": "banco-de-dados",
  "questoes": [
    {
      "id": "q-fgv-2023-xxx-014",
      "prova": "fgv-2023-orgao-analista-ti",
      "numero": 14,
      "topicos": [{ "id": "normalizacao", "confianca": 0.9 }],
      "tipo": "multipla-escolha",
      "textoBase": null,
      "enunciado": "…",
      "alternativas": [{ "letra": "A", "texto": "…" }, { "letra": "E", "texto": "…" }],
      "gabarito": "C",
      "comentario": "…",
      "dificuldade": null,
      "status": "ativa",
      "vigencia": { "validaAte": null, "motivoDesatualizada": null },
      "revisado": false
    }
  ]
}
```
- `textoBase` compartilhado: guardar uma vez e referenciar por `textoBaseId` quando várias questões usam o mesmo texto.
- `status`: `ativa | anulada | desatualizada`.
- `confianca` + `revisado` alimentam a fila de revisão humana da classificação.
- `tipo`: `multipla-escolha | certo-errado` (FGV é majoritariamente múltipla escolha).

### 4.3 `provas.json` (rastreia a origem — essencial para a decisão de relevância)
```json
[
  {
    "id": "fgv-2023-orgao-analista-ti",
    "banca": "FGV",
    "orgao": "…",
    "ano": 2023,
    "cargo": "Analista de TI",
    "origem": "mesma-banca-outro-orgao",
    "aderencia": "alta",
    "urlOficial": "…",
    "gabaritoDefinitivo": true
  }
]
```
`origem`: `bacen-anterior` | `mesma-banca-outro-orgao` | `outra-banca`. `aderencia` (alta/média/baixa) mede quão parecida com o edital-alvo é a prova. Permite filtrar "só FGV, só TI, só últimos 5 anos".

### 4.4 `teoria.json` (por matéria)
```json
{
  "materia": "banco-de-dados",
  "topicos": [
    {
      "id": "normalizacao",
      "resumo": "…",
      "conteudo": "markdown…",
      "pontosCobrados": ["…"],
      "pegadinhas": ["…"],
      "fontes": [{ "titulo": "…", "url": "…" }],
      "questoesRelacionadas": ["q-fgv-2023-xxx-014"],
      "incidencia": { "questoesHistoricas": 12, "percentualMateria": 0.18 },
      "status": "rascunho"
    }
  ]
}
```
`incidencia` é calculada pelo pipeline (não à mão) e dirige a priorização. `status`: `rascunho | revisado`.

### 4.5 Progresso do usuário (fora dos JSONs de conteúdo)
Conteúdo é imutável e versionado no git; **progresso vive no navegador** (IndexedDB via Dexie, ou localStorage no início): tentativas, estado de revisão espaçada, caderno de erros. Como não há backend, incluir desde cedo **exportar/importar progresso em JSON** (backup e troca de dispositivo).

---

## 4.6 Achados do BCB 2024 (fonte: Cebraspe, Edital nº 1/2024)

Baixado em `fontes/bcb24-cebraspe/` (PDFs oficiais + texto extraído). Já virou o `conhecimentos.json` provisório.

- **A banca do último concurso foi o Cebraspe, não a FGV.** Formato **Certo/Errado**; cada erro anula um acerto (+1 / −0,5 / 0). Se a FGV assumir, o formato muda para múltipla escolha — por isso o schema suporta os dois, e o simulado deve ser configurável.
- **Cargo 2: Analista — TI.** Prova específica = 70 itens: Ciência de Dados 14, Segurança da Informação 7, Engenharia de Software 24, Infraestrutura 17, Bancos de Dados 4, Gestão em TI 4. Engenharia de Software + Infraestrutura = ~59% da prova.
- **Básicos (todos os cargos):** Português 25, Lógica e Estatística 10, Dir. Administrativo 5, Micro/Macroeconomia 10. Eliminatório: ≥10 pts nos básicos, ≥21 nos específicos, ≥36 no total (de 120).
- **Discursiva** (P3/P4) existe para TI → entra no escopo futuro; já temos prova e padrão de resposta baixados.
- Itens anulados existem (ex.: TI 53, 55, 56, 61, 101) → o campo `status: anulada` é necessário desde já.
- Fontes locais: provas `959_BCB_002_01` (TI) e `959_BCB_CB1_01` (básicos), gabaritos definitivos, justificativas de alteração de gabarito.

## 4.7 Base FGV (a banca do próximo concurso)

Importadas em `public/data/bacen-ti/` (scripts: `tools/extrair_prova_fgv.py`, `tools/montar_fgv_ti.py`; PDFs em `fontes/fgv/`):

| Prova | Questões de TI | Formato |
|---|---|---|
| TCE-GO 2024 — Analista de Controle Externo, TI (só as questões 61–100) | 40 | múltipla escolha A–E |
| STN 2024 — Auditor Federal de Finanças e Controle, TI (Transformação Digital) | 70 | múltipla escolha A–E |

- **A FGV cobra um escopo bem mais amplo que o Cebraspe**: além de Segurança, Dados/IA e Banco de Dados, caem Governança de TI (COBIT, ITIL 4, PMBOK, ISO 38500), Análise de Negócios (BABOK, BPM), Contratações de TI (Lei 14.133), Governo/Transformação Digital (IoT, blockchain, RA/RV, GTMI) e Redes. Esses grupos viraram matérias provisórias no edital (`especificos-fgv`).
- Estilo FGV: enunciados longos com situação-problema, afirmativas I/II/III, alternativas completas; STN usa texto-base compartilhado (campo `textoBase`).
- A classificação tópico↔questão foi feita à mão, lendo cada enunciado; `revisado: false`. O gabarito vem do PDF definitivo do **mesmo tipo de caderno** (ordem das questões muda entre tipos).
- Limites: questões que dependem de figura/imagem podem estar incompletas; enunciados com código SQL mantêm quebras de linha do PDF.
- **Incerteza de escopo**: o cargo de TI pode não existir no edital do BACEN 2026 (vagas anunciadas: Auditor e Técnico). Priorizar tópicos que aparecem em *ambas* as bancas.

## 5. Base de questões (maior risco do projeto)

### 5.1 Fontes — por ordem de segurança jurídica

| Fonte | Situação | Observação |
|---|---|---|
| Provas e gabaritos oficiais (sites das bancas, órgão, PCI Concursos como índice) | Material público | Melhor ponto de partida. PDFs, exigem parsing. |
| Datasets abertos / acervos públicos | Verificar licença caso a caso | Buscar antes de construir. |
| Plataformas comerciais (QConcursos, TEC, etc.) | **Scraping viola os termos de uso** | Não recomendo como base de produto. Ok só como referência manual pra conferir gabarito. |
| Questões autorais/geradas por IA com base no edital | Livre | Complemento, nunca substitui as reais; marcar como "não oficial". |

> ⚠️ Mesmo sendo cobaia pessoal, se o produto for comercializado, a origem da base precisa ser limpa desde o início. Decisão a tomar cedo.

### 5.2 Pipeline de ingestão

1. **Coleta**: baixar PDFs de prova + gabarito (por ano/cargo/caderno), guardar o original.
2. **Extração**: PDF → texto estruturado (enunciado, alternativas, imagens/tabelas). Usar extração de texto + LLM pra segmentar; OCR quando for escaneado.
3. **Normalização**: schema único, limpar cabeçalhos/rodapés, tratar textos-base compartilhados por várias questões.
4. **Gabarito**: cruzar com gabarito oficial **definitivo** (pós-recursos), marcar anuladas.
5. **Classificação**: mapear cada questão a tópicos do edital (LLM + embeddings), com score de confiança.
6. **Revisão humana**: fila para itens de baixa confiança / parse suspeito.
7. **Validação**: checks automáticos (nº de alternativas, gabarito presente, duplicatas, questão sem texto-base).
8. **Publicação** no pacote do concurso.

Métrica de qualidade: % de questões com gabarito válido + % com tópico confirmado + amostragem manual de 5% a cada carga.

---

## 6. Teoria

- Um arquivo markdown por tópico, no mesmo esqueleto: **conceito → pontos que a banca cobra → pegadinhas → exemplos → questões relacionadas**.
- Geração inicial assistida por IA a partir do edital, bibliografia e *das próprias questões* (o que a banca realmente cobra guia o que a teoria enfatiza).
- Toda afirmação factual/legal com fonte; revisão sua antes de "publicar".
- Link bidirecional: da questão errada → teoria do tópico; da teoria → questões do tópico.
- **Priorização por incidência**: estatística de quanto cada tópico cai historicamente decide a ordem de estudo.

---

## 7. Motor de estudo

- **Revisão espaçada** (FSRS ou SM-2) aplicada a questões erradas e a flashcards derivados da teoria.
- **Fila diária**: revisões vencidas + novos tópicos por prioridade (incidência × fraqueza × peso no edital).
- **Modos**: por tópico, por banca, por ano, simulado cronometrado (respeitando regra de pontuação).
- **Caderno de erros** com motivo do erro (não sabia / confundi / desatenção / tempo).
- **Painel**: acerto por disciplina/tópico, evolução, tempo médio, projeção vs. nota de corte histórica.

---

## 8. Arquitetura (decidida)

- **Front**: Vue 3 + Vite + TypeScript, Pinia (estado), Vue Router.
- **Sem backend**: dados em JSON estático (seção 4), carregados via `fetch` sob demanda e cacheados em memória.
- **Progresso**: IndexedDB (Dexie); `ts-fsrs` para revisão espaçada; export/import JSON.
- **Hospedagem**: qualquer host estático (GitHub Pages/Netlify) ou só `vite dev` local.
- **Pipeline de dados (offline, fora do app)**: scripts em `tools/` (Python ou Node) que leem PDFs/fontes, usam Claude para segmentar/classificar e **geram os JSONs**. O app nunca roda IA; só consome JSON pronto.
- **Validação**: JSON Schema para cada arquivo, rodando no pipeline e no CI — garante que dado quebrado não chega ao app.
- Busca/filtro no cliente (ex.: índice em memória por tópico/prova/ano), suficiente para dezenas de milhares de questões particionadas.

```
Mok/
  public/data/…        # pacotes de concurso (seção 4)
  src/                 # app Vue
  tools/               # pipeline de ingestão (offline)
  schemas/             # JSON Schemas
  PLANO.md
```

---


## 9. Fases

| Fase | Entrega | Critério de pronto |
|---|---|---|
| **0 — Fundação** | Schema, formato do pacote, repo, decisão de fontes | Pacote "vazio" do BACEN carrega no núcleo |
| **1 — Dados** | Edital do BACEN estruturado + pipeline de ingestão rodando em 1–2 provas | Provas importadas com gabarito e tópico, amostra validada |
| **2 — Exercícios** | Resolver questões por tópico + correção + histórico | Você consegue estudar de verdade um tópico ponta a ponta |
| **3 — Teoria** | Teoria dos tópicos de maior incidência + links com questões | Top ~20 tópicos cobertos |
| **4 — Motor** | Revisão espaçada, caderno de erros, fila diária, simulado | Usar como rotina diária por 2 semanas |
| **5 — Painel e escala** | Métricas, carga completa de provas históricas, 2º concurso como teste do framework | Novo concurso entra **sem alterar o núcleo** |

Fase 5 é o teste real da tese "framework pra todos os concursos".

---

## 10. Riscos

| Risco | Mitigação |
|---|---|
| Origem das questões (direitos autorais/ToS) | Partir de provas oficiais públicas; evitar scraping de plataformas |
| Qualidade do parsing de PDF (tabelas, fórmulas, imagens) | Revisão humana na fila + validações automáticas; começar por poucas provas |
| Classificação errada de tópico | Score de confiança + amostragem manual |
| Gabarito errado/anulada tratada como válida | Usar só gabarito definitivo; flag de anulada |
| Teoria gerada por IA com erro | Fonte obrigatória + revisão antes de publicar |
| Conteúdo desatualizado (legislação, normas do BC) | Campo de vigência por questão/teoria |
| Overengineering do "framework" antes de provar valor | Construir só pro BACEN; extrair abstração na Fase 5 |
| Você virar dev do app em vez de estudar | Fase 2 já é usável; estudar em paralelo ao build |

---

## 11. Decisões tomadas

| Tema | Decisão |
|---|---|
| Área | Tecnologia da Informação (possível mudança de cargo para Auditor — modelo suporta vários cargos) |
| Banca | FGV no próximo edital (ainda não publicado) → edital **provisório** baseado no BCB 2024 (Cebraspe, Certo/Errado) |
| Stack | Vue.js 3, sem backend, dados em JSON |
| Questões | Provas passadas do BACEN **+** provas FGV de mesmo nível em outras instituições (marcadas por `origem` e `aderencia`) |

## 12. Perguntas em aberto

1. **Cargo**: confirmar se entra só TI, só Auditor, ou ambos (muda quais matérias carregamos primeiro).
2. **Fonte das provas**: partir dos PDFs oficiais (limpo, mais trabalho) — confirma?
3. **Meta de prazo**: data estimada da prova, para dimensionar o MVP.
4. **Discursiva**: entra no escopo?

## 13. Próximo passo

1. Subir o projeto Vue + Vite + TS e carregar o pacote de exemplo em `public/data/bacen-ti/` (já criado com dados de **exemplo**).
2. Escrever os JSON Schemas.
3. Montar o `conhecimentos.json` provisório (edital anterior do BACEN TI) e catalogar as provas FGV candidatas em `provas.json`.
4. Rodar o pipeline em 1–2 provas para validar parsing e classificação antes de investir em telas.

## 14. Base FGV como eixo (decisão de 12/12/2026)

O edital do BC/FGV ainda não saiu. O estudo parte da **base de provas FGV** já realizadas para TI/Auditor; quando o edital sair, ele é cruzado com os tópicos da base (conhecimentos.json "especificos-fgv" é provisório).
Importadas: TCE-GO 2024 (40), STN 2024 Transf. Digital (70), STN 2024 Infra (70), SEF-MG 2023 TI (35, ~20% anuladas), TCE-SC 2026 (30) + BCB 2024 Cebraspe (70) = 315 questões.
Próximos: filtro por banca FGV no simulado, painel "o que a FGV mais cobra", teoria de Governança de TI/Infra, ferramenta de cruzamento edital × base.

Revisão de 12/12/2026: relatórios em fontes/revisao/, correções em tools/aplicar_revisao.py (roda junto com montar_fgv_ti.py; rode montar_bcb2024_ti.py antes dele).

Feito em 12/12/2026: teoria marcada como revisada (aprovação do usuário); filtro de banca no simulado (FGV por padrão); painel "O que a FGV mais cobra".

12/12/2026: matérias básicas importadas (fontes/extra/*.json, unidas por tools/montar_extras.py). Total 480 questões, 143 tópicos com teoria. A teoria nova está como rascunho.

## 15. Planos grátis e pago (pedido em 12/12/2026; arquitetura proposta, a confirmar)

- **Grátis:** histórico só na sessão do navegador (sessionStorage); nada é gravado no banco.
- **Pago (Stripe):** histórico completo salvo no banco e disponível em qualquer dispositivo.
- **Arquitetura proposta:** Vue estático + Supabase (login, Postgres com RLS, Edge Functions) + Stripe Checkout e Customer Portal. O plano do usuário é definido só pelo webhook do Stripe no servidor, nunca pelo navegador.
- **Dados:** perfis(user_id, plano, stripe_customer_id, valido_ate), sessoes, tentativas. Escrita de histórico só com plano ativo (regra no banco).
- **Ordem:** 1) camada de armazenamento no app (sessão × banco) · 2) login · 3) tabelas e regras · 4) Stripe em modo de teste · 5) publicar · 6) produção.
- **Antes de cobrar:** verificar direito de uso das questões da FGV/Cebraspe; termos de uso e privacidade (LGPD); revisar a teoria em rascunho.

### 15.1 Direitos autorais (texto trazido pelo usuário em 13/12/2026)
Conclusão do texto: uso permitido se o que se vende é o serviço (filtros, estatísticas, comentários), não os cadernos.
**Não confirmado:** a base citada (art. 8º, IV, Lei 9.610/98) lista tratados, leis, decisões judiciais e "demais atos oficiais"; é discutível que alcance questões de prova. Confirmar com advogado antes de cobrar.
Regras adotadas: não servir PDFs das provas; não usar logo da FGV; aviso de "não oficial"; comentários só próprios; manter crédito de autor/fonte dos textos de apoio; só provas de concursos públicos.
Sugestão do texto a decidir: limite grátis de 10 questões por dia.

### 15.2 Implementado em 13/12/2026
Login, /planos (1, 3 e 6 meses, pagamento único; preços em supabase/functions/_shared/app.settings.json), /desempenho (só pago), histórico grátis em sessionStorage, migração do histórico antigo para a conta paga, migration SQL com RLS e funções criar-checkout / stripe-webhook.
Testado só no modo demonstração. **Não testado:** Supabase real, SQL, funções e Stripe (passos no README).
Fora do MVP: reembolso automático, recuperação de senha, login social, limite diário do grátis.

15/12/2026: rodada 2 de provas FGV (fontes/extra/r2-*.json): base com 2.178 questões em 53 provas (2.108 FGV), sem duplicatas. Pendente: revisão independente do material novo e questões com gabarito oficial discutível.

15/12/2026 — mudança de rumo: o app é de uso pessoal e não será publicado. O histórico passa a ficar em SQLite local (dados/mok.db, API em server/). Login, planos e Stripe continuam no código, mas ficam desligados no modo local. Próximo: usar o histórico para montar o plano de estudo (o que errar mais, o que revisar).

15/12/2026: guia dos erros (/guia) e explicações por questão em public/data/bacen-ti/explicacoes.json; tools/erros_sem_explicacao.mjs lista os erros novos para o Claude explicar.

17/12/2026 — publicação: o lado do repositório está pronto para Supabase self-hosted (sun7.cloud): `deploy/` (migrations, funções, app, verificador), `Dockerfile`, `.env.example`. Falta subir o Supabase, configurar Stripe em teste e rodar `node deploy/verificar.mjs`. Nada disso foi testado contra um Supabase real.

17/12/2026 — mudança de rumo: sem mensalidade por enquanto. O app é gratuito; a conta serve só para guardar o histórico (qualquer conta logada grava o próprio, sem plano). Apoio voluntário por Pix e Bitcoin em `/apoiar` (dados em `src/apoio.json`). Planos, Stripe e Edge Functions foram arquivados em `arquivo/stripe/`; migration `20261218000000_historico_gratis.sql` remove a exigência de plano nas políticas. Riscos que continuam: direito autoral das questões FGV/Cebraspe (receber apoio não elimina a dúvida do item 15.1), LGPD/termos/privacidade, cadastro aberto sem confirmação por e-mail (bots) e sem SMTP.

18/12/2026 — antes de divulgar: a página de apoio (Pix e Bitcoin) foi removida; primeiro captar usuários, depois pedir ajuda. O código está no histórico do git (commit anterior a esta remoção). Também entraram limites de tamanho e de linhas por conta (`20261219000000_limites.sql`), CSP no HTML do build e DOMPurify na teoria.

18/12/2026 — o app passou a se chamar **Gabba** (domínio gabba.ia.br, registrado no Registro.br). O nome antigo "Mok" continua só em identificadores internos (arquivo dados/mok.db, chaves mok.* do navegador, cabeçalho x-mok, schema mok_deploy), para não perder histórico nem quebrar o que já está instalado.

22/12/2026 — o Gabba deixa de ser só concurso: seletor de concurso/certificação (index.json), tipos novos de questão (multipla-resposta, sim-nao, sequencia, associacao; gabarito continua string, sem mudar o banco), `proporcao` e `escala` por concurso.json (a proporção BACEN 2024 saiu do código). Primeiro pacote novo: `ai-103` (Microsoft, 72 questões autorais baseadas no skills measured de 16/04/2026; não oficiais). Validador genérico: tools/validar_pacote.mjs. Os tipos novos contam tudo ou nada (a Microsoft pode dar crédito parcial).

23/12/2026 — `ai-103` passou de 72 para 200 questões autorais (128 novas: planejar 36, IA generativa e agentes 43, visão 17, texto e fala 16, extração 16), reforçando os tópicos que tinham 2–4 questões. Links de referência conferidos (todos respondem; gravados com os caminhos novos `learn.microsoft.com/azure/foundry/...`). Continuam não oficiais: conferir pela referência quando algo parecer estranho.
