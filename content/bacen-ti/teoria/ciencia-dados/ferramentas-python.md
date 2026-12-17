---
status: revisado
fontes:
  - pandas — Package overview | https://pandas.pydata.org/docs/getting_started/overview.html
  - NumPy — Broadcasting | https://numpy.org/doc/stable/user/basics.broadcasting.html
  - Collective operation (MPI) — Wikipedia | https://en.wikipedia.org/wiki/Collective_operation
  - scikit-learn — User Guide | https://scikit-learn.org/stable/user_guide.html
  - Spark — RDD Programming Guide (PySpark) | https://spark.apache.org/docs/latest/rdd-programming-guide.html
---
## Resumo

O ecossistema Python de ciência de dados: **NumPy** (arrays n-dimensionais, cálculo numérico), **pandas** (dados tabulares rotulados), **Matplotlib/Seaborn** (gráficos), **scikit-learn** (ML clássico), **TensorFlow/Keras/PyTorch** (deep learning), **NLTK/spaCy** (PLN), **PySpark** (processamento distribuído). A banca pergunta "para que serve cada biblioteca" e operações distribuídas sobre arrays (MPI).

## Conceitos

- **NumPy**: `ndarray` multidimensional homogêneo, operações vetorizadas, álgebra linear, *broadcasting* (dimensões compatíveis quando iguais ou uma é 1). Base de pandas e scikit-learn.
- **pandas**: estruturas **Series** (1D rotulada) e **DataFrame** (2D rotulada, colunas de tipos heterogêneos); construída sobre NumPy. Recursos: tratamento de faltantes (NaN), `groupby` (split-apply-combine), `merge`/`join`, séries temporais (intervalos de datas, janelas móveis, *shift*), leitura/escrita de CSV, Excel, bancos SQL, HDF5.
- **scikit-learn**: API `fit`/`predict`/`transform`, *pipelines*, pré-processamento, seleção de modelos (`train_test_split`, `cross_val_score`, `GridSearchCV`), métricas.
- **Matplotlib/Seaborn/Plotly**: visualização. **SciPy**: estatística/otimização. **statsmodels**: modelos estatísticos.
- **Deep learning**: TensorFlow, Keras (alto nível), PyTorch.
- **PLN**: NLTK, spaCy, Hugging Face Transformers.
- **PySpark**: API Python do Spark (`SparkContext`/`SparkSession`, RDD, DataFrame).
- **Operações coletivas (MPI)** sobre arrays: **Broadcast** (um processo envia o mesmo dado a todos), **Reduce** (combina dados de todos — soma, min, max, prod — em um), **AllReduce** (reduce + resultado para todos), **Gather** (coleta em um), **AllGather** (coleta para todos), **Scatter** (divide os dados de um processo e entrega uma parte diferente a cada um), **AllToAll** (cada processo envia mensagem distinta a cada outro), **Barrier**, **Scan/prefix sum**. Não existe operação MPI padrão chamada "Expand/OneToAll".

## O que a banca cobra

- **FGV TCE-GO 2024 Q88** — objetivo principal do pandas: **facilitar a manipulação e análise de dados estruturados disponibilizando estruturas de dados** → **A**. (Cálculo numérico com arrays = NumPy; redes neurais = Keras/TF; texto = NLTK/spaCy.)
- **FGV SEFAZ-MG 2023 Q12** (**anulada**) — operação que **não** é MPI. Pelo conteúdo, a candidata é "**Expand/OneToAll**: distribui arrays para diferentes processos" (essa operação se chama *Scatter*). Mas a alternativa "Scatter/AllToAll" também agrupava operações distintas.

## Pegadinhas

- pandas ≠ NumPy: pandas é para dados **tabulares rotulados**; NumPy para arrays numéricos.
- Manipulação de datas existe no pandas, mas não é seu "objetivo principal".
- Scatter (um → partes diferentes para cada) ≠ Broadcast (um → mesmo dado para todos).
- AllReduce = Reduce + distribuição do resultado a todos.
