---
status: revisado
fontes:
  - HDFS Architecture | https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html
  - Apache Hadoop YARN | https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html
  - MapReduce Tutorial | https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html
  - Spark — RDD Programming Guide | https://spark.apache.org/docs/latest/rdd-programming-guide.html
  - Spark SQL — Performance Tuning (AQE) | https://spark.apache.org/docs/latest/sql-performance-tuning.html
  - Zaharia et al., Spark: Cluster Computing with Working Sets (HotCloud 2010) | https://www.usenix.org/legacy/event/hotcloud10/tech/full_papers/Zaharia.pdf
---
## Resumo

Big Data = volume, velocidade e variedade (+ veracidade, valor) que exigem processamento **distribuído**. Ecossistema Hadoop: **HDFS** (armazenamento), **YARN** (gerência de recursos), **MapReduce** (processamento em lote). **Spark** processa em memória com RDDs/DataFrames, avaliação preguiçosa e otimizações como **AQE**. A banca cobra detalhes literais das documentações oficiais.

## Conceitos

- **HDFS**: arquivos grandes divididos em **blocos** (típico 128 MB), replicados entre DataNodes. **NameNode** gerencia o *namespace* (abrir, fechar, renomear) e o mapeamento de blocos; **DataNodes** armazenam blocos e enviam *Heartbeat* e *Blockreport*. Metadados: **EditLog** (alterações) + **FsImage** (imagem do namespace), consolidados em *checkpoint*.
  - Fator de replicação: definido na criação do arquivo e **pode ser alterado depois**.
  - Arquivos **write-once** (exceto *append* e *truncate*), com **estritamente um escritor** por vez.
  - **Safemode**: no início, o NameNode **não replica blocos**; um bloco é "replicado com segurança" quando o **número mínimo** de réplicas fez *check-in* com o NameNode.
  - O NameNode não deixa um DataNode ter mais de uma réplica do mesmo bloco → máximo de réplicas = nº de DataNodes. Política *rack-aware* (fator 3): uma réplica local, duas em outro rack.
