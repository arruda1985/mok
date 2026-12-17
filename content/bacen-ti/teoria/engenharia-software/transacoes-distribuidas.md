---
status: revisado
fontes:
  - microservices.io — Saga | https://microservices.io/patterns/data/saga.html
  - Two-phase commit (2PC) | https://en.wikipedia.org/wiki/Two-phase_commit_protocol
  - Teorema CAP | https://en.wikipedia.org/wiki/CAP_theorem
---
## Resumo

Como manter dados consistentes quando uma operação de negócio envolve vários serviços ou bancos. Alternativas: **2PC** (consistência forte, bloqueante) e **Saga** (consistência eventual com compensações).

## Conceitos

- **ACID** (atomicidade, consistência, isolamento, durabilidade) em transação local; em sistemas distribuídos é difícil de manter.
- **Teorema CAP**: sob **partição de rede**, escolhe-se entre consistência (C) e disponibilidade (A). **BASE** (*basically available, soft state, eventually consistent*) é a contraparte de ACID em muitos NoSQL.
- **Two-Phase Commit (2PC)**: coordenador pergunta a todos os participantes (*prepare/voto*) e, se todos aceitam, manda *commit* (fase 2); senão, *abort*. Garante atomicidade, mas é **bloqueante**: se o coordenador falha **depois** de os participantes votarem "sim", eles ficam num estado incerto, segurando bloqueios. O 2PC também reduz disponibilidade e escalabilidade (bloqueios mantidos durante a coordenação). O **3PC** (*three-phase commit*) foi proposto para reduzir esse bloqueio, mas não é seguro sob partição de rede.
- **Saga**: sequência de transações **locais**; cada passo publica evento/comando; se um falha, executam-se **transações compensatórias** nos passos anteriores. **Coreografia** (eventos) ou **orquestração** (coordenador). Consistência **eventual**. Existe porque o 2PC não é viável em arquiteturas *database per service*. **Desvantagens** (microservices.io): **sem *rollback* automático** (as compensações precisam ser programadas) e **sem isolamento** (exige contramedidas).
- **Transactional Outbox**: grava a mudança de estado e a mensagem a publicar **na mesma transação local** do banco; um processo à parte publica as mensagens no *broker* — evita transação distribuída entre banco e broker. Junto com **idempotência** e entrega *at-least-once*, tolera reentregas.

## O que a banca cobra

- **Sem item específico em 2024.** Esperam-se perguntas de comparação 2PC × Saga, papel das compensações e consistência eventual em microsserviços.

## Pegadinhas

- Saga **não** oferece isolamento ACID completo (há leituras intermediárias).
- Compensação **não** é *rollback* automático do banco: é uma nova transação de negócio.
