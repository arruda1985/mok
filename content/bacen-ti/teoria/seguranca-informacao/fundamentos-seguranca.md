---
status: revisado
fontes:
  - ISO/IEC 27002:2022 (visão geral, SGS) | https://www.sgs.com/en-et/news/2022/07/key-changes-in-iso-iec-27002-2022
  - Decreto nº 12.572/2025 (PNSI) | https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12572.htm
  - NIST CSRC Glossary | https://csrc.nist.gov/glossary
  - IN GSI/PR nº 1/2020 (consolidada) | https://www.gov.br/gsi/pt-br/seguranca-da-informacao-e-cibernetica/legislacao/copy_of_IN01_consolidada.pdf
---
## Resumo

Segurança da informação = preservar **confidencialidade, integridade e disponibilidade** (tríade CID/CIA), com propriedades complementares (autenticidade, não repúdio/irretratabilidade, responsabilização). A gestão é baseada em **riscos** (ativo × ameaça × vulnerabilidade × impacto) e implementada por controles (administrativos, físicos, técnicos; preventivos, detectivos, corretivos).

## Conceitos

- **Confidencialidade**: só quem é autorizado acessa (criptografia, controle de acesso, classificação).
- **Integridade**: a informação mantém seu valor original, sem alteração indevida/não autorizada (hash, assinatura digital, MAC, controle de versão).
- **Disponibilidade**: acessível quando necessário a quem é autorizado (redundância, backup, anti-DDoS, *clusters*).
- **Autenticidade**: comprova a origem/identidade do emissor. **Não repúdio**: o autor não pode negar a autoria (assinatura digital com chave privada + certificado).
- **Ativo**: qualquer coisa de valor para a organização. **Ameaça**: causa potencial de incidente. **Vulnerabilidade**: fraqueza explorável por uma ameaça. **Risco**: efeito da incerteza; tipicamente probabilidade × impacto. **Incidente**: evento que compromete (ou pode comprometer) a segurança.
- **Princípios de projeto**: menor privilégio, necessidade de conhecer (*need to know*), segregação de funções, defesa em profundidade, *fail-safe defaults*, *zero trust* ("nunca confie, sempre verifique").
- **Hardening**: endurecimento de sistemas — remover serviços/contas/softwares desnecessários, aplicar patches, configurações seguras (benchmarks CIS), reduzir superfície de ataque.
- **Controles por natureza**: preventivo (firewall, MFA), detectivo (IDS, logs/SIEM), corretivo (restauração de backup), dissuasivo, compensatório.
- **AAA**: autenticação (quem é), autorização (o que pode), auditoria/accounting (o que fez).
- **PNSI vigente**: Decreto nº 12.572/2025 (revogou o Decreto 9.637/2018). Art. 2º: a SI abrange dados/ativos/processos, ambiente físico e eletrônico, e pessoal; um dos princípios é o foco na gestão de riscos.

## O que a banca cobra

- **STN 2024 q.1** — integridade = a informação deve "manter o seu valor original e não pode permitir que a informação tenha sua representação corrompida" (**A**). Distratores: confidencialidade (acesso só a autorizados), autenticidade (origem comprovada), conformidade (legislação), disponibilidade.
- **STN 2024 q.17** — "mapeamento de ameaças e aplicação de configurações de segurança para tornar sistemas mais resistentes" = **hardening** (**B**). Distratores: botnet, hashing, honeypot, wipe.
- **TCE-SC 2026 q.82** — backup/redundância visam acesso oportuno = **disponibilidade** e exatidão = **integridade** (**B**).
- Padrão FGV: definição literal de um pilar com os outros pilares como distratores; termos técnicos com definição curta.

## Pegadinhas

- Integridade ≠ autenticidade: integridade = não alterado; autenticidade = origem verdadeira.
- Criptografia simétrica sozinha dá confidencialidade, **não** dá não repúdio (a chave é compartilhada).
- Hash garante integridade, não confidencialidade. Assinatura digital garante integridade + autenticidade + não repúdio, **não** confidencialidade.
- Honeypot é isca para atrair/estudar atacante, não é hardening. "Wipe" = apagamento seguro/remoto de dados.
- Decreto 9.637/2018 está **revogado** (Decreto 12.572/2025); questões antigas ainda citam o antigo.
