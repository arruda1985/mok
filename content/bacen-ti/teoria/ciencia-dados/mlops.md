---
status: revisado
fontes:
  - Google Cloud — MLOps: Continuous delivery and automation pipelines in machine learning | https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
---
## Resumo

MLOps aplica práticas de DevOps ao ciclo de vida de ML: **unificar desenvolvimento (Dev) e operação (Ops) de sistemas de ML** com automação e monitoramento de ponta a ponta — da ingestão de dados à implantação e monitoramento — incluindo versionamento de dados, código e modelos para **reprodutibilidade e auditabilidade**.

## Conceitos

- **Etapas do processo de ML** (Google): extração de dados → análise exploratória → preparação (limpeza, divisão, transformação, *feature engineering*) → treinamento (com ajuste de hiperparâmetros) → avaliação (em *holdout*) → validação (supera *baseline*?) → *serving* (online, embarcado, lote) → monitoramento.
- **Níveis de maturidade (Google)**:
  - **Nível 0**: processo manual, orientado a scripts/notebooks; entrega de modelo "por cima do muro" para engenharia; releases raros; sem CI/CD; pouco monitoramento; risco de *training-serving skew*.
  - **Nível 1**: **automação do pipeline de ML** para **treinamento contínuo (CT)**; implanta-se o *pipeline* de treino (não só o modelo); validação de dados e de modelo, gatilhos, gestão de metadados.
  - **Nível 2**: **CI/CD do pipeline** — controle de versão, testes e build automatizados, *model registry*, *feature store*, *metadata store*, orquestrador.
- **CT (Continuous Training)**: propriedade específica de ML — retreinar e servir modelos automaticamente; gatilhos: agenda, novos dados, queda de desempenho, *concept drift*.
- **Feature store**: repositório centralizado que padroniza definição, armazenamento e acesso a *features* para treino e serving (evita skew, permite reuso).
- **Metadados de ML**: registram cada execução (versões, parâmetros, artefatos, métricas) → linhagem, reprodutibilidade, depuração, *rollback*.
- **Validação**: de dados (antes do treino: *schema skew* interrompe o pipeline; *data value skew* dispara retreino) e de modelo (supera o atual, consistente entre segmentos, compatível com a infraestrutura; depois *canary*/teste A/B).
- **Versionamento**: código (Git), dados e modelos (ex.: DVC, MLflow Model Registry), ambiente (contêineres) — garante reprodutibilidade e auditoria.
- **Monitoramento em produção**: *data drift* (mudança na distribuição de entrada), *concept drift* (mudança na relação entrada–alvo), latência, métricas de negócio.

## O que a banca cobra

- **Cebraspe BCB 2024 Q62** — automação do ciclo de produção de modelos vai da ingestão de dados à implantação, incluindo pré-processamento, treino e validação → **Certo**.
- **Cebraspe BCB 2024 Q63** — em MLOps, controle de versão abrange as mudanças nos ativos de ML para assegurar **reprodutibilidade e auditabilidade** → **Certo**.
- Nenhuma questão FGV deste tópico na base; esperar níveis de maturidade, CT, feature store, drift e versionamento.

## Pegadinhas

- CT (treino contínuo) é o diferencial de MLOps em relação ao DevOps clássico (CI/CD).
- No nível 1 implanta-se o **pipeline** de treinamento, não apenas o modelo treinado.
- Versionar só o código não basta: dados e modelos também.
- *Data drift* ≠ *concept drift*.
