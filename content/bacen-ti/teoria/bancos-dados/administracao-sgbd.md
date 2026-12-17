---
status: revisado
fontes:
  - SQL Server — System databases | https://learn.microsoft.com/en-us/sql/relational-databases/databases/system-databases
  - SQL Server — Back up and restore of system databases | https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/back-up-and-restore-of-system-databases-sql-server
  - SQL Server — sys.tables | https://learn.microsoft.com/en-us/sql/relational-databases/system-catalog-views/sys-tables-transact-sql
  - Oracle 19c Concepts — Memory Architecture | https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/memory-architecture.html
  - Oracle 19c Admin — Database Resource Manager | https://docs.oracle.com/en/database/oracle/oracle-database/19/admin/managing-resources-with-oracle-database-resource-manager.html
  - PostgreSQL — pg_dump | https://www.postgresql.org/docs/current/app-pgdump.html
  - PostgreSQL — CREATE TABLESPACE | https://www.postgresql.org/docs/current/sql-createtablespace.html
---
## Resumo

Administração de SGBD = instalar, configurar, dimensionar memória/armazenamento, controlar acesso e recursos, fazer backup/recuperação e consultar o catálogo (metadados). A FGV cobra isso **por produto**: bancos de sistema do SQL Server, catálogo `sys.*`, memória do Oracle (SGA × PGA), Resource Manager, `pg_dump` e *tablespaces* no PostgreSQL.

## Conceitos

- **SQL Server — bancos de sistema**:
  - `master`: informações de nível de sistema da instância; sem ele a instância não sobe. **Pode e deve** ter backup (só backup completo; backup de log do `master` não é suportado).
  - `model`: **modelo** para todo banco criado na instância (tamanho, *collation*, *recovery model* etc. são copiados). Faz parte da instalação; backup recomendado após customizá-lo.
  - `msdb`: usado pelo SQL Server Agent (jobs, alertas, operadores) e guarda histórico de backup/restore.
  - `tempdb`: área de trabalho para objetos temporários; **recriado toda vez que a instância inicia**, dados apagados ao desligar; **não** pode ter backup.
  - `Resource`: somente leitura, contém os objetos de sistema que aparecem logicamente no esquema `sys` de todo banco; não tem backup via SQL Server.
- **Catálogo do SQL Server**: views de catálogo `sys.*`. `sys.tables` retorna uma linha por **tabela de usuário** e herda colunas de `sys.objects` (`name`, `type`, `type_desc`, `create_date`, `modify_date`…). `type = 'U'` = tabela de usuário; `modify_date` muda quando a definição do objeto é alterada (ex.: `ALTER TABLE`). Atualizar tabelas de sistema diretamente não é suportado.
- **Oracle — memória**:
  - **SGA** (*System Global Area*): **compartilhada** por todos os processos da instância; **alocada no startup e liberada no shutdown**. Componentes: *database buffer cache*, *redo log buffer*, *shared pool* (library cache, dictionary cache, result cache), *large pool* (opcional), *Java pool*, *Streams pool*, *fixed SGA*, In-Memory Area. Componentes dimensionáveis de forma independente.
  - **PGA** (*Program Global Area*): **privada** de cada processo servidor/background; contém *private SQL area* (variáveis bind, estado de execução) e *SQL work areas* (sort, hash join, *bitmap merge*), memória de sessão. Varia conforme a necessidade.
  - **UGA**: estado da sessão; em servidor dedicado fica na PGA, em servidor compartilhado fica na SGA (large pool/shared pool).
