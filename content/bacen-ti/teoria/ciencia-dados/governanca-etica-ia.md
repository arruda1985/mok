---
status: revisado
fontes:
  - OECD AI Principles | https://oecd.ai/en/ai-principles
  - LGPD — Lei nº 13.709/2018 (art. 20) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
  - Comissão Europeia — AI Act (regulatory framework) | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
  - AI Act — implementation timeline | https://ai-act-service-desk.ec.europa.eu/en/ai-act/eu-ai-act-implementation-timeline
  - Parlamento Europeu — Legislative Train: Digital Omnibus on AI | https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai
  - Senado Federal — PL 2338/2023 | https://www25.senado.leg.br/web/atividade/materias/-/materia/157233
---
## Resumo

Governança e ética de IA buscam IA **confiável**: transparente/explicável, justa (sem discriminação), segura e robusta, com privacidade e **responsabilização (accountability)** humana. Referências: Princípios da OCDE, LGPD (decisões automatizadas), AI Act europeu (abordagem baseada em risco).

## Conceitos

- **Princípios da OCDE para IA** (baseados em valores): crescimento inclusivo, desenvolvimento sustentável e bem-estar; direitos humanos e valores democráticos, incluindo justiça (*fairness*) e privacidade; **transparência e explicabilidade**; robustez, segurança e proteção; **accountability**. Recomendações a governos: investir em P&D, ecossistema inclusivo, ambiente regulatório interoperável, capacitação/transição do trabalho, cooperação internacional.
- **Transparência/explicabilidade (XAI)**: informar que há IA, quais critérios e dados; técnicas como SHAP, LIME, importância de atributos. Opacidade ("caixa-preta") é **risco** a mitigar, não prática recomendada.
- **Justiça e vieses**: viés nos dados (histórico, amostragem), no modelo e no uso; métricas de *fairness*; auditoria algorítmica.
- **Privacidade**: minimização, anonimização/pseudonimização, privacidade diferencial, aprendizado federado; LGPD aplica-se a dados pessoais usados em treino e inferência.
- **LGPD art. 20**: o titular pode pedir **revisão de decisões tomadas unicamente com base em tratamento automatizado** que afetem seus interesses (perfil pessoal, profissional, de consumo, de crédito); o controlador deve fornecer informações claras sobre **critérios e procedimentos**, observados segredos comercial e industrial; se recusar por segredo, a ANPD pode auditar aspectos discriminatórios.
- **AI Act (UE)**: abordagem por risco — **inaceitável** (proibido), **alto risco** (requisitos rígidos: gestão de risco, dados, documentação, supervisão humana), **transparência/risco limitado** (ex.: avisar que é chatbot/conteúdo gerado), **mínimo**. Em vigor desde 1º/08/2024; proibições aplicáveis desde 02/02/2025; aplicação geral a partir de 02/08/2026. O **Digital Omnibus on AI** (Regulamento (UE) 2026/1744, publicado no JO em 24/07/2026) adiou as obrigações de alto risco: sistemas do **Anexo III** (autônomos) para **02/12/2027** e do **Anexo I** (embarcados em produtos regulados) para **02/08/2028**.
- **Brasil**: PL 2338/2023 (marco regulatório de IA) — aprovado no Senado em dez/2024 e enviado à Câmara, onde foi analisado por comissão especial; até meados de 2026 a votação na Câmara vinha sendo adiada. Situação atual **a confirmar**.
- **Governança organizacional**: comitês de IA, inventário de modelos, avaliação de impacto, *human-in-the-loop*, monitoramento contínuo, documentação (*model cards*, *datasheets*).

## O que a banca cobra

- **Cebraspe BCB 2024 Q64** — "a opacidade sobre os algoritmos é encorajada como prática padrão para garantir a eficácia" → **Errado** (princípios pedem transparência e explicabilidade).
- Nenhuma questão FGV deste tópico na base; esperar itens sobre princípios (transparência, accountability, não discriminação), LGPD art. 20 e classificação de risco do AI Act.

## Pegadinhas

- Transparência não exige revelar código-fonte; exige informar critérios e procedimentos (respeitado segredo comercial).
- LGPD art. 20 fala em decisões **unicamente** automatizadas e em **revisão** (a lei não exige expressamente revisão por humano no texto atual).
- *Accountability* recai sobre pessoas/organizações, não sobre o sistema de IA.
- AI Act proíbe práticas de risco inaceitável; alto risco é permitido com obrigações.
