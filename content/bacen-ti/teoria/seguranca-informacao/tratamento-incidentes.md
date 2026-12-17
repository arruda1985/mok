---
status: revisado
fontes:
  - NIST SP 800-61 Rev. 3 (abr/2025) | https://csrc.nist.gov/pubs/sp/800/61/r3/final
  - NIST SP 800-61 Rev. 2 (2012, substituída) | https://csrc.nist.gov/pubs/sp/800/61/r2/final
  - NC 08/IN01/DSIC/GSIPR (Gestão de ETIR) | https://www.gov.br/gsi/pt-br/ssic/legislacao/NC08.pdf
  - NC 05/IN01/DSIC/GSIPR (Criação de ETIR) | https://www.gov.br/gsi/pt-br/ssic/legislacao/NC05.pdf
  - IN GSI/PR nº 1/2020 (consolidada) | https://www.gov.br/gsi/pt-br/seguranca-da-informacao-e-cibernetica/legislacao/copy_of_IN01_consolidada.pdf
---
## Resumo

Tratamento de incidentes = detectar, analisar, conter, erradicar, recuperar e aprender com incidentes de segurança. Ciclo clássico (NIST SP 800-61r2): **Preparação → Detecção e Análise → Contenção, Erradicação e Recuperação → Atividades Pós-Incidente**. A **r3 (2025)** reorganiza a resposta em torno das 6 funções do **NIST CSF 2.0**. Na APF, cada órgão que administra sua rede deve ter **ETIR** (IN GSI 1/2020), coordenada pelo **CTIR Gov**; a NC 08 traz diretrizes de gestão de ETIR.

## Conceitos

- **Evento** × **incidente**: evento é qualquer ocorrência observável; incidente é evento adverso que viola/ameaça políticas de segurança.
- **NIST 800-61r2** (4 fases): preparação (equipe, ferramentas, playbooks); detecção e análise (precursores × indicadores, triagem, priorização por impacto); contenção (curto/longo prazo, preservar evidências), erradicação, recuperação; pós-incidente (lições aprendidas, relatório).
- **NIST 800-61r3** (abr/2025): "CSF 2.0 Community Profile"; Govern, Identify e Protect como preparação; **Detect, Respond, Recover** no topo do ciclo de resposta; substitui a r2.
- **ISO/IEC 27035**: gestão de incidentes (planejar e preparar, detectar e reportar, avaliar e decidir, responder, lições aprendidas).
- **ETIR** (IN GSI 1/2020, art. 22): obrigatória para órgãos que administram sua infraestrutura de rede; documento de constituição define atribuições e escopo; preferencialmente servidores efetivos; segue padrões do **CTIR Gov**, a quem comunica incidentes.
- **NC 08/IN01/DSIC/GSIPR** (24/08/2010, item 7.2): além do **tratamento de incidentes**, a ETIR **poderá** oferecer: tratamento de artefatos maliciosos; **tratamento de vulnerabilidades** (o item 7.3.2 o descreve como recebimento de informações sobre vulnerabilidades "quer sejam em hardware ou software"); emissão de alertas e advertências; anúncios; prospecção/monitoração de novas tecnologias; avaliação de segurança; desenvolvimento de ferramentas de segurança; detecção de intrusão; disseminação de informações de segurança. Serviços oferecidos gradualmente conforme maturidade.
- **Modelos de ETIR** (NC 05/IN01/DSIC/GSIPR, item 7): Modelo 1 — utilizando a equipe de TI (sem grupo dedicado, atuação em regra reativa); Modelo 2 — centralizado; Modelo 3 — descentralizado; Modelo 4 — combinado ou misto. Em qualquer modelo, designa-se um **Agente Responsável**, que faz a interface com o CTIR Gov.
- **Mitigação de DDoS**: serviço anti-DDoS/*scrubbing* no provedor ou nuvem (CDN), *rate limiting*/filtros no firewall, *blackholing*/RTBH, superdimensionamento, plano de resposta com o ISP.

## O que a banca cobra

- **STN 2024 q.9** — NC 08: além do tratamento de incidentes, a ETIR poderá oferecer **tratamento de vulnerabilidades em hardware ou software** (**A**). Distratores: automação de processos de negócio, outsourcing, desenvolvimento de software "de qualquer natureza", administração de sistemas/BD.
- **SEF-MG 2023 q.41** — plano contra DDoS: **serviço de proteção contra ataques no provedor de internet + filtros no firewall limitando a taxa de chamadas a serviços** (**E**). Erradas: antivírus + novo circuito; migrar para IPv6; desativar VPN; pentest + firewall maior.

## Pegadinhas

- A ETIR **não** é área de operação de TI (não administra sistemas/BD nem desenvolve software em geral).
- Contenção vem antes da erradicação; preservar evidências durante a contenção.
- DDoS se mitiga principalmente **a montante** (provedor/CDN); firewall local sozinho satura.
- NIST 800-61r2 foi **substituída** pela r3 em abril/2025 — questões ainda citam as 4 fases da r2.
