---
status: revisado
fontes:
  - UK Government — The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - UK Government — Meet the data quality dimensions | https://www.gov.uk/government/news/meet-the-data-quality-dimensions
  - IBM — Data quality dimensions | https://www.ibm.com/docs/en/DSXDOC/wsj/quality/dq-dimensions.html
  - Pandas — Package overview (tratamento de faltantes) | https://pandas.pydata.org/docs/getting_started/overview.html
---
## Resumo

Qualidade de dados = adequação dos dados ao uso. Avaliada por **dimensões**; as seis "primárias" do DAMA UK (white paper de 2013), adotadas pelo governo britânico, são **completude, unicidade, pontualidade (timeliness), validade, acurácia e consistência**. Na ciência de dados, a qualidade é tratada no pré-processamento (limpeza, deduplicação, faltantes, outliers) e governada por processos do DMBOK (perfilamento, regras, monitoramento).

## Conceitos

- **Dimensões (DAMA UK)**:
  - **Acurácia**: o dado reflete a realidade (cor dos olhos "azul" é válida mas incorreta se forem castanhos).
  - **Completude**: todos os valores obrigatórios estão presentes.
  - **Unicidade**: cada entidade registrada uma única vez (sem duplicatas).
  - **Validade**: conforme formato, tipo, domínio e faixa definidos (cor "pálida" é inválida).
  - **Consistência**: grau em que os valores de um conjunto de dados **não contradizem outros valores que representam a mesma entidade** (Government Data Quality Framework, citando DAMA UK) — vale dentro de um conjunto ou entre conjuntos/sistemas.
  - **Pontualidade/atualidade (timeliness)**: grau em que o dado é um reflexo preciso do período que representa e está disponível quando necessário (Government Data Quality Framework).
  - O conjunto não é universal: fornecedores trocam ou acrescentam dimensões (ex.: integridade, conformidade, precisão).
- **Atividades**: *data profiling* (perfilamento), definição de regras e métricas, limpeza (*data cleansing*), padronização, deduplicação/*matching*, enriquecimento, monitoramento contínuo e tratamento de causa raiz; papéis de *data owner*/*data steward*.
- **Pré-processamento em ciência de dados**: valores faltantes (remoção, imputação por média/mediana/moda/modelo; pandas usa NaN), outliers (escore Z = (x − μ)/σ, IQR), duplicatas, tipos/formatos, normalização/padronização, inconsistências de categorias.
- "*Garbage in, garbage out*": modelo não corrige dado ruim.

## O que a banca cobra

- **Cebraspe BCB 2024 Q56** (**anulada**) — "a consistência dos dados é crucial para sua qualidade, pois **garante que não haja** discrepâncias entre conjuntos de dados ou dentro do mesmo conjunto"; gabarito preliminar **Certo**; anulada porque, segundo a justificativa oficial, "o emprego da expressão 'garante que não haja discrepâncias' prejudicou o julgamento objetivo do item" (consistência é grau/objetivo, não garantia absoluta).
- Nenhuma questão FGV deste tópico na base; esperar identificação de dimensões a partir de exemplos (duplicata → unicidade; campo vazio → completude; formato errado → validade; valor errado mas válido → acurácia; dado desatualizado → pontualidade; sistemas divergentes → consistência).

## Pegadinhas

- **Validade ≠ acurácia**: um valor pode estar no formato certo e ainda ser falso.
- Duplicidade é problema de **unicidade**, não de completude.
- Dimensões variam entre autores (DAMA UK × DMBOK × ISO/IEC 25012); responda pelo enunciado.
- Afirmações absolutas ("garante que não haja") costumam ser o erro do item.
