---
status: revisado
fontes:
  - NIST SP 800-34 Rev. 1 (Contingency Planning Guide) | https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
  - NIST Glossary – Recovery Point Objective | https://csrc.nist.gov/glossary/term/recovery_point_objective
  - CISA – Back up business data (regra 3-2-1) | https://www.cisa.gov/back-business-data
  - IN GSI/PR nº 3/2021 (consolidada) | https://www.gov.br/gsi/pt-br/ssic/legislacao/copy_of_IN03_consolidada.pdf
---
## Resumo

Continuidade de negócios garante que processos críticos continuem (ou sejam retomados) após incidentes/desastres. Baseia-se na **BIA** (análise de impacto no negócio), em métricas (**RPO, RTO, MTPD**), estratégias de recuperação (sites alternativos, redundância) e **backup**. Referências: ISO 22301 (SGCN), NIST SP 800-34, IN GSI 3/2021 (processo obrigatório de gestão de continuidade de negócios em SI na APF).

## Conceitos

- **RPO** (*Recovery Point Objective*): "ponto no tempo ao qual os dados devem ser recuperados após uma interrupção" (NIST) → perda máxima de dados tolerável; determinado pela **frequência de backup/replicação**.
- **RTO** (*Recovery Time Objective*): tempo máximo para restabelecer o sistema/serviço. **MTPD/MTD**: tempo máximo tolerável de interrupção do processo (RTO ≤ MTD).
- **BIA**: identifica processos críticos, impactos ao longo do tempo, dependências e define RTO/RPO. Planos: PCN (continuidade), PRD/DRP (recuperação de desastres, foco em TI), PGI/plano de resposta a incidentes, plano de contingência.
- **Tipos de backup**:
  - **Completo (full)**: copia **todos** os dados, modificados ou não; restauração mais simples; mais tempo/espaço.
  - **Incremental**: copia o que mudou desde o **último backup de qualquer tipo**; backup rápido; restauração = último full + **todos** os incrementais.
  - **Diferencial**: copia o que mudou desde o **último full**; cresce a cada dia; restauração = último full + **último** diferencial.
  - Outros termos: sintético (full montado a partir de full + incrementais), espelho, *snapshot*, *off-site* (é **local de armazenamento**, não tipo de backup).
- **Regra 3-2-1**: 3 cópias, 2 mídias diferentes, 1 fora do local (CISA cita 3 cópias e 2 mídias; variantes 3-2-1-1-0 acrescentam cópia imutável/*air-gapped* e verificação sem erros). Backups devem ser **testados** (restauração).
- **Sites alternativos**: *hot site* (pronto, retoma em horas), *warm site* (parcial), *cold site* (só infraestrutura básica).
- **Redundância**: RAID (1 espelhamento; 5 paridade distribuída; 6 dupla paridade; 0 não é redundante), *cluster*, fontes redundantes, replicação síncrona (RPO≈0) × assíncrona.
- **Mídias**: fita magnética (barata, durável, sequencial, comum para arquivo/off-site); HDD (magnético, partes móveis); **SSD** (memória flash em circuitos integrados, sem partes móveis, não precisa de energia contínua para reter dados); mídia óptica (laser).
- **IN GSI 3/2021**: GCN em SI visa minimizar impactos de falhas/desastres e recuperar perdas de ativos em nível aceitável, baseada nas estratégias para atividades críticas e na avaliação de riscos.

## O que a banca cobra

- **STN 2024 q.6** — cópia de **todos** os dados, modificados ou não = backup **completo**. Nenhuma alternativa diz "completo/full" (A diferencial, B híbrido, C incremental, D off-site, E referencial). O caderno oficial traz mesmo "(E) referencial" e o gabarito definitivo é **E**: a FGV chamou o backup completo de "referencial", porque ele é a referência (base) para os incrementais e diferenciais. "Referencial" **não** é nome usual de tipo de backup. Eliminação: diferencial e incremental copiam só o que mudou, *off-site* é local de guarda e "híbrido" não se aplica.
- **STN 2024 q.7** — backup diário às 2:00 → RPO de **24 horas** (**E**): o intervalo entre backups é a perda máxima de dados.
- **STN 2024 q.10** — SSD externo "usa conjuntos de circuitos integrados para armazenar dados por meio de memória flash" (**C**). Distratores: laser (óptico), partes móveis e meio magnético (HDD), precisar de energia.
- **TCE-SC 2026 q.82** — backup e redundância asseguram **disponibilidade** (acesso oportuno) e **integridade** (exatidão) (**B**).

## Pegadinhas

- Incremental: backup rápido, restauração lenta; diferencial: o contrário (relativamente).
- RPO olha para **trás** (dados perdidos); RTO olha para **frente** (tempo parado).
- *Off-site* não é tipo de backup, é onde fica guardado.
- RAID não é backup (replica exclusões e corrupção).
- Backup diário → RPO 24 h independentemente do horário em que roda.
