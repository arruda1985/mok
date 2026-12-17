---
status: revisado
fontes:
  - scikit-learn — Cross-validation | https://scikit-learn.org/stable/modules/cross_validation.html
  - scikit-learn — Naive Bayes | https://scikit-learn.org/stable/modules/naive_bayes.html
  - scikit-learn — Model evaluation (métricas) | https://scikit-learn.org/stable/modules/model_evaluation.html
  - scikit-learn — Clustering | https://scikit-learn.org/stable/modules/clustering.html
---
## Resumo

Aprendizado de máquina (ML) = algoritmos que aprendem padrões a partir de dados para prever/decidir sem regras explícitas. Núcleo cobrado: famílias de algoritmos (regressão, classificação, agrupamento, associação, redução de dimensionalidade, regularização), avaliação (treino/validação/teste, **validação cruzada**, métricas como **recall**), *overfitting*/*underfitting*, Naive Bayes, K-means e marcos históricos da IA.

## Conceitos

- **Supervisionado** (dados rotulados: classificação, regressão) × **não supervisionado** (sem rótulos: agrupamento, associação, redução de dimensionalidade) × por reforço. Ver `tipos-aprendizado`.
- **Overfitting** (decora o treino, generaliza mal; alta variância) × **underfitting** (modelo simples demais; alto viés). Avaliar no próprio treino é erro metodológico.
- **Divisão**: treino / validação (ajuste de hiperparâmetros) / teste (avaliação final). `train_test_split` faz divisão aleatória.
- **Validação cruzada k-fold**: divide o treino em k partes; para cada uma, treina em **k − 1 folds** e valida no fold restante; a métrica é a **média** das k rodadas. Aproveita melhor os dados e estima a generalização (ajuda a detectar over/underfitting); o conjunto de teste final ainda deve ser reservado. Variantes: `StratifiedKFold` (mantém proporção de classes), `LeaveOneOut` (n rodadas; mais caro e com alta variância — 5 ou 10 folds são preferidos), `TimeSeriesSplit` (treino sempre no passado).
- **Métricas de classificação**: acurácia = acertos/total; **precisão** = TP/(TP+FP); **recall (sensibilidade)** = TP/(TP+FN); F1 = média harmônica de precisão e recall; acurácia balanceada = média do recall por classe; ROC AUC; *average precision*. Em dados **desbalanceados** a acurácia engana; para "não deixar escapar positivos" (fraude, doença), foque em **recall**. Regressão: MSE, MAE, R².
- **Naive Bayes**: aplica Bayes assumindo **independência condicional entre os atributos dado a classe**; treino rápido, bom em texto. Variantes: GaussianNB (contínuo), MultinomialNB (contagens/texto), ComplementNB (desbalanceado/texto), BernoulliNB (binário), CategoricalNB. Bom classificador, mas estimador de probabilidade ruim.
- **K-means**: particiona em **K** grupos (K definido previamente) minimizando a inércia (soma dos quadrados intra-cluster); alterna atribuição ao centróide mais próximo e recálculo dos centróides; converge para mínimo **local** (inicialização `k-means++` por padrão); supõe clusters convexos/isotrópicos. Outros: DBSCAN (densidade, não exige K, marca ruído), hierárquico aglomerativo (dendrograma; ligações ward, completa, média, simples).
- **Famílias de algoritmos**: regressão (linear, logística — apesar do nome, classifica —, MARS, LOESS); agrupamento (K-means, K-medians, hierárquico); **regularização** (Ridge/L2, LASSO/L1, Elastic Net, LARS) — **acrescenta** penalidade/informação para evitar overfitting; redução de dimensionalidade (PCA, PCR); regras de associação (Apriori, Eclat); árvores, SVM, k-NN, *ensembles* (random forest, boosting).
- **Escore Z** para outliers: z = (x − μ)/σ (μ = média, σ = desvio padrão).
- **Marcos da IA**: "invernos da IA" = períodos de **corte de financiamento e descrença**; ML ganhou força (não foi abandonado) nos anos 1990/2000; **AlexNet** (2012, ImageNet) = virada do deep learning; **GPT-3** (OpenAI, 2020) = salto em geração de texto. **ANI** (estreita, a que existe hoje, não evolui sozinha para AGI), **AGI** (geral, hipotética), **ASI** (superinteligência, hipotética, levanta riscos de controle).

## O que a banca cobra

- **FGV TCE-SC 2026 Q99** — fraude rara (1/10.000), acurácia enganosa, foco em detectar o máximo de fraudes reais → **recall** → **B**.
- **FGV TCE-GO 2024 Q87** — princípio do Naive Bayes: **independência condicional entre os atributos** → **C**.
- **FGV TCE-GO 2024 Q90** — supervisionados **requerem dados rotulados**; não supervisionados funcionam sem rótulos → **C**.
- **FGV STN 2024 (Transf. Digital) Q63** — K-means com notas A4, B2, C10, D8, E7, F5, G1, H4 em 4 grupos → **G0(C,D) G1(E,F) G2(B,G) G3(A,H)** → **E** (centróides 9; 6; 1,5; 4; soma dos quadrados intra-grupo = 4,5). Obs.: a partição ótima {1,2} {4,4,5} {7,8} {10} (SSE ≈ 1,67) **não** está entre as opções; E é a de menor inércia entre as alternativas e é um ponto fixo do algoritmo (cada nota fica com o centróide mais próximo; a nota 5 empata entre 4 e 6). As alternativas B e C nem formam grupos contíguos.
- **FGV STN 2024 (Transf. Digital) Q2** — história da IA: F (invernos = avanço acelerado), V (AlexNet 2012), F (ML abandonado nos anos 90/2000), V (GPT-3) → **D (F–V–F–V)**.
- **FGV STN 2024 (Transf. Digital) Q8** — ANI/AGI/ASI: F (ANI evolui sozinha para AGI), V (AGI ainda não alcançada), V (ASI e preocupações éticas/existenciais) → **A (F–V–V)**.
- **FGV SEFAZ-MG 2023 Q7** (**anulada**) — famílias de algoritmos de ML, marcar a **incorreta**. Pelo conteúdo, o erro está na de **regularização**, descrita como "processo de **diminuir** informações adicionais" (regularização **acrescenta** informação/penalidade). Também há a logística listada como "regressão", que é ambígua.
- **Cebraspe BCB 2024 Q52** — validação cruzada provê/estima a generalização e ajuda a identificar overfitting/underfitting → **Certo**.
- **Cebraspe BCB 2024 Q54** — k=5 "com subconjunto de tamanho k−1 para teste e o restante para validação" → **Errado** (k−1 folds treinam, 1 fold testa/valida).

## Pegadinhas

- k-fold: **k−1 para treino, 1 para teste**, repetido k vezes, média no final.
- Regressão **logística** é classificação; regularização **adiciona** penalidade.
- Acurácia alta em base desbalanceada não significa modelo bom; recall ↔ falsos negativos, precisão ↔ falsos positivos.
- K-means exige K e pode cair em mínimo local; não é supervisionado.
- Invernos da IA = retração, não euforia.
