---
status: revisado
fontes:
  - NIST CSRC Glossary - failover | https://csrc.nist.gov/glossary/term/failover
  - NIST CSRC Glossary - high availability | https://csrc.nist.gov/glossary/term/high_availability
  - NIST SP 800-34 Rev. 1 - Contingency Planning Guide | https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
---
## Resumo

**Tolerância a falhas** é a capacidade de um sistema continuar operando (talvez degradado) apesar da falha de componentes, por meio de **redundância**. **Alta disponibilidade (HA)** busca serviço continuamente disponível, com pouco *downtime* e recuperação rápida. Continuidade de negócios e recuperação de desastres (DR) tratam da retomada após eventos maiores.

## Conceitos

- **Failover**: comutação (em geral **automática**, sem intervenção humana) para sistema redundante ou *standby* quando o ativo primário falha ou termina anormalmente (definição NIST SP 800-53).
- **Failback**: **retorno** ao sistema/site primário depois que ele é restaurado.
- **Switchover**: comutação **planejada/manual** (manutenção).
- **Arranjos**: ativo-ativo (todos atendem, com balanceamento) × ativo-passivo (standby assume). Standby quente (*hot*), morno (*warm*), frio (*cold*); sites de contingência análogos.
- **Redundância**: N+1, 2N; RAID (1 espelhamento, 5 paridade distribuída — tolera 1 disco, 6 dupla paridade — tolera 2, 10 espelhamento + striping; **RAID 0 não tem redundância**); fontes duplas, NIC teaming/bonding, múltiplos caminhos (multipath), clusters, balanceadores de carga, replicação de dados (síncrona × assíncrona).
- **Métricas**: disponibilidade = MTBF / (MTBF + MTTR); "noves" (99,9% ≈ 8,76 h/ano parado; 99,99% ≈ 52,6 min/ano). **MTBF** (tempo médio entre falhas), **MTTR** (tempo médio de reparo). **RPO** = perda máxima de dados tolerável (até qual ponto voltar); **RTO** = tempo máximo para restabelecer o serviço.
- **Backup**: completo, incremental (desde o último backup de qualquer tipo), diferencial (desde o último completo); regra 3-2-1 (3 cópias, 2 mídias, 1 fora do local).
- **Ponto único de falha (SPOF)**: componente sem redundância cuja falha derruba o sistema.

## O que a banca cobra

- **Não há questão FGV deste tópico na base**; questões do Cebraspe (BCB 2024): alta disponibilidade = serviço continuamente disponível, pouco downtime e recuperação rápida → **Certo** (item 107); alternar para servidor redundante/standby quando o ativo falha chama-se *failback* → **Errado** (item 108: isso é **failover**).
- Para FGV, espere RPO × RTO, tipos de RAID, failover/failback, cálculo de disponibilidade e tipos de backup.

## Pegadinhas

- **Failover** = ir para o redundante; **failback** = voltar ao primário.
- **RPO** mede dados (tempo de perda); **RTO** mede tempo de indisponibilidade.
- RAID não substitui backup (exclusão/ransomware replicam).
- Incremental: backup rápido, restauração lenta (precisa da cadeia); diferencial: o contrário.
