---
status: rascunho
fontes:
  - Operating Systems: Three Easy Pieces (Arpaci-Dusseau) | https://pages.cs.wisc.edu/~remzi/OSTEP/
---
## Resumo

Fundamentos de sistemas operacionais (processos, threads, escalonamento, sincronização, deadlock, memória, E/S e sistemas de arquivos) e de arquitetura/organização de computadores (conjunto de instruções, pipeline, interrupções, paralelismo). A FGV cobra conceitos, quase sempre em cenários longos com uma única alternativa tecnicamente correta.

## Conceitos

- **Arquitetura × organização**: arquitetura = o que o programador vê (conjunto de instruções, modos de endereçamento, tipos de dados, CISC/RISC); organização = como é implementado (pipeline, cache, sinais de controle, tecnologia de memória).
- **Estados do processo** (modelo de 5 estados): novo/criação → pronto → executando → bloqueado/espera → terminado.
- **Escalonamento**: FCFS, SJF, prioridade, Round-Robin (quantum), múltiplas filas com realimentação (*feedback*). **Starvation** em escalonamento por prioridade é resolvido com **envelhecimento** (*aging*): a prioridade de quem espera cresce com o tempo.
- **Deadlock**: condições de Coffman (exclusão mútua, posse e espera, não preempção, espera circular). Detecção via **grafo de alocação de recursos** (ciclos); prevenção, evitação (algoritmo do banqueiro) ou recuperação.
- **IPC**: pipes, filas de mensagens, memória compartilhada, sockets, semáforos. Em tempo real, filas de mensagens com **prioridade** dão previsibilidade.
- **Memória**: áreas do processo (código/texto, dados inicializados, BSS, *heap*, pilha). Alocação contígua: *first fit*, *best fit* (menor espaço que caiba), *worst fit*, *next fit*. **Memória virtual** com paginação sob demanda usa o disco para simular memória maior que a física (Atlas, Manchester, 1962).
- **E/S**: *polling*, interrupções, **DMA** (a transferência ocorre sem ocupar a CPU), *spooling*, *buffering*.
- **Interrupções (IRQ)**: podem vir de hardware ou de software; têm prioridades; o processador salva o contexto, executa a rotina de tratamento e retoma o programa.
- **Processadores modernos**: pipeline, execução fora de ordem, **previsão de desvio e execução especulativa** (com desfazimento se a previsão falhar).
- **Paralelismo**: **Lei de Amdahl**: o ganho é limitado pela fração sequencial do código.
- **Sistemas de arquivos**: FAT32, NTFS, ext4, APFS (locais); **HDFS** (distribuído, Hadoop).

## O que a banca cobra

FGV CVM 2024, Analista TI — Sistemas (prova da tarde, `fgv-cvm-2024-analista-ti-sistemas-tarde`):
- q. 41: IPC para tempo real → **filas de mensagens prioritárias** (C).
- q. 42: *starvation* → **prioridades dinâmicas/envelhecimento** (B).
- q. 43: característica de organização → **pipeline de cinco estágios** (D).
- q. 44: os cinco estados e a explicação de deadlock como ciclo de dependência (A).
- q. 47: ajuste dinâmico de *heap* e pilha (C). q. 48: memória virtual com paginação sob demanda (D).
- q. 51: funcionamento da IRQ (E). q. 52: **Lei de Amdahl** (B). q. 54: sistema distribuído → **HDFS** (D).
- q. 55: escalonamento de threads por prioridade (B). q. 56: **execução especulativa com previsão de desvio** (C).
- q. 57: gabarito **Best Fit** (B), para o algoritmo que escolhe o menor espaço adequado. q. 58: memória virtual (C). q. 60: múltiplas filas com realimentação (C). q. 59 foi anulada.

## Pegadinhas

- *Best fit* escolhe o menor bloco livre que caiba, mas tende a deixar fragmentos minúsculos: ele **não elimina** a fragmentação externa (só a compactação ou a paginação eliminam). A FGV, porém, deu Best Fit como resposta à "solução da fragmentação externa" (CVM 2024, q. 57).
- Round-Robin sozinho não resolve *starvation* causada por prioridades: o que resolve é o *aging*.
- Arquitetura CISC e modos de endereçamento são **arquitetura**, não organização.
- DMA não elimina a CPU do processo: ela só inicia a transferência e é avisada (por interrupção) no fim.
