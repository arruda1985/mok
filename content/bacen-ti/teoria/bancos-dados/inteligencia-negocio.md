---
status: revisado
fontes:
  - Kimball Group — Four-Step Dimensional Design Process | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/four-4-step-design-process/
  - Kimball Group — Dimensional Modeling Techniques | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/
  - Kimball & Ross, The Data Warehouse Toolkit 3ª ed., cap. 1 (excerto Wiley) | https://catalogimages.wiley.com/images/db/pdf/9781118530801.excerpt.pdf
  - AWS — What is a data lake? | https://aws.amazon.com/what-is/data-lake/
---
## Resumo

BI = transformar dados em informação para decisão: **ETL/ELT** alimenta um **data warehouse** (modelado dimensionalmente, Kimball) ou um **data lake**; consultas OLAP, *dashboards* e **data mining** consomem esses dados. A FGV cobra Kimball (granularidade, fatos × dimensões, 4 passos), ETL, DW × data lake e técnicas de mineração.

## Conceitos

- **Processo de design dimensional (Kimball), 4 passos em ordem**: 1) selecionar o processo de negócio; 2) declarar a granularidade (*grain*); 3) identificar as dimensões; 4) identificar os fatos.
- **Granularidade**: nível de detalhe de cada linha da tabela fato (ex.: uma linha por produto vendido numa transação). Todas as linhas de uma tabela fato devem estar no **mesmo grão** (evita dupla contagem). Evento de medição ↔ uma linha na fato.
- **Tabela fato**: medidas de desempenho de eventos do processo de negócio; profunda (muitas linhas) e estreita; ~90% do espaço do modelo; tem duas ou mais FKs para dimensões e PK composta por subconjunto delas; não se gravam zeros para "sem atividade" (fatos esparsos). Tipos de grão: **transação**, **snapshot periódico**, **snapshot acumulado** (+ *factless*).
- **Aditividade**: fatos **aditivos** (somam em todas as dimensões, ex.: valor vendido), **semiaditivos** (saldo: não somam no tempo), **não aditivos** (preço unitário, razões). Kimball prefere armazenar componentes aditivos e derivar razões.
- **Tabela dimensão**: contexto textual — o "**quem, o quê, onde, quando, como e por quê**" do evento; larga (50–100 atributos é comum), menos linhas; fonte das restrições, agrupamentos e rótulos dos relatórios. Chave substituta (*surrogate*), dimensões conformadas, matriz de barramento, SCD tipos 0–7, dimensão degenerada, *junk*, *snowflake*.
- **Esquema estrela** (fato + dimensões desnormalizadas) × **floco de neve** (dimensões normalizadas).
- **Arquiteturas**: Kimball (barramento de data marts com dimensões conformadas) × Inmon/CIF (*hub-and-spoke*, EDW normalizado alimentando marts); data marts independentes são desaconselhados por Kimball.
- **ETL**: **Extração** (das fontes) → **Transformação** (limpeza, filtragem, padronização, agregação, regras de negócio, *lookup* de chaves) → **Carga** (no DW). **ELT**: carrega primeiro e transforma no destino (comum em lake/nuvem).
- **DW × Data lake**: DW guarda dados estruturados em esquema definido antes (*schema-on-write*), otimizado para SQL/relatórios; data lake é repositório centralizado de dados estruturados e não estruturados em qualquer escala (IoT, redes sociais, logs), estrutura definida na leitura (*schema-on-read*), em geral em armazenamento de objetos — não necessariamente num SGBD.
- **OLAP**: *drill-down/roll-up*, *slice*, *dice*, *pivot*; ROLAP, MOLAP, HOLAP. Workload de DW é majoritariamente leitura/cargas em lote.
- **Data mining** (tarefas típicas): classificação, regressão, **agrupamento** (clustering), **associação** (regras, ex.: Apriori), detecção de anomalias, sumarização. ETL e limpeza são **pré-processamento**, não técnicas de mineração.

## O que a banca cobra

- **FGV SEFAZ-MG 2023 Q25** — conceitos de Kimball, marcar a **incorreta**. Pelo livro, a incorreta é a que diz que "todo o contexto descritivo está pautado nas **tabelas de fato** (quem, o quê, onde...)" — isso é papel das **dimensões**. Os 4 passos citados (processo → grão → dimensões → fatos) estão **corretos** → **C**.
- **FGV SEFAZ-MG 2023 Q26** (**anulada**) — fatos da tabela fato (Kimball 2013), marcar a incorreta. Envolvia granularidade, estimativa de linhas da fato, grão por transação ou por linha de transação e fatos derivados (lucro bruto "sempre calculado no momento da consulta"). A recomendação exata de Kimball sobre armazenar ou calcular fatos derivados fica **a confirmar**.
- **FGV STN 2024 (Transf. Digital) Q68** — DW × data lake: I (DW com esquema definido otimiza SQL) e II (lake recebe dados de sensores/mídias com formatos diversos) corretas; III (ambos via SGBD e ETL) errada → **D (I e II)**.
- **FGV STN 2024 (Infra) Q42** — técnicas típicas de data mining: **Associação, Agrupamento e Regressão** → **A**.
- **FGV TCE-GO 2024 Q89** — o "T" do ETL: dados **limpos, filtrados, agregados ou modificados** conforme requisitos de negócio → **E**.
- **Cebraspe BCB 2024 Q116** — "Em um DW, deadlocks causados por grande fluxo de dados são fator crítico de desempenho" → **Errado** (DW é orientado a leitura/cargas em lote; deadlock é preocupação típica de OLTP).

## Pegadinhas

- Ordem dos 4 passos: **grão antes** de dimensões e fatos.
- Contexto descritivo = **dimensão**; medida numérica = **fato**.
- Saldo é **semiaditivo** (não soma no tempo); preço unitário é **não aditivo**.
- Data lake **não** é sinônimo de SGBD nem exige ETL clássico (muitas vezes ELT, *schema-on-read*).
- Extração/Transformação/Carga e "limpeza" não são técnicas de mineração.
