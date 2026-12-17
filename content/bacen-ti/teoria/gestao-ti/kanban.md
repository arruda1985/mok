---
status: revisado
fontes:
  - The Kanban Guide (Vacanti & Coleman) | https://kanbanguides.org/english/
  - The Scrum Guide 2020 | https://scrumguides.org/scrum-guide.html
---
## Resumo

Kanban é "uma estratégia para otimizar o fluxo de valor através de um processo" (Kanban Guide, versão atual v2025.5, de maio/2025; práticas, DoW e métricas abaixo conferidas nela). Funciona como **sistema puxado**, baseado em **visualização do fluxo**, **controle do WIP** e **melhoria contínua**. Não prescreve papéis nem cerimônias, e é usado sozinho ou combinado com Scrum.

## Conceitos

- **3 práticas** (aplicadas juntas):
  1. definir e visualizar o fluxo de trabalho;
  2. gerenciar ativamente os itens no fluxo;
  3. melhorar o fluxo.
- **Definição de Fluxo de Trabalho (DoW)**, elementos mínimos:
  - unidades de valor (itens);
  - pontos de início e fim;
  - estados intermediários;
  - **como o WIP é controlado**;
  - políticas explícitas;
  - **SLE**: expectativa de nível de serviço, um prazo com probabilidade, baseada no tempo de ciclo histórico.
- **4 métricas de fluxo obrigatórias**:
  - **WIP**: iniciados e não terminados;
  - **Throughput**: itens concluídos por unidade de tempo;
  - **Work Item Age**: tempo desde o início, para itens em andamento;
  - **Cycle Time**: do início ao fim.
- **Controle de WIP** cria o sistema puxado: só se puxa novo trabalho quando há sinal de capacidade.
- **Quadro Kanban**: colunas = estados. Os limites de WIP por coluna expõem gargalos.
- Lead time (do pedido à entrega) ≠ cycle time (do início do trabalho ao fim). O CFD (diagrama de fluxo cumulativo) mostra WIP e gargalos.
- O Scrum Guide 2020 cita *burn-downs*, *burn-ups* e fluxo cumulativo como práticas de previsão; o Kanban é usado para dar visibilidade ao progresso da sprint.

## O que a banca cobra

- **BCB 2024 (Cebraspe) q.118**: "O Kanban é uma ferramenta que prevê o progresso de uma sprint no Scrum" → **Certo** (gabarito definitivo; o preliminar era E e foi alterado após recursos, com a justificativa "o Kanban é uma ferramenta que prevê o progresso de uma sprint no Scrum").
  - Leitura da banca: o quadro e as métricas de fluxo ajudam a visualizar e prever o andamento.
- Não há questão FGV específica de Kanban na base. Espere cobrança conceitual: WIP, sistema puxado, métricas de fluxo, diferença em relação ao Scrum.

## Pegadinhas

- Kanban **não** tem sprints, papéis nem eventos obrigatórios; as revisões podem ser contínuas.
- Limitar WIP **aumenta** o fluxo e a previsibilidade (lei de Little: tempo de ciclo ≈ WIP / throughput). Iniciar mais trabalho não acelera a entrega.
- Cycle time ≠ lead time ≠ work item age (este último vale só para itens ainda em andamento).
