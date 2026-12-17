---
status: rascunho
fontes:
  - SNIA — Online Dictionary | https://www.snia.org/education/online-dictionary
  - IBM — DAS vs NAS vs SAN | https://www.ibm.com/think/topics/das-vs-nas-vs-san
---
## Resumo

Modelos de armazenamento corporativo: **DAS** (ligado diretamente a um servidor), **NAS** (armazenamento de arquivos na rede) e **SAN** (rede dedicada de blocos). Somam-se a eles o armazenamento em nuvem e o **storage definido por software** (SDS). As questões pedem o modelo adequado ao cenário e as características de cada um.

## Conceitos

- **DAS (Direct-Attached Storage)**: discos/gabinete conectados diretamente a **um servidor** (SAS, SATA, SCSI, USB). Não tem SO próprio nem é acessado pela rede; é simples e barato, mas não se compartilha.
- **NAS (Network-Attached Storage)**: equipamento com **sistema operacional próprio** que serve **arquivos** pela rede Ethernet/IP (NFS, SMB/CIFS).
- **SAN (Storage Area Network)**: rede dedicada que entrega **blocos** (LUNs) aos servidores via Fibre Channel (*fabric switches*, **zoneamento**, *LUN masking*) ou iSCSI.
- **Storage físico × definido por software (SDS)**: o físico é um array dedicado (controle direto do hardware); o SDS abstrai o hardware em software, com recursos como *snapshots*, *thin provisioning* e replicação.
- **RAID**: 0 (*striping*, sem redundância), 1 (espelhamento), 5 (paridade distribuída), 6 (dupla paridade), 10 (espelho + *striping*).
- **Nuvem**: armazenamento de objetos/blocos/arquivos com elasticidade, durabilidade e disponibilidade gerenciadas pelo provedor.

## O que a banca cobra

- **FGV CVM 2024, Analista TI — Infraestrutura (tarde), q. 32**: o DAS é acessível por um servidor via conexão **SCSI ou USB** (A). Não opera em rede, não usa *fabric switches* nem zoneamento.
- **FGV MPU 2025, Analista — Suporte e Infraestrutura, q. 50**: servidor dedicado com controle direto do hardware e *data center* que quer um sistema especializado em *block storage* (*snapshots*, *thin provisioning*, replicação). O gabarito oficial é **físico e físico** (C).
- **FGV CVM 2024, Analista TI — Sistemas (tarde), q. 53**: alta disponibilidade, tolerância a falhas e escala horizontal → **armazenamento em nuvem** elástico (D).

## Pegadinhas

- Zoneamento e *fabric* são conceitos de **SAN**, não de DAS.
- NAS = arquivos; SAN = blocos.
- RAID 0 **não** oferece tolerância a falhas.
- *Snapshots* e *thin provisioning* existem tanto em arrays físicos quanto em SDS. Leia o cenário: a FGV tratou o "sistema especializado em block storage" como storage físico.
