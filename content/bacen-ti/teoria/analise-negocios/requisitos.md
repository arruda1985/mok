---
status: revisado
fontes:
  - IEEE - SWEBOK Guide v4 (Software Requirements) | https://www.computer.org/education/bodies-of-knowledge/software-engineering
  - IIBA - Task cards: Elicitation and Collaboration | https://www.iiba.org/contentassets/05fff37ba2b84f86887dc3f876085547/all-task-cards-elicitation-and-collaboration.pdf
---
## Resumo

**Engenharia de Requisitos** abrange **elicitação** (descoberta), **análise**, **especificação**, **validação** e **gerência** de requisitos. A FGV cobra técnicas de elicitação, histórias de usuário, MVP e técnicas de validação (revisão, prototipação, casos de teste).

## Conceitos

- **Tipos**: **funcionais** (o que o sistema faz); **não funcionais** (qualidades/restrições: desempenho, segurança, usabilidade, disponibilidade); de domínio; de negócio, de usuário/stakeholder, de sistema.
- **Técnicas de elicitação** (lista não exaustiva; o BABOK traz 50 técnicas gerais):
  - **Entrevista** (estruturada/não estruturada), **questionário**.
  - **Brainstorming**: geração ampla e criativa de ideias em grupo, **sem críticas imediatas**.
  - **Grupo focal**: grupo de usuários/clientes discute atitudes e percepções sobre um produto, conduzido por moderador.
  - **Workshop de requisitos** (ex.: JAD): sessão estruturada e facilitada para definir/consolidar requisitos com stakeholders.
  - **Observação/etnografia** (passiva ou ativa, imersão no ambiente de trabalho), análise de documentos, **prototipação**, cenários e casos de uso, análise de interfaces.
- **Ágil**: **histórias de usuário** ("Como <papel>, quero <objetivo>, para <benefício>"); critérios **INVEST** (independente, negociável, valiosa, estimável, pequena, testável) e **3 Cs** (cartão, conversa, confirmação); critérios de aceitação; podem expressar restrições/requisitos não funcionais. Backlog do produto.
- **MVP (Produto Mínimo Viável)**: versão com o mínimo de funcionalidades para **testar hipóteses** de negócio e aprender com usuários reais em mercados incertos (Lean Startup).
- **Validação** (requisitos certos para o cliente): **revisões/inspeções**, **prototipação**, **geração de casos de teste** (requisito difícil de testar indica problema), análise de modelos. São **complementares**.
- **Verificação**: requisitos bem escritos, consistentes, completos, não ambíguos, rastreáveis.
- **Gerência**: rastreabilidade (matriz), controle de mudanças, priorização (MoSCoW: *Must, Should, Could, Won't*).

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Transformação Digital)**:
  - Q48: só III (MVP valida hipóteses críticas com funcionalidades essenciais) está correta → **III, apenas** (B). I é falsa (elicitação inclui observação/imersão); II é falsa (histórias não servem "exclusivamente" a requisitos funcionais detalhados).
  - Q49: técnica que estimula criatividade, todos participam, sem críticas imediatas → **brainstorm** (D).
  - Q50: **Prototipação e Revisão de Requisitos são complementares e dão base para a criação de casos de teste** (B).

## Pegadinhas

- Palavras absolutas ("exclusivamente", "limitada a", "substitui") costumam tornar a assertiva falsa.
- Brainstorming ≠ grupo focal: grupo focal colhe percepções de usuários; brainstorming gera ideias sem julgamento.
- Validação (o requisito certo) ≠ verificação (o requisito escrito certo).
- MVP não é "versão incompleta de baixa qualidade"; é instrumento de aprendizado.
