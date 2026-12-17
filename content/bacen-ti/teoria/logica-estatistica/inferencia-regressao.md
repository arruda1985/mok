---
status: rascunho
fontes:
  - NIST/SEMATECH e-Handbook, 1.3.5.2 Confidence Limits for the Mean | https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm
  - NIST/SEMATECH e-Handbook, 1.3.6.6.6 Chi-Square Distribution | https://www.itl.nist.gov/div898/handbook/eda/section3/eda3666.htm
  - NIST/SEMATECH e-Handbook, 7.1.3.1 Critical values and p values | https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm
  - NIST/SEMATECH e-Handbook, 4.4.4 How can I tell if a model fits my data? | https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm
  - OpenStax, Introductory Statistics 2e (caps. 7–9 e 12) | https://openstax.org/details/books/introductory-statistics-2e
  - Provas FGV Receita Federal 2023 (AFRFB e ATRFB), Tipo 1 | https://conhecimento.fgv.br/concursos/rfb22
---
## Resumo

Distribuições amostrais, intervalo de confiança, teste de hipóteses e regressão linear simples. A FGV cobra a relação IC × teste, o cálculo do IC com variância conhecida e a interpretação de r e R².

## Conceitos

- **Média amostral** de população normal: X̄ ~ N(μ, σ²/n). Pelo TCL, vale aproximadamente para n grande, qualquer que seja a população.
- **Soma dos quadrados dos desvios**: Q = Σ(Xi − X̄)²; em amostra normal, Q/σ² = (n − 1)S²/σ² ~ χ² com n − 1 g.l., e **X̄ e S² são independentes**.
- **IC para μ (σ conhecido)**: x̄ ± z·σ/√n (z = 1,96 para 95%). σ desconhecido: x̄ ± t(n − 1)·s/√n.
- **IC para proporção**: p̂ ± z·√(p̂(1 − p̂)/n).
- **Teste × IC**: no teste bilateral ao nível α, rejeita-se H0: θ = θ0 se θ0 cair **fora** do IC de confiança 1 − α; dentro, não se rejeita. Não existe "inconclusivo".
- **Erros**: tipo I = rejeitar H0 verdadeira (prob. α); tipo II = não rejeitar H0 falsa (β); poder = 1 − β. **p-valor** < α ⇒ rejeita.
- **Regressão linear simples** Y = a + bX + e por mínimos quadrados: b = Sxy/Sxx; a = ȳ − b·x̄. O **sinal de b** (igual ao de r) indica relação crescente ou decrescente; o intercepto é o valor previsto para X = 0.
- **R² = r²** (na simples): fração da variação total explicada pela regressão.

## O que a banca cobra

- **RFB 2023 AFRFB, q. 30** (C): X̄ ~ N(μ, σ²/n) e Q/σ² ~ χ²(n − 1) corretas; "X̄ e Q fortemente correlacionadas" errada (são independentes).
- **RFB 2023 AFRFB, q. 31** (E): IC (0,18; 0,22): p0 = 0,2 não é rejeitado; 0,15 e 0,23 são rejeitados ⇒ F, F, F.
- **RFB 2023 AFRFB, q. 32** (D): r = 0,756 ⇒ R² ≈ 0,57.
- **RFB 2023 ATRFB, q. 34** (A): 44,65 ± 1,96·10/8 = (42,2; 47,1).
- **RFB 2023 ATRFB, q. 35** (B): r = 0,9 ⇒ R² = 0,81 (bom ajuste); o intercepto não indica relação crescente.

## Pegadinhas

- Usar a variância (100) no lugar do desvio padrão (10) no IC.
- R² é r², não r; r = 0,9 explica 81%, não 90%.
- Inclinação × intercepto: só a inclinação (ou r) fala da direção da relação.
- Não rejeitar H0 não "prova" H0; e não há zona inconclusiva no teste com IC.
