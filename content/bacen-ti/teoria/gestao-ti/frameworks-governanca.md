---
status: revisado
fontes:
  - ISACA – COBIT | https://www.isaca.org/resources/cobit
  - ITSM.tools – ITIL 4 Explained | https://itsm.tools/itil-4-explained/
  - PMI – PMBOK Guide | https://www.pmi.org/pmbok-guide-standards/foundational/PMBOK
  - ISO/IEC 38500 (notícia ISO) | https://www.iso.org/news/2008/06/Ref1135.html
---
## Resumo

As provas da FGV comparam os frameworks pelo **foco** de cada um:

| Framework | Foco |
|---|---|
| COBIT | governança e gestão de I&T da empresa |
| ITIL | gestão de serviços de TI |
| PMBOK | gestão de projetos em geral, não específica de TI |
| ISO/IEC 38500 | princípios de governança de TI para o órgão de governança |
| ISO/IEC 20000 | requisitos certificáveis de um sistema de gestão de serviços |

Os frameworks são complementares: usam-se integrados, e não como alternativas.

## Conceitos

- **COBIT 2019**:
  - "o quê" da governança e da gestão de I&T;
  - 40 objetivos (EDM, APO, BAI, DSS, MEA);
  - separa governança de gestão.
- **ITIL 4**:
  - "como" entregar e gerir serviços de TI;
  - Sistema de Valor de Serviço, 4 dimensões, 34 práticas.
  - A gestão de riscos aparece como prática de gestão geral.
- **PMBOK**:
  - padrão do PMI para projetos de qualquer área;
  - 7ª ed. (2021): princípios e domínios de desempenho;
  - 8ª ed. (2025) — ver `pmbok`.
  - O risco aparece como domínio "Incerteza" na 7ª ed. e "Riscos" na 8ª.
- **ISO/IEC 38500**: 6 princípios e o modelo Avaliar-Dirigir-Monitorar, para o conselho/alta direção.
- **ISO/IEC 20000-1**: requisitos de um SGS, certificável. As práticas do ITIL ajudam a atendê-la.
- **Ágeis (Scrum/Kanban)**: métodos de trabalho, não frameworks de governança.
- **Integração**:
  - COBIT dá direção e controle (o que deve ser feito e medido);
  - ITIL operacionaliza os serviços;
  - PMBOK conduz os projetos que entregam as mudanças.

## O que a banca cobra

- **TCE-GO 2024 q.61** (gestão de riscos nos três frameworks) → **A**: COBIT foca governança de riscos gerais de TI; ITIL, riscos nos serviços de TI; PMBOK, gestão de projetos em geral sem especialização em TI.
  - A alternativa E erra ao dizer que o ITIL é "exclusivamente" de riscos.
  - A alternativa C erra ao dizer que o PMBOK não trata riscos.
- **TCE-GO 2024 q.66** → **A**: "COBIT 2019 centrado na governança de TI, ITIL v4 na gestão de serviços de TI e PMBOK na gestão de projetos tradicionais".
  - Distratoras: COBIT como "guia de auditoria", ITIL como "desenvolvimento de software", PMBOK como "metodologia ágil", os três como "priorizando DevOps".
- **TCE-GO 2024 q.64** (atribuição de funções sob COBIT/ITIL/PMBOK) → **B**: designar equipes diferentes para gerenciamento de incidentes e de problemas.
  - Lógica da questão: segregar papéis, não concentrar desenvolvimento+operação, mudança+liberação ou desenvolvedor+auditor.
- **TCE-GO 2024 q.63** (PETI): integração COBIT + ITIL para apoiar objetivos estratégicos → ver `peti`.

## Pegadinhas

- Palavras absolutas ("exclusivamente", "equivalentes e intercambiáveis", "não inclui") quase sempre marcam a alternativa errada.
- O PMBOK **não é ágil nem específico de TI**. O ITIL **não é de desenvolvimento de software**. O COBIT **não é só auditoria**.
- ISO 38500 (princípios para dirigentes) ≠ COBIT (framework detalhado) ≠ ISO 20000 (requisitos certificáveis).
