---
status: revisado
fontes:
  - MongoDB Manual — Sharding | https://www.mongodb.com/docs/manual/sharding/
  - CAP theorem (Wikipedia) | https://en.wikipedia.org/wiki/CAP_theorem
  - Two-phase locking (Wikipedia) | https://en.wikipedia.org/wiki/Two-phase_locking
  - Two-phase commit protocol (Wikipedia) | https://en.wikipedia.org/wiki/Two-phase_commit_protocol
---
## Resumo

SGBDs relacionais (SQL) priorizam esquema fixo e transações **ACID**; NoSQL (chave-valor, documento, colunar/família de colunas, grafo) privilegia escala horizontal, esquema flexível e frequentemente consistência eventual (**BASE**). Em bancos distribuídos entram **sharding**, **replicação**, **teorema CAP**, **2PC** (atomicidade distribuída) e **2PL** (controle de concorrência).

## Conceitos

- **ACID**: atomicidade, consistência, isolamento, durabilidade. **BASE**: *basically available, soft state, eventually consistent*.
- **Famílias NoSQL**: chave-valor (Redis, DynamoDB), documento (MongoDB, CouchDB), família de colunas (Cassandra, HBase), grafo (Neo4j).
- **Escala vertical** (máquina maior, tem teto prático) × **horizontal** (mais servidores, mais complexidade).
- **Sharding** (particionamento horizontal): distribui dados entre máquinas para suportar grandes volumes e alta vazão; **distribui a carga de leitura/escrita** entre shards, aumenta capacidade de armazenamento e, com shards em réplicas, mantém disponibilidade parcial. No MongoDB: shards (cada um um *replica set*), `mongos` (roteador de consultas), *config servers* (metadados); **shard key** define a distribuição; *hashed* (distribuição uniforme, consultas por intervalo viram *broadcast*) × *ranged* (intervalos contíguos, risco de desbalanceamento).
- **Replicação**: cópias dos mesmos dados (disponibilidade/leitura); sharding divide dados diferentes.
- **Teorema CAP**: Consistência (toda leitura vê a escrita mais recente ou erro), Disponibilidade (todo nó ativo responde, possivelmente com dado antigo), Tolerância a partição (opera mesmo com perda/atraso de mensagens). **Sob partição**, escolhe-se C **ou** A; sem partição, ambos são possíveis. Exemplos citados: AP — Cassandra, CouchDB; CP — MongoDB, Redis (classificações dependem de configuração). **PACELC**: sem partição, o *trade-off* é latência × consistência.
- **2PC (two-phase commit)**: **protocolo de commit atômico de transação distribuída** — fase 1 (*prepare*/votação dos participantes), fase 2 (*commit* ou *abort* pelo coordenador). Bloqueante se o coordenador falhar após os votos.
- **2PL (two-phase locking)**: **controle de concorrência** pessimista que garante serializabilidade de conflito — fase de crescimento (só adquire bloqueios) e de encolhimento (só libera); vale para sistemas centralizados ou distribuídos. *Strict* 2PL segura bloqueios de escrita até o fim; *rigorous/SS2PL* segura todos. 2PL **pode gerar deadlock** (exceto variante conservadora).

## O que a banca cobra

- **FGV STN 2024 (Infra) Q46** — distinção 2PC × 2PL: "o primeiro (2PC) é aplicado em sistemas distribuídos visando à execução correta das transações distribuídas" → **B**. 2PL trata conflitos entre transações concorrentes (não é exclusivo de distribuído); nenhum dos dois se baseia em memória compartilhada.
- **FGV TCE-SC 2026 Q77** — NoSQL que, com falha de rede entre data centers, continua aceitando gravações mesmo com inconsistência temporária → **Disponibilidade e Tolerância a Partições (AP)** → **C**.
- **Cebraspe BCB 2024 Q113** — "Um dos objetivos do sharding em NoSQL é melhorar o balanceamento de carga entre os nós" → **Certo**.

## Pegadinhas

- 2PC = **commit** distribuído (atomicidade); 2PL = **locking** (isolamento/serializabilidade). Nomes parecidos, problemas diferentes.
- CAP não é "escolha 2 de 3" livremente: P é inevitável em sistemas distribuídos; a escolha real é C × A durante a partição. "CA" não se aplica a sistema distribuído.
- "C" do CAP (linearizabilidade/leitura mais recente) ≠ "C" do ACID (regras de integridade).
- Sharding ≠ replicação. Shard key mal escolhida gera *hotspots*.
- Atomicidade/Durabilidade são propriedades ACID, não do CAP.
