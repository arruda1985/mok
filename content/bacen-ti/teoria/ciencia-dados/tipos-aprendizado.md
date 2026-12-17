---
status: revisado
fontes:
  - scikit-learn — Clustering | https://scikit-learn.org/stable/modules/clustering.html
  - Pan & Yang, A Survey on Transfer Learning (IEEE TKDE, 2010) | https://www.cse.ust.hk/~qyang/Docs/2009/tkde_transfer_learning.pdf
  - Transfer learning (Wikipedia) | https://en.wikipedia.org/wiki/Transfer_learning
---
## Resumo

Tipos de aprendizado de máquina pela natureza da supervisão: **supervisionado** (dados rotulados), **não supervisionado** (sem rótulos), **semissupervisionado** (poucos rótulos + muitos não rotulados), **autossupervisionado** (rótulos gerados dos próprios dados, base dos LLMs) e **por reforço** (agente aprende por recompensas). **Aprendizado por transferência** reaproveita conhecimento de uma tarefa/domínio em outro.

## Conceitos

- **Supervisionado**: aprende mapeamento X → y a partir de exemplos rotulados. **Classificação** (y categórico: árvore, SVM, Naive Bayes, regressão logística, k-NN) e **regressão** (y contínuo: linear, Ridge, LASSO).
- **Não supervisionado**: encontra estrutura sem rótulos. **Agrupamento/clustering** (organiza itens em grupos por similaridade: K-means, DBSCAN, hierárquico), **regras de associação** (Apriori), **redução de dimensionalidade** (PCA, t-SNE), detecção de anomalias.
- **Semissupervisionado**: combina poucos rótulos com muitos dados não rotulados.
- **Por reforço**: agente, ambiente, estado, ação, recompensa, política; equilíbrio exploração × *exploitation* (ex.: Q-learning).
- **Aprendizado por transferência**: conhecimento aprendido numa tarefa é reutilizado para melhorar outra relacionada (ex.: *fine-tuning* de rede pré-treinada). Taxonomia de **Pan & Yang (2010)** (conforme fontes secundárias consultadas; texto literal **a confirmar** no artigo):
  - **Indutiva**: **tarefas de origem e alvo diferentes** (domínios podem ou não ser iguais); exige alguns dados rotulados no alvo.
  - **Transdutiva**: **mesma tarefa**, **domínios diferentes** (ex.: adaptação de domínio); rótulos só na origem.
  - **Não supervisionada**: tarefas diferentes, sem dados rotulados (foco em clustering, redução de dimensionalidade).

## O que a banca cobra

- **FGV TCE-GO 2024 Q90** (ver `aprendizado-maquina`) — supervisionado exige dados **rotulados**; não supervisionado funciona com dados não rotulados → **C**.
- **Cebraspe BCB 2024 Q57** — agrupamento é método **não supervisionado** que busca similaridade e organiza itens em clusters → **Certo**.
- **Cebraspe BCB 2024 Q58** — "transferência **transdutiva** ocorre quando os domínios são os mesmos, mas as tarefas diferentes" → **Errado** (isso descreve a **indutiva**; na transdutiva a tarefa é a mesma e os domínios diferem).

## Pegadinhas

- Indutiva = **tarefa** muda; transdutiva = **domínio** muda (tarefa igual). A banca inverte.
- Clustering é não supervisionado; classificação é supervisionada (não confunda "grupos" com "classes").
- Supervisionado não é "só classificação": inclui regressão. Não supervisionado não é "só agrupamento".
- Reforço não usa rótulos, usa **recompensas**.
