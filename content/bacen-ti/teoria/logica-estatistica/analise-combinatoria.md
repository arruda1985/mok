---
status: rascunho
fontes:
  - OpenStax, Contemporary Mathematics (cap. 7, Probability: counting, permutations, combinations) | https://openstax.org/details/books/contemporary-mathematics
  - Provas FGV Receita Federal 2023 (AFRFB e ATRFB), Tipo 1 | https://conhecimento.fgv.br/concursos/rfb22
---
## Resumo

Contagem aparece sozinha (anagramas) ou como base de probabilidade (casos favoráveis / casos possíveis). Os três instrumentos são o princípio multiplicativo, a permutação (com repetição) e a combinação.

## Conceitos

- **Princípio fundamental da contagem**: etapas independentes multiplicam-se.
- **Permutação simples**: n!. **Com repetição**: n!/(a!·b!·…), dividindo pelos fatoriais das letras repetidas.
- **"Letras juntas"**: trate o grupo como um bloco; multiplique as arrumações **dentro** do bloco pelas arrumações dos blocos/letras **fora** dele.
- **Combinação**: C(n, k) = n!/(k!(n − k)!), quando a ordem não importa (grupos, comissões, apostas).
- **Arranjo**: A(n, k) = n!/(n − k)!, quando a ordem importa.
- **Hipergeométrica** (sorteio sem reposição de grupos): P = C(a, i)·C(b, j)/C(a + b, i + j).

## O que a banca cobra

- **RFB 2023 AFRFB, q. 23** (C): DEMOCRACIA com vogais juntas e consoantes juntas: 2 · (5!/2!) · (5!/2!) = 7200.
- **RFB 2023 ATRFB, q. 31** (B): SAUDADE com vogais juntas: (4!/2!) · (4!/2!) = 144.
- **RFB 2023 AFRFB, q. 20** (A): Mega-Sena após acertar 3 bolas: 1 em C(57, 3) = 29.260.
- **RFB 2023 AFRFB, q. 28** (B): 2 analistas e 1 auditor entre 6 + 4: C(6,2)·C(4,1)/C(10,3) = 0,5.

## Pegadinhas

- Esquecer de dividir pelas letras repetidas (A em DEMOCRACIA, D e A em SAUDADE).
- Quando os dois grupos devem ficar juntos, há 2 ordens de blocos (vogais–consoantes ou consoantes–vogais).
- Em loterias, a ordem do sorteio não importa: use combinação, não arranjo.
