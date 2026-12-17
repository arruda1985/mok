---
status: revisado
fontes:
  - PostgreSQL — Using EXPLAIN | https://www.postgresql.org/docs/current/using-explain.html
  - PostgreSQL 16 — Release notes | https://www.postgresql.org/docs/16/release-16.html
  - Oracle 19c SQL Tuning Guide — Query Optimizer Concepts | https://docs.oracle.com/en/database/oracle/oracle-database/19/tgsql/query-optimizer-concepts.html
  - B-tree (Wikipedia) | https://en.wikipedia.org/wiki/B-tree
---
## Resumo

SQL é declarativo: o **otimizador** escolhe o "como". Ele transforma a consulta, estima custos com base em **estatísticas** e escolhe o **plano de execução** de menor custo. Índices (principalmente **árvore B/B+**) reduzem I/O. A FGV cobra: definição de plano de consulta, componentes do otimizador Oracle, `EXPLAIN` do PostgreSQL e propriedades formais da árvore B.

## Conceitos

- **Otimizador Oracle** (3 componentes, em sequência): **query transformer** (reescreve a consulta, ex.: `OR` → `UNION ALL`), **estimator** (estima custo de cada plano a partir de estatísticas do dicionário) e **plan generator** (compara planos, escolhe o de menor custo e passa ao *row source generator*).
- **Medidas do estimator**: **selectivity** (fração de linhas selecionadas, 0 a 1; em igualdade = 1/nº de valores distintos), **cardinality** (nº de linhas retornadas por operação; coluna *Rows* do plano), **cost** (unidades de trabalho: I/O, CPU, memória; não é tempo e não compara consultas diferentes).
- **Plano de execução/consulta**: sequência (árvore) de operações (acesso a tabela/índice, junções, ordenações) com estimativas de custo/linhas/tempo. Oracle: `EXPLAIN PLAN`; PostgreSQL: `EXPLAIN`.
- **EXPLAIN (PostgreSQL)**: mostra o plano escolhido pelo planejador como árvore de nós, com `cost=inicial..total`, `rows`, `width`. *Startup cost* = custo até a 1ª linha; *total cost* = até o fim; o planejador minimiza o custo total do topo, mas com `LIMIT` (ou consultas que só precisam de poucas linhas) o custo inicial pesa. Custos em unidades arbitrárias (`seq_page_cost = 1.0`). `EXPLAIN ANALYZE` **executa de fato** a consulta e mostra tempos e linhas reais (cuidado com DML: use `BEGIN ... ROLLBACK`); `BUFFERS` mostra páginas lidas/acertos. PG16 adicionou a opção `GENERIC_PLAN`. `EXPLAIN` **não** altera dados nem estrutura física.
- **Nós comuns**: Seq Scan, Index Scan, Index Only Scan, Bitmap Index/Heap Scan; junções Nested Loop, Hash Join, Merge Join.
- **Árvore B (grau mínimo t, definição de Cormen)**: todas as folhas no **mesmo nível**; cada nó tem no máximo **2t − 1** chaves; todo nó exceto a raiz tem no mínimo **t − 1** chaves; busca, inserção e remoção em **O(log n)**. (A definição de Cormen não está na página da Wikipedia consultada — confirmar no livro.)
- **B+**: registros/ponteiros só nas folhas, folhas encadeadas (bom para varredura por intervalo); nós internos guardam mais chaves → árvore mais baixa. Base dos índices da maioria dos SGBDs relacionais.
- Outros: índice *hash* (só igualdade), *bitmap* (baixa cardinalidade, DW), índice **clusterizado** (ordem física = ordem do índice; um por tabela), índice composto (ordem das colunas importa), estatísticas desatualizadas → planos ruins.

## O que a banca cobra

- **FGV STN 2024 (Transf. Digital) Q67** — *Query Plan* = "sequência de operações para a execução da consulta acompanhada de previsão de tempo/espaço com os recursos disponíveis" → **E**.
- **FGV STN 2024 (Infra) Q45** — fatores pelos quais o *estimator* Oracle estima custo: **Cardinality, Cost, Selectivity** → **A**.
- **FGV STN 2024 (Transf. Digital) Q69** — árvore B de grau g: corretas 1 (folhas no mesmo nível), 2 (máx. 2g−1 chaves), 3 (mín. g−1 chaves exceto raiz) e 5 (inserção O(log n)) → **B**.
- **FGV STN 2024 (Infra) Q49** — mesma árvore, variação: corretas só 1 e 2 (mínimo "3 chaves" é falso; O(n²) e O(n) falsos) → **A**.
- **FGV TCE-GO 2024 Q69** — `EXPLAIN` no PostgreSQL 16. Gabarito **B**: "indica ao planejador que escolha como custo estimado de consultas com EXISTS o menor custo inicial em vez do menor custo total". As demais são claramente falsas (histórico de execução; modifica estrutura física com ANALYZE/WAL; monitora espaço em disco; interface gráfica). Não encontrei na documentação/notas do PG16 a afirmação literal da letra B — **a confirmar** a fonte usada pela banca; por eliminação é a resposta.

## Pegadinhas

- `EXPLAIN` só estima; `EXPLAIN ANALYZE` **executa** (e aplica efeitos de DML).
- Cardinalidade (nº de linhas) ≠ seletividade (fração) ≠ custo (unidade interna, não tempo).
- Árvore B: mínimo de chaves é **t − 1** (não um número fixo), e a raiz é exceção; complexidade logarítmica, não linear.
- Índice nem sempre ajuda: tabela pequena ou predicado pouco seletivo → Seq Scan é mais barato.
- "Clustered index" é conceito de SQL Server/MySQL InnoDB; no PostgreSQL `CLUSTER` reordena uma vez, sem manter a ordem.
