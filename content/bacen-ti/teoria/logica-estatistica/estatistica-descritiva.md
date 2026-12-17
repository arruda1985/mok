---
status: rascunho
fontes:
  - NIST/SEMATECH e-Handbook, 1.3.5.1 Measures of Location | https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm
  - NIST/SEMATECH e-Handbook, 1.3.5.6 Measures of Scale | https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm
  - OpenStax, Introductory Statistics 2e (cap. 2) | https://openstax.org/details/books/introductory-statistics-2e
  - Provas FGV Receita Federal 2023 (AFRFB e ATRFB), Tipo 1 | https://conhecimento.fgv.br/concursos/rfb22
---
## Resumo

Medidas de **posição** (média, mediana, moda) e de **dispersão** (amplitude, variância, desvio padrão, coeficiente de variação). A FGV gosta de comparar dispersões sem fazer conta pesada e de pedir média × mediana em listas curtas.

## Conceitos

- **Média**: x̄ = Σxi/n. **Ponderada**: Σwi·xi/Σwi.
- **Mediana**: valor central dos dados **ordenados** (n ímpar: posição (n + 1)/2; n par: média dos dois centrais). Robusta a valores extremos.
- **Moda**: valor mais frequente.
- **Variância amostral**: s² = Σ(xi − x̄)²/(n − 1); populacional divide por n. **Desvio padrão** = raiz da variância; **CV** = s/x̄.
- **Propriedades**: somar uma constante desloca a média e não muda o desvio padrão; multiplicar por c multiplica média e desvio padrão por |c| (variância por c²).
- **Progressão aritmética** de razão r com n termos: desvio padrão populacional = r·√((n² − 1)/12). Mais termos ou maior razão ⇒ mais dispersão.
- **Assimetria**: média > mediana sugere cauda à direita.

## O que a banca cobra

- **RFB 2023 AFRFB, q. 27** (C): entre cinco amostras, a de menor desvio padrão é 100, 101, 102, 103 (razão 1, só 4 termos); o nível alto (100) não importa.
- **RFB 2023 ATRFB, q. 32** (C): 11 salários, média 2,5 e mediana 2,3 ⇒ diferença 0,2.
- Tabelas com médias ponderadas aparecem como probabilidade total (AFRFB q. 19; ATRFB q. 29).

## Pegadinhas

- Calcular a mediana sem ordenar os dados.
- Confundir "valores grandes" com "dados dispersos": o desvio padrão é invariante a translação.
- Variância amostral (n − 1) × populacional (n): leia o enunciado; em comparações, tanto faz.
