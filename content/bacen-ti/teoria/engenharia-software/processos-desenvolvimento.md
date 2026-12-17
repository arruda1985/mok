---
status: rascunho
fontes:
  - Manifesto para Desenvolvimento Ágil de Software (PT-BR) | https://agilemanifesto.org/iso/ptbr/manifesto.html
  - Princípios por trás do Manifesto Ágil (PT-BR) | https://agilemanifesto.org/iso/ptbr/principles.html
  - Extreme Programming — regras e práticas | http://www.extremeprogramming.org/rules.html
  - SWEBOK — Software Engineering Body of Knowledge (IEEE) | https://www.computer.org/education/bodies-of-knowledge/software-engineering
---
## Resumo

Um processo de desenvolvimento organiza as atividades do ciclo de vida do software (requisitos, projeto, construção, testes, implantação e manutenção). Os modelos **prescritivos** (cascata, incremental, espiral) planejam tudo antes. Os **iterativos** repetem ciclos curtos de entrega. Os **métodos ágeis** (Scrum, XP, Kanban), guiados pelo Manifesto Ágil (2001), aceitam mudanças e entregam software funcionando com frequência.

## Conceitos

- **Cascata (waterfall)**: as fases são sequenciais e cada uma começa quando a anterior termina, com documentação ao fim de cada uma. Os requisitos são levantados no início, na fase de "engenharia de sistemas/requisitos". Serve para escopo estável e bem entendido. O cliente quase só participa no começo e no fim, e o software funcionando aparece tarde.
- **Incremental / iterativo**: o sistema é entregue em partes (incrementos), e cada iteração repete análise, projeto, codificação e testes. Feedback e mudanças de escopo ao longo do projeto são esperados.
- **Espiral (Boehm)**: ciclos iterativos guiados por **análise de riscos**, e cada volta da espiral passa por planejamento, análise de riscos, engenharia e avaliação.
- **Manifesto Ágil — 4 valores**: indivíduos e interações mais que processos e ferramentas; **software em funcionamento** mais que documentação abrangente; colaboração com o cliente mais que negociação de contratos; responder a mudanças mais que seguir um plano. O manifesto diz que há valor nos itens à direita, mas valoriza mais os da esquerda.
- **12 princípios** (os mais cobrados):
  - entregas frequentes de software funcionando;
  - mudanças de requisitos são bem-vindas, **mesmo tarde** no desenvolvimento;
  - pessoas de negócio e desenvolvedores trabalham **juntos diariamente**;
  - a conversa **face a face** é o método mais eficiente de transmitir informação;
  - **software funcionando é a medida primária de progresso**;
  - ritmo sustentável;
  - atenção contínua à **excelência técnica e ao bom design aumenta a agilidade**;
  - simplicidade;
  - equipes auto-organizáveis;
  - reflexão regular para ajustar o comportamento.
- **XP (Extreme Programming)**: valores comunicação, simplicidade, feedback, coragem e respeito. Práticas:
  - **programação em par** (o código é sempre revisado por duas pessoas);
  - **TDD** (testes antes do código);
  - **integração contínua** (integrar cedo e com frequência);
  - **refatoração** constante;
  - design simples;
  - **padrão de codificação** comum e propriedade coletiva do código;
  - releases pequenos e jogo do planejamento;
  - **cliente presente**, que escreve os testes de aceitação;
  - semana de 40 horas.
- **Gestão da qualidade de software** (Sommerville):
  - **garantia da qualidade**: estabelece procedimentos e padrões organizacionais;
  - **planejamento da qualidade**: seleciona e adapta esses padrões ao projeto;
  - **controle da qualidade**: define processos que asseguram que os padrões sejam seguidos.

## O que a banca cobra

- **FGV SEFAZ-AM 2022 (Analista de TI, manhã), q. 29**: prática do XP que contribui para a qualidade é a **programação em par**, porque o código é sempre revisto por duas pessoas (D). As outras alternativas contrariam o XP: cliente fora dos testes de aceitação, estilo de código livre, *merge* adiado e refatoração proibida.
- **FGV SEFAZ-AM 2022, q. 34**: segundo o Manifesto, o método mais eficiente de transmitir informação é a **conversa face a face** (A). É falso que o software "entregue no prazo" seja a medida de progresso (a medida é o software **funcionando**) e que a excelência técnica **reduza** a agilidade.
- **FGV SMF Cuiabá 2024 (TI, tarde), q. 43**: no cascata, os **requisitos são determinados na engenharia de sistemas** (C). A interação com o cliente não se restringe a projeto e manutenção, e codificação e testes não correm em paralelo.
- **FGV SMF Cuiabá 2024, q. 45**: garantia (estrutura de procedimentos e padrões organizacionais), planejamento (seleção e adaptação ao projeto) e controle (assegurar que sejam seguidos), na ordem 1-2-3 (A).
- **FGV São José dos Campos 2024 (Analista TI), q. 65**: ciclo de vida em cinco fases; a alternativa incorreta foi a D (implementação: "sistema validado; documentação convalidada").
- **FGV PBH 2023 (Auditor — Ciência da Computação), q. 48**: alteração de escopo pode ocorrer no modelo **iterativo** (repetição de ciclos) e no **ágil** (dependência do feedback do cliente) (D). O cascata **não** tem fases iterativas.

## Pegadinhas

- O cascata **não** é iterativo. Quem é guiado por risco é o **espiral**.
- O Manifesto não "proíbe" documentação, contratos ou planos: só dá mais valor aos itens da esquerda.
- No ágil, mudança tardia de requisito é **bem-vinda**. Não confunda isso com a regra do Scrum de não mudar a meta da Sprint em andamento.
- Na programação em par, as duas pessoas trabalham **num único computador**: uma codifica e a outra revisa. Não é divisão de tarefas.
- Planning Poker é técnica de **estimativa** de esforço, comum no Scrum e no XP, mas não é um evento oficial do Guia Scrum.