- **Oracle Database Resource Manager**: *consumer groups* (grupos de sessões), *resource plans* (contêiner de diretivas; só um ativo por vez), *plan directives* (associam grupo a plano e definem alocação). O privilégio `ADMINISTER_RESOURCE_MANAGER` é concedido/revogado **somente** via pacote `DBMS_RESOURCE_MANAGER_PRIVS` (`GRANT_SYSTEM_PRIVILEGE`/`REVOKE_SYSTEM_PRIVILEGE`), não por `GRANT` SQL. Com `ADMIN_OPTION => FALSE`, o usuário executa todos os procedimentos de `DBMS_RESOURCE_MANAGER`, mas **não pode repassar** o privilégio.
- **PostgreSQL — backup lógico**: `pg_dump banco > arq.sql` gera **dump (backup lógico) de um único banco**, consistente mesmo com uso concorrente e sem bloquear leitores/escritores. Formatos `-F p` (texto SQL, padrão, restaura com `psql`), `c` (custom), `d` (diretório, único com dump paralelo `-j`), `t` (tar) — esses restaurados com `pg_restore`. Papéis (*roles*) e *tablespaces* (objetos globais) só com `pg_dumpall`. A doc observa que `pg_dump` geralmente não é a escolha certa para backup regular de produção (ver backup físico/PITR).
- **PostgreSQL — tablespace**: `CREATE TABLESPACE nome [OWNER ...] LOCATION 'diretório'` — diretório absoluto, já existente, vazio e de propriedade do usuário do sistema `postgres`; não roda dentro de bloco de transação; depois usa-se o nome em `CREATE DATABASE/TABLE/INDEX`.

## O que a banca cobra

- **FGV STN 2024 (Infra) Q43** — `master`, `model`, `tempdb` no SQL Server: só "I. tempdb é recriado sempre que o SQL Server é iniciado" está correta → **A (I)**. Falsas: `model` "criado opcionalmente/read only" e `master` "não permite backup".
- **FGV STN 2024 (Infra) Q44** — tabelas cuja definição mudou num intervalo: `select name, type_desc, modify_date from sys.tables where type = 'U' and modify_date between ...` → **D**. Distratores com `model.information`, `sys.information`, `view.tables`, `DICTIONARY`.
- **FGV STN 2024 (Infra) Q47** — `DBMS_RESOURCE_MANAGER_PRIVS.GRANT_SYSTEM_PRIVILEGE(..., 'ADMINISTER_RESOURCE_MANAGER', ADMIN_OPTION => FALSE)` → usuário pode executar todos os procedimentos do pacote, mas **não pode atribuir** o privilégio a outros → **E**.
- **FGV STN 2024 (Infra) Q48** — `pg_dump XXXX > saida.sql` → **backup** do banco XXXX no arquivo `saida.sql` → **A**.
- **FGV STN 2024 (Infra) Q50** (**anulada**) — `CREATE ... nome LOCATION 'path'`: a sintaxe é a de `CREATE TABLESPACE`.
- **FGV SEFAZ-MG 2023 Q30** — associar PGA/SGA a descrições. Pela documentação: área com tabelas temporárias, linhas de classificação, *bitmap merge*, variáveis e pilha = **PGA**; estruturas dimensionáveis de forma independente = **SGA**; associada a cada sessão/variável = **PGA**; aloca no startup e desaloca no shutdown = **SGA**; contém *streams pool* e *Java pool* = **SGA** → sequência **1, 2, 1, 2, 2** → **E**.

## Pegadinhas

- `tempdb` **não** tem backup e é recriado a cada start; `master` **tem** backup (só full).
- `model` não é opcional nem *read only*: é o *template* de novos bancos. Quem é *read only* é o **Resource**.
- `sys.tables` (catálogo, por banco) ≠ `INFORMATION_SCHEMA.TABLES` (padrão ANSI) ≠ `DICTIONARY` (Oracle).
- Java pool, Streams pool, shared pool, buffer cache, redo log buffer, large pool → **SGA**. Sort/hash area, private SQL area → **PGA**.
- `ADMIN_OPTION => TRUE` permite repassar; `FALSE` não. O privilégio do Resource Manager não sai via `GRANT` comum.
- `pg_dump` = um banco, backup **lógico**; `pg_dumpall` = cluster inteiro + globais; restauração de texto é com `psql`, não `pg_restore`.
