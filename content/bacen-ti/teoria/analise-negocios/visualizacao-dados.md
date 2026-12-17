---
status: revisado
fontes:
  - Microsoft Learn - What is Power Query? | https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query
  - Financial Times - Visual Vocabulary | https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary
---
## Resumo

**Visualização de dados** é a escolha da representação gráfica adequada ao **tipo de dado** e à **pergunta** (comparação, composição, distribuição, relação, evolução temporal, espacial). Na prova também aparecem ferramentas de BI/planilha para preparar dados (Power Query, Power BI).

## Conceitos

- **Tipo de dado → gráfico**:
  - **Séries temporais**: gráfico de **linha** (índice/linha), área, barras por período.
  - **Categóricos**: **barras/colunas** (comparação), **pizza/rosca** (composição de poucas partes de um todo).
  - **Multivariados/relações**: **dispersão** e **matriz de dispersão** (*scatterplot matrix*), bolhas, coordenadas paralelas, mapa de calor de correlação.
  - **Espaciais/geográficos**: mapas coropléticos, **mapas de calor** sobre território, mapas de símbolos.
  - **Distribuição**: histograma, *boxplot*, violino.
  - **Hierárquicos**: *treemap*, *sunburst*.
- **Boas práticas**: eixo de barras começando em zero; evitar 3D e pizza com muitas fatias; cores com significado e acessíveis; *data-ink ratio* (Tufte); título que diga a mensagem.
- **Dashboards e BI**: KPIs, filtros, *drill-down*. Ferramentas: Power BI, Tableau, Looker, Grafana (operacional).
- **Power Query** (Excel e Power BI): mecanismo de **ETL** — conecta a centenas de fontes (arquivos, pastas, bancos, web), **transforma** dados com interface gráfica (linguagem M) e permite **atualizar** a consulta para refletir alterações nas fontes, sem copiar e colar. Power Pivot: modelo de dados/DAX.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Transformação Digital), Q52**: associação → matriz de dispersão = **multivariados (2)**; mapa de calor = **espaciais (3)**; gráfico de linha = **séries temporais (1)**; pizza = **categóricos (4)** → **2 – 3 – 1 – 4** (C).
- **FGV – TCE-SC 2026 (Auditor TI), Q90**: consolidar 12 planilhas em relatório anual que se atualiza automaticamente, extraindo e transformando dados externos → **Power Query** (C).

## Pegadinhas

- "Mapa de calor" pode ser matriz de correlação (multivariado) ou mapa geográfico; na questão FGV foi associado a **dados espaciais**.
- Pizza só para composição de poucas categorias; não para tendência temporal.
- Colar Especial → Valores **quebra** o vínculo com a fonte; macro de formatação não extrai dados.
