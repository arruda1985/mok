---
status: revisado
fontes:
  - ITSM.tools – ITIL 4 Explained | https://itsm.tools/itil-4-explained/
  - InvGate – The Service Value Chain in ITIL 4 | https://blog.invgate.com/service-value-chain
  - ManageEngine – ITIL 4 practices | https://www.manageengine.com/products/service-desk/itil/itil-4-practices-processes.html
  - Axelos – ITIL 4 practice guides | https://axelos.com/resource-hub/practice/measurement-and-reporting-management-itil-4-practice-guide
  - ITSM.tools – ITIL (Version 5) | https://itsm.tools/itil-version-5-explained/
---
## Resumo

O ITIL 4 (Axelos/PeopleCert, 2019) organiza a gestão de serviços em torno da **cocriação de valor**. Seus pilares são o **Sistema de Valor de Serviço (SVS)** e o **modelo das 4 dimensões**. O SVS é formado por princípios orientadores, governança, cadeia de valor de serviço, práticas e melhoria contínua. O ITIL 4 substituiu o ciclo de vida do ITIL v3. Em fev/2026 foi lançado o **ITIL (Version 5)**, mas as provas cobram o ITIL 4.

## Conceitos

- **SVS**: converte **oportunidade/demanda** em **valor**. Componentes:
  - princípios orientadores;
  - governança;
  - cadeia de valor de serviço;
  - práticas;
  - melhoria contínua.
- **4 dimensões** (consideradas em todo serviço, sob fatores externos PESTLE):
  1. **Organizações e pessoas**: estrutura, papéis, responsabilidades, sistemas de autoridade e comunicação, cultura;
  2. **Informação e tecnologia**;
  3. **Parceiros e fornecedores**;
  4. **Fluxos de valor e processos**.
- **7 princípios orientadores**:
  1. foque no valor;
  2. **comece onde você está** (avalie o que já existe e reaproveite);
  3. progrida iterativamente com feedback;
  4. colabore e promova visibilidade;
  5. pense e trabalhe holisticamente;
  6. mantenha simples e prático;
  7. otimize e automatize.
- **Cadeia de valor**, 6 atividades:
  - **planejar**;
  - **melhorar**;
  - **engajar**: relação com as partes interessadas; produz, por exemplo, os **relatórios de desempenho de serviço para clientes**;
  - **desenho e transição**;
  - **obter/construir**;
  - **entregar e suportar**.
- **34 práticas** em 3 grupos:
  - **14 de gestão geral**: inclui gestão de riscos, segurança da informação, conhecimento, fornecedores, portfólio, mudança organizacional, melhoria contínua;
  - **17 de gestão de serviços**: inclui central de serviço, incidente, problema, habilitação de mudança, requisição de serviço, nível de serviço, capacidade e desempenho, disponibilidade, configuração, ativos;
  - **3 técnicas**: implantação; infraestrutura e plataforma; desenvolvimento e gestão de software.
- **Incidente**: restaurar o serviço normal o mais rápido possível.
  - Prioridade = **impacto × urgência**.
  - Categorização para direcionar e analisar tendências.
  - Base de conhecimento.
- **Problema**: reduzir a probabilidade e o impacto de incidentes identificando **causas reais** e gerindo **soluções de contorno** e erros conhecidos. Fases: identificação, controle de problema, controle de erro.
- **Gestão de riscos** (prática geral): entender e tratar riscos de forma eficaz; integra-se a outras práticas, como a gestão de nível de serviço.
- **Capacidade e desempenho**: garantir o desempenho acordado de forma custo-efetiva. Em nuvem, cuida de escalabilidade e elasticidade.

## O que a banca cobra

- **STN 2024 q.27**: os relatórios de desempenho de serviço para clientes são resultado-chave da atividade **engajar** → **C**.
  - Uma fonte secundária (ManageEngine) atribui esses relatórios a "planejar"; o livro oficial está a confirmar, mas o gabarito é C.
- **STN 2024 q.30**: a dimensão que abrange funções, responsabilidades, sistemas de autoridade e comunicação → **C** Organizações e pessoas.
- **STN 2024 (Infra) q.22**: o modelo que reúne organizações e pessoas, informação e tecnologia, parceiros e fornecedores e fluxos de valor e processos é o das **4 dimensões** → **D**.
- **STN 2024 (Infra) q.23**: avaliar e aproveitar as práticas e ferramentas já existentes → **A** Comece onde você está.
- **STN 2024 (Infra) q.24** → **A** (só I): a cadeia de valor transforma demanda em valor.
  - II é falsa: as práticas operam integradas ao SVS.
  - III é falsa: a governança não é "exclusivamente controle".
- **STN 2024 (Infra) q.25** → **D** (II e III):
  - a priorização considera impacto **e urgência**, por isso I é falsa;
  - categorização e base de conhecimento estão corretas.
- **STN 2024 (Infra) q.26** (ITIL e nuvem) → **B**: ajustar o gerenciamento de capacidade para escalabilidade e flexibilidade do IaaS.
- **TCE-SC 2026 q.85**: identificar a causa raiz e gerenciar soluções de contorno é a **Gestão de Problemas** (alternativa **B**).
- **TCE-SC 2026 q.87**: o conjunto de componentes e atividades que facilitam a criação de valor é o **SVS** (alternativa **C**).
- **BCB 2024 (Cebraspe) q.120**: gestão de riscos ligada à gestão de nível de serviço (identificar e reportar riscos aos níveis de serviço) → **Certo**.

## Pegadinhas

- "Ciclo de Vida do Serviço" (estratégia, desenho, transição, operação, melhoria contínua) é do **ITIL v3**, distratora frequente.
- Atividades da cadeia de valor ≠ estágios do v3.
  - As alternativas "design", "build", "transition", "support" isolados são versões truncadas.
  - Os nomes certos: desenho e transição; obter/construir; entregar e suportar.
- Incidente restaura o serviço; problema trata a causa. Mudança ≠ problema.
- Prioridade não é só impacto: inclui urgência.
- A 4ª "dimensão" não é "social e ambiental"; esses entram como fatores externos (PESTLE).
