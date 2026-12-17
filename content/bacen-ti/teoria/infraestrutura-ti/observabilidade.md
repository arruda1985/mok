---
status: revisado
fontes:
  - Prometheus - Metric types | https://prometheus.io/docs/concepts/metric_types/
  - Grafana - Data sources | https://grafana.com/docs/grafana/latest/datasources/
  - Grafana - Transform data | https://grafana.com/docs/grafana/latest/panels-visualizations/query-transform-data/transform-data/
  - Zabbix (documentação) | https://www.zabbix.com/documentation/current/en/manual
  - OpenTelemetry - Observability primer | https://opentelemetry.io/docs/concepts/observability-primer/
---
## Resumo

**Monitoramento** verifica condições conhecidas (está no ar? CPU acima de 90%?). **Observabilidade** é a capacidade de entender o estado interno de um sistema a partir de suas saídas, sobretudo os **três pilares**: **métricas**, **logs** e **traces** (rastreamento distribuído). Ferramentas típicas: Prometheus, Grafana, Zabbix, Nagios, ELK/Elastic, Jaeger, OpenTelemetry e soluções APM.

## Conceitos

- **Métricas**: séries numéricas no tempo (CPU, latência, taxa de erros). **Logs**: registros de eventos com carimbo de tempo. **Traces**: percurso de uma requisição entre serviços (spans).
- **Prometheus** (CNCF, open source): coleta por *pull* (scrape de endpoints `/metrics`), banco de séries temporais, linguagem **PromQL**, Alertmanager.
  - **Counter**: valor cumulativo que só **aumenta** (ou zera ao reiniciar) — ex.: nº de requisições, erros.
  - **Gauge**: valor que **sobe e desce** — ex.: temperatura, memória em uso.
  - **Histogram**: contagem de observações em *buckets* configuráveis + soma (ex.: duração de requisições).
  - **Summary**: amostra observações e calcula **quantis** em janela deslizante + soma e contagem.
- **Grafana**: consulta **diversos data sources** (Prometheus, Loki, Elasticsearch, bancos SQL etc.), **transforma** os dados e monta **dashboards** e alertas. Não é banco de métricas.
- **Zabbix** e **Nagios**: ferramentas **open source** de monitoramento de infraestrutura (hosts, serviços, rede). Zabbix usa agentes, SNMP, IPMI etc.
- **APM** (Application Performance Monitoring): instrumenta aplicações; captura **traces**, latência, *throughput* e **taxa de erros** (ex.: HTTP 500).
- **Sinais de ouro (Google SRE)**: latência, tráfego, erros, saturação. Método RED (Rate, Errors, Duration) e USE (Utilization, Saturation, Errors).
- **SLI/SLO/SLA**: indicador medido; objetivo interno; acordo contratual.
- **OpenTelemetry**: padrão aberto (CNCF) para gerar e exportar telemetria (métricas, logs, traces).

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura), Q66**: ferramentas open source de monitoramento de infraestrutura → **Zabbix e Nagios** (C). Distratores: Jenkins (CI/CD) e Nginx (servidor web/proxy).
- **Cebraspe – BCB 2024 (Analista TI)**: Grafana consulta vários data sources, transforma e gera dashboards → **Certo** (item 100); APM captura traces e taxa de erros HTTP 500 → **Certo** (item 102); item 101 (gauge como "contador único" para nº de chamadas) foi **anulado** — conceitualmente, contagem de chamadas é **counter**.

## Pegadinhas

- **Counter** só cresce; **gauge** sobe e desce. Contar requisições = counter.
- Grafana visualiza; Prometheus coleta e armazena.
- Jenkins é CI/CD; Nginx é servidor web — não são monitoramento.
- Monitoramento ≠ observabilidade: observabilidade responde perguntas não previstas a partir da telemetria.