- **YARN**: separa gerência de recursos e agendamento/monitoramento em *daemons*. **ResourceManager** (autoridade máxima que arbitra recursos) = **Scheduler** (aloca recursos sob restrições de capacidade/filas; "puro": não monitora nem rastreia status, não reinicia tarefas) + **ApplicationsManager** (aceita jobs, negocia o 1º contêiner para o ApplicationMaster e o reinicia em falha). **NodeManager**: agente por máquina, responsável pelos contêineres **e por monitorar seu uso de recursos** (CPU, memória, disco, rede), reportando ao RM. **ApplicationMaster**: um por aplicação, negocia recursos e acompanha tarefas.
- **MapReduce**: *input splits* (uma tarefa map por split) → **Map** (transforma pares de entrada em **pares chave-valor intermediários**) → **Shuffle** (cada reducer busca sua partição das saídas dos mappers) e **Sort** (agrupa por chave) → **Reduce** (agrega valores de mesma chave). *Combiner* = agregação local antes do shuffle. Contagem de palavras: Splitting → Mapping → Shuffling → Reducing.
- **Spark (artigo de 2010)**: RDD = coleção **somente leitura** de objetos particionada entre máquinas, reconstruível se uma partição se perde (**linhagem**/*lineage*). O artigo descreve "duas abstrações principais": **RDDs e operações paralelas**, além de **dois tipos restritos de variáveis compartilhadas**: **broadcast** e **acumuladores**. Usuário pode fazer **cache** explícito de RDDs em memória para reuso.
- **RDD (guia atual)**: **transformações** criam novo dataset (ex.: `map`, `filter`) e são **lazy**; **ações** retornam valor ao *driver* (ex.: `reduce`, `count`, `collect`, `first`). Em `lines = sc.textFile("data.txt")`, o dataset **não é carregado**: `lines` é **apenas um ponteiro para o arquivo**; `lineLengths = lines.map(...)` não é calculado de imediato; `reduce` é ação e dispara a execução. `cache()` = `persist(MEMORY_ONLY)`.
- **Shuffle**: redistribuição de dados entre partições/executores — caro. Causado por `repartition`/`coalesce`, operações **ByKey** (`groupByKey`, `reduceByKey`…) e **joins**. Para agregação, prefira `reduceByKey`/`aggregateByKey` a `groupByKey`.
- **AQE (Adaptive Query Execution)**: usa estatísticas **em tempo de execução**; ativa por padrão desde Spark 3.2.0. Recursos: coalescer partições pós-shuffle; converter *sort-merge join* em *broadcast hash join*; **skew join optimization** (divide — e replica se preciso — partições enviesadas em tarefas menores; partição é "skewed" se > 5× a mediana e > 256 MB). `spark.sql.autoBroadcastJoinThreshold` padrão 10 MB.
- **Streaming em micro-batch** (Spark Streaming): acumula tuplas por um intervalo de lote, particiona em blocos e processa como *pipeline* map/reduce em memória; o *stream* é obtido repetindo batching+processing. Em implementações como o Spark Streaming, os receptores continuam recebendo dados enquanto o lote anterior é processado, ou seja, as fases de lotes consecutivos normalmente **se sobrepõem** (acumula-se o lote n+1 enquanto se processa o n) — a fonte exata usada pela banca fica **a confirmar** (a questão da SEFAZ-MG sobre isso foi anulada).
- **Deduplicação**: dividir em *chunks*, calcular *hash/fingerprint*, comparar com índice de hashes existentes; se coincidir, apenas referencia o bloco existente; senão, armazena e indexa.
- **Outliers**: escore Z = (x − μ)/σ, μ = **média**, σ = **desvio padrão**.

## O que a banca cobra

- **FGV STN 2024 (Transf. Digital) Q64** — contagem de palavras: **Splitting – Mapping – Shuffling – Reducing** → **E**.
- **FGV STN 2024 (Transf. Digital) Q66** — escore Z: μ = **média aritmética**, σ = **desvio padrão** → **D**.
- **FGV TCE-SC 2026 Q84** — fase MAP: **transformar dados de entrada em pares chave-valor** → **C**.
- **FGV TCE-SC 2026 Q73** — operação que causa shuffle e exige cautela: **groupByKey()** → **C**.
- **FGV TCE-SC 2026 Q91** — desbalanceamento em join, dividir partição sobrecarregada em tempo de execução → **Adaptive Query Execution com Skew Join Optimization** → **B**.
- **FGV SEFAZ-MG 2023 Q8** — replicação no HDFS, marcar a **incorreta**: "bloco replicado com segurança quando **as três réplicas** são verificadas" (a doc diz **número mínimo** de réplicas) → **D**.
- **FGV SEFAZ-MG 2023 Q9** — característica que **não** é do Spark: "Spark provê **três** abstrações: RDDs, operações paralelas e operações de comunicação" (o artigo fala em RDDs + operações paralelas + 2 tipos de variáveis compartilhadas) → **B**.
- **FGV SEFAZ-MG 2023 Q10** — RDDs, marcar a incorreta: "transformações só são computadas quando uma ação **ou determinadas transformações** exigem resultado no driver" (pela doc, **só ações** disparam a computação) → **E**.
- **FGV SEFAZ-MG 2023 Q11** (**anulada**) — processamento stream em micro-batches (fases batching/processing, estágios map e reduce).
- **FGV SEFAZ-MG 2023 Q13** — o que **não** é característica do YARN: "NodeManager **não** é responsável pelo monitoramento de recursos" (a doc diz que **é**) → **D**.
- **FGV SEFAZ-MG 2023 Q14** — código PySpark, marcar a incorreta: "A variável `linhas` **não** é apenas um ponteiro para o arquivo" (a doc diz que **é** apenas um ponteiro) → **B**.
- **FGV SEFAZ-MG 2023 Q16** (**anulada**) — passos de uma técnica genérica de deduplicação (chunking, hash/fingerprint, comparação com índice de hashes).
- **Cebraspe BCB 2024 Q55** (**anulada**) — Secondary NameNode faz *checkpoints* periódicos e controla o tamanho do EditLog; gabarito preliminar **Certo**, anulado porque "o item possibilita mais de uma interpretação" (justificativa oficial do Cebraspe).

## Pegadinhas

- Safemode: **sem** replicação; "seguro" = número **mínimo** de réplicas, não "três".
- Scheduler do YARN é "puro" (não monitora); quem monitora recursos do nó é o **NodeManager**.
- `textFile` não carrega nada; transformações são lazy; só ações executam.
- `groupByKey` move todos os valores pela rede; `reduceByKey` combina localmente antes.
- Broadcast **evita** shuffle (envia tabela pequena a todos os executores).
- Secondary NameNode **não** é *hot standby* do NameNode.
