---
status: rascunho
fontes:
  - CORE Econ — The Economy (cap. 4, interações sociais e teoria dos jogos) | https://www.core-econ.org/the-economy/
  - OpenStax — Principles of Microeconomics 3e (cap. 10, oligopólio e dilema dos prisioneiros) | https://openstax.org/details/books/principles-microeconomics-3e
---
## Resumo

Sob incerteza, o agente maximiza a utilidade esperada (von Neumann-Morgenstern). A curvatura da função de utilidade define a atitude diante do risco. Na teoria dos jogos, o equilíbrio de Nash é um perfil de estratégias em que ninguém ganha desviando sozinho. Em jogos sequenciais, o refinamento usual é o equilíbrio perfeito em subjogos, obtido por indução retroativa.

## Conceitos

- **Utilidade esperada**: EU = Σ pᵢ·U(wᵢ).
- **Equivalente de certeza (EC)**: o valor certo com U(EC) = EU. **Prêmio de risco** = E(w) − EC.
- **Atitude diante do risco**: U côncava (por exemplo, √w) indica aversão ao risco, com EC < E(w). U linear indica neutralidade, e U convexa, gosto pelo risco.
- **Equilíbrio de Nash** (estratégias puras): cada jogador dá a melhor resposta à estratégia do outro. Na matriz, marque as melhores respostas de cada jogador e procure as células em que as duas coincidem.
- **Estratégia dominante**: é a melhor qualquer que seja a escolha do outro. No dilema dos prisioneiros, o equilíbrio de Nash não é eficiente no sentido de Pareto.
- **Jogos sequenciais**: na indução retroativa, resolve-se primeiro a última jogada. O jogo pode ter equilíbrios de Nash sustentados por ameaças não críveis, que o equilíbrio perfeito em subjogos elimina.
- **Estratégias mistas**: todo jogo finito tem pelo menos um equilíbrio de Nash, possivelmente em estratégias mistas.

## O que a banca cobra

- **FGV STN 2024 (AFFC Econômico-Financeira), q. 63 → B**: U = √w com loteria de 4 ou 64 (50% cada). EU = 0,5·2 + 0,5·8 = 5 e EC = 5² = 25.
- **FGV STN 2024, q. 65 → A**: a banca considerou como equilíbrios de Nash em estratégia pura (Alto, Esquerda) e (Baixo, Direita), que são as células com melhores respostas mútuas na matriz. Pela indução retroativa, B joga Direita depois de Baixo (1 > 0), e A, comparando 2 com 1, escolhe Baixo. Assim, (Baixo, Direita) seria o perfeito em subjogos, mas a questão pedia os equilíbrios de Nash.

## Pegadinhas

- O EC é U⁻¹(EU), e não E(w): no exemplo, 25 e não 34.
- Nash ≠ perfeito em subjogos. Leia qual dos dois a questão pede.
- Indiferença (payoffs iguais) também conta como melhor resposta.
