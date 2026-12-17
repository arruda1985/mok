---
status: rascunho
fontes:
  - SOFTEX — Programa MPS.BR (guias do modelo MPS-SW) | https://softex.br/mpsbr/
  - CMMI Institute — CMMI | https://cmmiinstitute.com/cmmi
---
## Resumo

CMMI e MPS.BR são modelos de **maturidade/capacidade de processo** de software. Eles dizem *o que* a organização deve alcançar em cada nível (resultados/práticas esperados), não *como* implementar. O MPS.BR (MPS-SW, da SOFTEX) é a adaptação brasileira, compatível com o CMMI, mas com mais degraus (níveis G a A) para facilitar a adoção por pequenas e médias empresas.

## Conceitos

- **CMMI (representação por estágios), níveis de maturidade**:
  1. **Inicial**: processos imprevisíveis, sucesso depende de heróis.
  2. **Gerenciado**: projetos gerenciados: requisitos, planejamento, monitoramento, medição, gerência de configuração, garantia da qualidade, fornecedores. Políticas e procedimentos básicos **por projeto**.
  3. **Definido**: processos padronizados **na organização** e adaptados (*tailoring*) a cada projeto.
  4. **Quantitativamente gerenciado**: controle estatístico de processo, objetivos quantitativos de qualidade e desempenho.
  5. **Em otimização**: melhoria contínua, análise de causas, inovação.
- **MPS.BR (MPS-SW)**, níveis G (mais baixo) → A:
  - **G (parcialmente gerenciado)**: Gerência de Projetos e Gerência de Requisitos. A *rastreabilidade bidirecional* entre requisitos, atividades e produtos de trabalho é um resultado esperado da Gerência de Requisitos.
  - **F (gerenciado)**: acrescenta medição, garantia da qualidade, gerência de configuração, aquisição e portfólio.
  - **E (parcialmente definido)**: processo definido para o projeto a partir dos processos-padrão da organização (adaptação), treinamento, avaliação e melhoria do processo organizacional.
  - **D, C**: engenharia (requisitos, projeto e construção, integração, V&V), riscos, decisão.
  - **B, A**: gestão quantitativa e melhoria contínua (equivalem aos níveis 4 e 5 do CMMI).
- A correspondência aproximada é: G+F ≈ CMMI 2; E+D+C ≈ CMMI 3; B ≈ 4; A ≈ 5.

## O que a banca cobra

- **FGV CVM 2024, Analista TI — Sistemas (tarde), q. 39**: organização com políticas e procedimentos básicos para gerenciar requisitos, recursos, prazos e custos dos projetos → **nível 2 — gerenciado** (B).
- **FGV CVM 2024, Analista TI — Sistemas (tarde), q. 1**: processo geral com ciclo de vida e lista de tarefas; o resultado esperado mínimo citado pela banca é o do **nível G** ligado à **rastreabilidade bidirecional** entre requisitos, atividades e produtos de trabalho (B). (Gabarito oficial B; a redação dos resultados esperados do guia MPS-SW vigente está **a confirmar**.)

## Pegadinhas

- Nível 2 do CMMI é "gerenciado" (projeto); "definido" (nível 3) exige processo-padrão **organizacional**.
- No MPS.BR o nível **G** é o mais baixo e o **A** o mais alto (ordem inversa do alfabeto).
- Validação de requisitos por protótipos e treinamento organizacional **não** são resultados do nível G.
- "Gerenciado quantitativamente" (4) ≠ "em otimização" (5).
