---
status: revisado
fontes:
  - Boyce–Codd normal form (Wikipedia) | https://en.wikipedia.org/wiki/Boyce%E2%80%93Codd_normal_form
  - Armstrong's axioms (Wikipedia) | https://en.wikipedia.org/wiki/Armstrong%27s_axioms
  - Oracle 19c SQL Reference — Using Subqueries | https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Using-Subqueries.html
---
## Resumo

Modelagem de dados progride por níveis de abstração (**conceitual → lógico → físico**) e usa a teoria de **dependências funcionais (DF)** e **formas normais** para eliminar redundância. A FGV cobra principalmente BCNF com DFs + `CREATE TABLE` (colunas `unique` = chaves candidatas), axiomas de Armstrong e níveis de modelo.

## Conceitos

- **Níveis**: **conceitual** (MER/DER, independente de SGBD: entidades, atributos, relacionamentos, cardinalidades) → **lógico** (modelo relacional: tabelas, PK/FK, normalização) → **físico** (SGBD específico: tipos, índices, partições, *tablespaces*).
- **DF** X → Y: valores de X determinam os de Y. **Superchave**: determina todos os atributos. **Chave candidata**: superchave mínima. **Atributo primo**: pertence a alguma chave candidata.
- **Axiomas de Armstrong**: **reflexividade** (Y ⊆ X ⇒ X → Y), **aumento** (X → Y ⇒ XZ → YZ), **transitividade** (X → Y e Y → Z ⇒ X → Z). Regras derivadas: **decomposição** (X → YZ ⇒ X → Y e X → Z), **união** (X → Y e X → Z ⇒ X → YZ), **pseudotransitividade** (X → Y e YZ → W ⇒ XZ → W), composição.
- **1FN**: atributos atômicos, sem grupos repetitivos/multivalorados. **2FN**: 1FN + nenhum atributo não primo depende de **parte** de chave candidata composta. **3FN**: 2FN + nenhum não primo depende transitivamente da chave (para toda DF não trivial X → A, X é superchave **ou** A é primo). **BCNF**: para toda DF não trivial X → Y, **X é superchave** (sem a exceção do atributo primo; mais estrita que 3FN). **4FN**: trata **dependências multivaloradas**. **5FN**: dependências de junção.
- **Truque FGV (BCNF + DDL)**: colunas `not null unique` são chaves candidatas declaradas. Se uma coluna é `unique` mas nenhuma DF faz dela determinante de tudo, o conjunto de DFs está incompleto; a DF "que falta" é a que liga essa coluna a uma chave já existente (tornando-a superchave). Já uma DF com lado esquerdo **não chave** (ex.: E → A, quando E não é unique) **viola** BCNF.
- **Subconsultas (Oracle)**: no `FROM` = *inline view*; no `WHERE` = *nested subquery* (até 255 níveis no WHERE); **correlacionada** quando referencia coluna da consulta externa; **escalar** retorna um valor (uma linha, uma coluna). Subconsultas podem retornar uma ou várias linhas (*single-row* × *multiple-row*, usadas com `IN`, `ANY`, `ALL`, `EXISTS`).

## O que a banca cobra

- **FGV STN 2024 (Transf. Digital) Q60** — T(A,B,C,D,E), DFs A↔B, A→C, B→D, B→E, D→B; DDL com A, B, C, D `unique`. Chaves pelas DFs: A, B, D. C é `unique` mas não determina nada → falta **C → D** (C passa a ser superchave) → **B**. Alternativas como E → A violariam BCNF (E não é chave).
- **FGV STN 2024 (Infra) Q40** — T(C,H,N,P), DFs C→H, C→P, C→N, P→C; H, C, P `unique`. H é `unique` sem determinar nada → falta **H → P** → **B**.
- **FGV STN 2024 (Transf. Digital) Q61** (**anulada**) — dedução inválida pelos axiomas de Armstrong (todas as alternativas parecem válidas: reflexividade, transitividade, decomposição, aumento).
- **FGV STN 2024 (Transf. Digital) Q70** — níveis progressivos: **conceitual – lógico – físico** → **B**.
- **FGV SEFAZ-MG 2023 Q28** (**anulada**) — subconsultas no Oracle. Pelo conteúdo: verdadeiras II (podem retornar várias tuplas) e III (aninhadas = colocadas dentro de outras subconsultas); falsas I (só uma tupla) e IV (correlacionadas **referenciam** colunas externas).
- **Cebraspe BCB 2024 Q115** — "3FN = não existir dependência multivalorada/campos repetidos" → **Errado** (campos repetidos/atômicos é 1FN; dependência multivalorada é 4FN; 3FN trata dependência transitiva).

## Pegadinhas

- BCNF ⇒ 3FN, mas não o contrário (3FN tolera X → A com A primo).
- Dependência **multivalorada** → 4FN, não 3FN.
- `unique` + `not null` no DDL = chave candidata; leia o DDL junto com as DFs.
- Ordem dos modelos: conceitual antes do lógico; "modelo funcional" não faz parte dessa sequência.
- Subconsulta correlacionada **referencia** a consulta externa (é reexecutada por linha, logicamente).
