---
status: rascunho
fontes:
  - Lei nº 13.709/2018 (LGPD) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
  - GDPR, art. 25 (Data protection by design and by default) | https://gdpr-info.eu/art-25-gdpr/
  - Cavoukian – Privacy by Design: The 7 Foundational Principles (IPC Ontario) | https://www.ipc.on.ca/en/media/1516/download
  - CISA – Secure by Design | https://www.cisa.gov/securebydesign
---
## Resumo

**Privacidade desde a concepção (*privacy by design*)** é incorporar a proteção de dados pessoais à arquitetura de sistemas e processos desde o início, e não acrescentá-la depois. **Privacidade por padrão (*privacy by default*)** é a configuração inicial, sem ação do titular, já ser a mais protetiva: tratar só os dados necessários à finalidade. O análogo em segurança é *secure by design / secure by default*: o produto deve sair "de fábrica" seguro. No Brasil, a base legal é a LGPD (art. 46, §2º e art. 49); na Europa, o art. 25 do GDPR.

## Conceitos

- **LGPD**:
  - **Art. 46, caput**: os agentes de tratamento devem adotar medidas de segurança técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão.
  - **Art. 46, §2º**: essas medidas devem ser observadas **desde a fase de concepção do produto ou do serviço até a sua execução** (é o *privacy by design* da LGPD).
  - **Art. 49**: os sistemas de tratamento devem ser estruturados para atender aos requisitos de segurança, às boas práticas e governança e aos princípios da Lei.
  - **Princípios do art. 6º** ligados ao tema: finalidade, adequação, **necessidade** (minimização: limitar o tratamento ao mínimo necessário), transparência, **segurança** (VII), **prevenção** (VIII: adotar medidas para prevenir danos), responsabilização e prestação de contas.
- **GDPR, art. 25**:
  - *By design*: o controlador adota medidas técnicas e organizacionais (ex.: **pseudonimização**) tanto ao definir os meios de tratamento quanto durante o tratamento, para aplicar princípios como a **minimização**, considerando estado da técnica, custo, natureza/escopo/contexto/finalidade e riscos.
  - *By default*: por padrão, só são tratados os dados **necessários a cada finalidade**: quantidade coletada, extensão do tratamento, prazo de armazenamento e acessibilidade. Os dados não podem ficar acessíveis a um número indefinido de pessoas sem intervenção do titular.
  - Certificação aprovada (art. 42) pode ser usada para demonstrar conformidade.
- **7 princípios fundamentais de Cavoukian** (IPC Ontário, 2009, rev. 2011): (1) **proativo, não reativo**; preventivo, não corretivo; (2) **privacidade como configuração padrão**; (3) privacidade **incorporada ao design**; (4) **funcionalidade total**: soma positiva, não soma zero (privacidade *e* segurança, sem falsa troca); (5) **segurança de ponta a ponta**: proteção durante todo o ciclo de vida dos dados; (6) **visibilidade e transparência**; (7) **respeito pela privacidade do usuário** (centrado no usuário).
- **Técnicas usuais**: minimização de coleta; anonimização (dado deixa de ser pessoal, segundo a LGPD, art. 12) × **pseudonimização** (continua pessoal, pois é reversível com informação adicional mantida em separado); criptografia em trânsito e em repouso; controle de acesso por menor privilégio; retenção limitada e descarte; *opt-in* em vez de *opt-out*; Relatório de Impacto à Proteção de Dados (RIPD, LGPD art. 5º, XVII e art. 38).
- **Secure by default (CISA)**: produtos devem ser seguros "out-of-the-box", e recursos como **MFA, logging e SSO** devem vir sem custo adicional. A CISA trata a segurança como requisito de negócio a ser considerado na fase de design, com responsabilidade no **nível executivo**. Exemplos clássicos de *secure by default* (eliminar senhas padrão, desabilitar serviços desnecessários): a confirmar no material da CISA.

## O que a banca cobra

- **Não há, na base, questão classificada neste tópico.** O tema está no edital de referência (Segurança da Informação, item 2: "Privacidade e segurança por padrão"), e a prova Cebraspe BCB 2024 não teve item sobre ele.
- Questão próxima: **FGV – TCE-GO 2024 (Analista TI), q. 81** (classificada em *frameworks-seguranca*): combinação de ISO 27001/27002, CIS v8, SIEM e LGPD → correta **C**: as normas ISO estabelecem requisitos gerais de segurança, a **LGPD foca na proteção de dados pessoais** e o SIEM dá visão operacional.
- Espere: identificar o dispositivo da LGPD que consagra a segurança desde a concepção (art. 46, §2º); diferenciar *by design* × *by default*; reconhecer minimização/necessidade; anonimização × pseudonimização; princípios de Cavoukian.

## Pegadinhas

- *By design* (no projeto, durante todo o ciclo) ≠ *by default* (configuração padrão mínima, sem ação do usuário).
- Privacidade por padrão exige que o titular **não precise agir** para ser protegido: *opt-out* (vir marcado para compartilhar) contraria o princípio.
- Princípio 4 de Cavoukian é **soma positiva**: não é preciso sacrificar funcionalidade ou segurança pela privacidade.
- Dado pseudonimizado **continua pessoal**; dado anonimizado (de forma irreversível, com meios razoáveis) sai do escopo da LGPD.
- O §2º do art. 46 fala em "desde a fase de **concepção** ... até a sua **execução**", não só no desenvolvimento.
