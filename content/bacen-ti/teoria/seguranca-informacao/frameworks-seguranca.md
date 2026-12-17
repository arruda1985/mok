---
status: revisado
fontes:
  - NIST Cybersecurity Framework 2.0 (CSWP 29) | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
  - NIST releases CSF 2.0 (fev/2024) | https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework
  - ISO/IEC 27002:2022 – principais mudanças (SGS) | https://www.sgs.com/en-et/news/2022/07/key-changes-in-iso-iec-27002-2022
  - CIS Critical Security Controls | https://www.cisecurity.org/controls
  - Lei nº 13.709/2018 (LGPD) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
---
## Resumo

Frameworks e normas organizam a gestão de segurança: **ISO/IEC 27001** (requisitos do SGSI, certificável) + **27002** (guia de controles) + **27005** (riscos); **NIST CSF 2.0** (6 funções); **CIS Controls v8** (controles técnicos priorizados); **LGPD** (lei de proteção de dados pessoais); COBIT (governança de TI). Ferramentas como **SIEM** dão a visão operacional (correlação de eventos).

## Conceitos

- **ISO/IEC 27001:2022**: requisitos para estabelecer, implementar, manter e melhorar continuamente um SGSI (ciclo PDCA; cláusulas 4–10: contexto, liderança, planejamento, suporte, operação, avaliação de desempenho, melhoria). **Anexo A** com **93 controles** em **4 temas**: organizacionais (5.1–5.37, 37), pessoas (6.1–6.8, 8), físicos (7.1–7.14, 14), tecnológicos (8.1–8.34, 34). A versão 2013 tinha 114 controles em 14 domínios. Declaração de Aplicabilidade (SoA).
- Exemplos por tema (27001/27002:2022): **organizacionais** — 5.9 inventário de ativos, 5.11 devolução de ativos, 5.12 classificação, **5.13 rotulagem**, 5.15 controle de acesso, 5.23 nuvem, 5.30 prontidão de TIC para continuidade; **pessoas** — 6.1 seleção, 6.3 conscientização, **6.7 trabalho remoto**; **físicos** — **7.1 perímetros de segurança física**, 7.4 monitoramento físico; **tecnológicos** — 8.5 autenticação segura, 8.7 malware, 8.8 vulnerabilidades técnicas, 8.13 backup, 8.15 logs, **8.20 segurança de redes**, 8.22 segregação de redes, 8.24 criptografia, 8.28 codificação segura. (Títulos exatos em PT a confirmar na NBR.)
- **27002:2022**: mesmos 93 controles, com **atributos** (tipo de controle, propriedades CID, conceitos de cibersegurança, capacidades operacionais, domínios).
- **NIST CSF 2.0** (26/02/2024): núcleo com **6 funções** — **Govern (GV)**, Identify (ID), Protect (PR), Detect (DE), Respond (RS), Recover (RC). *Govern* é a novidade em relação ao CSF 1.1 (5 funções) e fica ao centro, apoiando as demais. Também: Perfis (atual/alvo) e Níveis (*Tiers* 1–4).
- **CIS Controls v8**: 18 controles priorizados por Grupos de Implementação (IG1, IG2, IG3); IG1 = "higiene cibernética" básica. A versão 8.1 (jun/2024) alinhou os controles ao NIST CSF 2.0 e acrescentou a função "Govern", mantendo os 18 controles.
- **LGPD**: foco em **dados pessoais** (princípios, bases legais, direitos do titular, ANPD, encarregado/DPO, art. 46 — medidas de segurança).
- **SIEM**: coleta, normaliza e correlaciona logs/eventos para detecção e resposta; não substitui normas.

## O que a banca cobra

- **STN 2024 q.18** — controle **tecnológico** na 27001:2022 = **segurança de redes** (**B**, controle 8.20). Distratores: trabalho remoto (pessoas, 6.7), devolução de ativos e rotulagem (organizacionais, 5.11/5.13), perímetro físico (físico, 7.1).
- **TCE-GO 2024 q.81** — contribuição combinada: normas ISO/IEC estabelecem requisitos gerais de segurança, **LGPD foca em dados pessoais**, **SIEM dá visão e controle operacionais** (**C**). Erradas: "só LGPD basta", "CIS cobre e ISO complementa dados pessoais", "27001/27002 são as únicas baseadas em risco".
- **BCB 2024 (Cebraspe) q.71** — "núcleo do CSF 2.0 em torno de três funções (identificar, proteger, detectar)": **Errado** (são seis).

## Pegadinhas

- 27001 é certificável (requisitos, "deve"); 27002 é guia de boas práticas ("convém").
- CSF 2.0 tem **6** funções; se a questão disser 5, está pensando no 1.1.
- Rotulagem de informação e devolução de ativos são **organizacionais**, não tecnológicos; trabalho remoto é de **pessoas**.
- Termos "absolutos" ("apenas", "únicas", "suficiente") costumam indicar alternativa errada nessas questões FGV.
