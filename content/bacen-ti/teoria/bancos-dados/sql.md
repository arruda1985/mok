---
status: revisado
fontes:
  - PostgreSQL — Comparison Functions and Operators (NULL) | https://www.postgresql.org/docs/current/functions-comparison.html
  - PostgreSQL — REVOKE | https://www.postgresql.org/docs/current/sql-revoke.html
  - SQL Server — WITH common_table_expression | https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql
  - Oracle 19c SQL Reference — Using Subqueries | https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Using-Subqueries.html
---
## Resumo

SQL é a linguagem declarativa padrão dos SGBDs relacionais: DDL (`CREATE/ALTER/DROP`), DML (`SELECT/INSERT/UPDATE/DELETE`), DCL (`GRANT/REVOKE`), DTL/TCL (`COMMIT/ROLLBACK`). A FGV (STN 2024) cobrou **muito** SQL prático sobre uma tabela `IPCA(ano, mes, indice)` (23 anos × 12 meses = 276 linhas): subconsultas correlacionadas, `EXISTS/NOT EXISTS`, agregação, `NULL` e lógica de três valores, remoção de duplicatas e preenchimento de lacunas.

## Conceitos

- **Ordem lógica do SELECT**: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY`. Agregação (`max`, `avg`…) **não** pode aparecer direto no `WHERE`; use subconsulta (`where salto = (select max(salto) from v1)`) ou `HAVING`.
- **GROUP BY**: uma linha por grupo; `select avg(indice) from ipca group by mes` → 12 linhas, 1 coluna.
- **Subconsultas**: escalar, de várias linhas (`IN`, `ANY`, `ALL`, `EXISTS`), no `FROM` (*inline view*/tabela derivada — precisa de parênteses; em vários SGBDs, de alias), **correlacionadas** (referenciam a consulta externa). Um `SELECT` pode conter várias subconsultas. "Máximo por grupo" com empates: `NOT EXISTS (select ... where x.grupo = t.grupo and x.valor > t.valor)` ou `valor = (select max(valor) ... where grupo = t.grupo)`.
- **CTE** (`WITH nome AS (...)`): conjunto de resultados nomeado e temporário, válido no escopo de **um** `SELECT/INSERT/UPDATE/DELETE/MERGE`; pode ser recursiva (âncora `UNION ALL` membro recursivo; `MAXRECURSION` padrão 100 no SQL Server); não é materializada nem armazenada como objeto.
- **NULL e lógica de três valores**: comparações com `NULL` (`=`, `<>`, `<`, `>`) resultam em **UNKNOWN**; nunca escreva `= NULL`, use `IS NULL`. `NOT UNKNOWN` = UNKNOWN. `TRUE OR UNKNOWN` = TRUE; `FALSE OR UNKNOWN` = UNKNOWN; `FALSE AND UNKNOWN` = FALSE; `TRUE AND UNKNOWN` = UNKNOWN. `WHERE`/`CASE WHEN` só aceitam TRUE (UNKNOWN se comporta como falso). `IS DISTINCT FROM` trata NULL como valor comparável. Agregados ignoram NULL (exceto `COUNT(*)`).
- **DCL**: `GRANT priv ON obj TO u [WITH GRANT OPTION]`; `REVOKE [GRANT OPTION FOR] priv ON obj FROM u [CASCADE|RESTRICT]`. Sem `GRANT OPTION FOR`, revoga o privilégio **e** a opção de concessão. Um usuário só revoga o que **ele** concedeu diretamente; privilégios dependentes (repassados) são revogados com `CASCADE` (PostgreSQL usa `RESTRICT` por padrão e falha se houver dependentes). Superusuário age como se fosse o dono do objeto.
- **Duplicatas idênticas**: sem coluna que distinga as linhas, `DELETE ... WHERE EXISTS (linha idêntica)` apaga todas as cópias; solução clássica: coluna temporária única (sequence/identity/`ROW_NUMBER`) e apagar as que têm "irmã" com id menor; ou `SELECT DISTINCT` para tabela nova.
- **Tuning (orientações comuns no Oracle)**: `UNION ALL` evita a eliminação de duplicatas do `UNION`; `EXISTS` no lugar de `DISTINCT` em junções que só testam existência; **bind variables** permitem reutilizar o cursor/plano em cache (*shared pool*). Sobre `IN` × `EXISTS`, a orientação difundida é preferir `EXISTS` com subconsultas (que só testa existência).

## O que a banca cobra

- **FGV STN 2024 (Transf. Digital) Q56** — ano/mês de maior salto com empates: `select ano, mes, salto from v1 where salto = (select max(salto) from v1)` → **B** (agregado não pode ir direto no WHERE).
- **Q57** — mês(es) de maior índice por ano: `select ano, mes from ipca where not exists (select ... from ipca x where x.ano = ipca.ano and x.indice > ipca.indice)` → **B**.
- **Q58** — índice acumulado anual com 12 autojunções: trecho faltante `(select distinct ano from IPCA) Y` → **C** (tabela derivada entre parênteses, um ano por linha; sem `distinct` multiplicaria linhas).
- **Q59** — recompor meses apagados com índice nulo: só **II** funciona (produto cartesiano `distinct ano` × `distinct mes` + `not exists`) → **C**. I e III partem só de pares (ano, mês) que ainda existem.
- **Q62** — linha (A=10, B=20, C=null): x1..y3 = **0, 1, 0, 0, 0, 0** → **B** (`not C is null` é falso; `C = null`/`B <> null` são UNKNOWN e sua negação também; `C < A or C > A` UNKNOWN).
- **FGV STN 2024 (Infra) Q36** — mínimo por mês (correlacionada por `mes`) produz **no mínimo 12** linhas; mínimo por ano produz **no mínimo 23** (empates aumentam) → **C**.
- **Q37** — `select avg(indice) from IPCA group by mes order by mes` → **doze linhas com uma coluna numérica** → **A**.
- **Q38** — numeração sequencial: `select 12*(ano-(select min(ano) from ipca)) + mes ordem,* from ipca i order by ano, mes` → **E**.
- **Q39** — remover linhas duplicadas idênticas: só **III** (coluna temporária auto-incremento/sequence + `delete ... exists`) funciona → **E**. "except one" não existe; II apagaria todas as cópias.
- **Q41** — T(X=10, Y=20, Z=null), qual retorna 1: `where (Z is null or Z = null)` → **A** (TRUE OR UNKNOWN = TRUE).
- **FGV TCE-GO 2024 Q70** — GRANT/REVOKE: USR_0100 recebeu `SELECT, UPDATE ON DADOS_PROCESSO WITH GRANT OPTION`; após o REVOKE de UPDATE, permanece com **consulta (SELECT) com direito de propagação** → **C**. (A prova original traz "DADO_PARTE" e "USR_00101" nos comandos — grafias diferentes das tabelas/usuários do enunciado; não se sabe se é erro de digitação ou intencional. Como o REVOKE foi emitido pelo DBA, vale lembrar que no PostgreSQL o superusuário revoga "como se fosse o dono"; o UPDATE repassado por USR_0100 seria privilégio dependente, exigindo `CASCADE`. Nada disso afeta a letra C.)
- **FGV TCE-SC 2026 Q89** — isolar a média por órgão/mês antes da consulta principal, de forma legível no T-SQL → **Common Table Expression** → **B**.
- **FGV SEFAZ-MG 2023 Q29** (**anulada**) — tuning Oracle (UNION ALL × UNION; IN × EXISTS; EXISTS × DISTINCT; bind variables). Pela literatura usual, a 1ª, a 3ª e a 4ª são V e a 2ª é F (preferir EXISTS a IN). Essa sequência não aparecia entre as opções, o que é coerente com a anulação.
- **Cebraspe BCB 2024 Q114** — "No SELECT podem-se incluir várias subqueries na mesma instrução" → **Certo**.

## Pegadinhas

- `= NULL` nunca é verdadeiro; `NOT (UNKNOWN)` continua UNKNOWN.
- `max()` no `WHERE` é erro; precisa de subconsulta ou `HAVING`.
- Tabela derivada no `FROM` exige parênteses (alternativa sem parênteses está errada).
- `REVOKE` sem `GRANT OPTION FOR` tira privilégio **e** opção; privilégios repassados exigem `CASCADE`.
- CTE não é *view* nem tabela temporária: vale só para a instrução seguinte e não é materializada (SQL Server).
- `COUNT(*)` conta NULLs; `COUNT(col)` e `AVG(col)` ignoram.
