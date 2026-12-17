---
status: rascunho
fontes:
  - PostgreSQL — Transaction Isolation | https://www.postgresql.org/docs/current/transaction-iso.html
  - PostgreSQL — SAVEPOINT | https://www.postgresql.org/docs/current/sql-savepoint.html
  - PostgreSQL — Write-Ahead Logging (WAL) | https://www.postgresql.org/docs/current/wal-intro.html
---
## Resumo

Uma transação é uma unidade lógica de trabalho com as propriedades **ACID**. O SGBD garante isolamento por controle de concorrência (bloqueios, MVCC, *timestamps*) e garante atomicidade e durabilidade pelo **subsistema de recuperação**, baseado no *log* (WAL).

## Conceitos

- **ACID**: Atomicidade (tudo ou nada, com *undo* do que não foi concluído); Consistência (restrições de integridade); Isolamento (as atualizações ficam ocultas até a confirmação); **Durabilidade** (efeitos confirmados persistem: o subsistema de recuperação, pelo *log*, garante que transações confirmadas sobrevivam a falhas, ainda que possam ser modificadas por transações futuras).
- **Problemas de concorrência** (Elmasri & Navathe): atualização perdida; atualização temporária (*dirty read*); **resumo incorreto** (uma agregação lê alguns valores antes e outros depois de atualizações concorrentes); leitura não repetível; fantasma.
- **Níveis de isolamento SQL**: *read uncommitted*, *read committed*, *repeatable read*, *serializable*. O PostgreSQL usa MVCC e trata *read uncommitted* como *read committed*.
- **Savepoints**: `SAVEPOINT nome` marca um ponto; `ROLLBACK TO SAVEPOINT` desfaz até ele (o savepoint continua existindo); `RELEASE SAVEPOINT` o descarta. Reusar um nome cria um novo savepoint: o antigo fica oculto até o novo ser liberado.
- **Recuperação**: *atualização adiada* (*deferred update*, só grava no banco após o *commit*) → algoritmo **NO-UNDO/REDO**; *atualização imediata* → UNDO/REDO (ou UNDO/NO-REDO se forçar a gravação no *commit*). Políticas de buffer: *steal/no-steal*, *force/no-force*. O **WAL** grava o *log* antes dos dados.

## O que a banca cobra

- **FGV CVM 2024, Analista TI — Infraestrutura (tarde), q. 52**: relatório que lê dados de antes e de depois do cálculo do total → **resumo incorreto** (C).
- **FGV CVM 2024, Analista Ciência de Dados (tarde), q. 32**: a durabilidade se liga ao subsistema de recuperação e ao *log*, para transações confirmadas (C).
- **FGV MPU 2025, Desenvolvimento de Sistemas, q. 62**: `SAVEPOINT insercao` duas vezes, `ROLLBACK TO`, `RELEASE`, `ROLLBACK TO` → só resta **(1, 'Mariana Souza')** (A).
- **FGV MPU 2025, Suporte e Infraestrutura, q. 62**: atualizações gravadas no banco só após a confirmação → **NO-UNDO/REDO** (A).

## Pegadinhas

- `ROLLBACK TO SAVEPOINT` **não** encerra a transação nem apaga o savepoint; `RELEASE` apaga.
- Com savepoints de mesmo nome, `RELEASE` remove o mais recente e "reexpõe" o anterior.
- Atualização adiada nunca precisa de UNDO; atualização imediata precisa.
- "Leitura não repetível" envolve **o mesmo item** lido duas vezes; "resumo incorreto" envolve uma **agregação** sobre vários itens.
