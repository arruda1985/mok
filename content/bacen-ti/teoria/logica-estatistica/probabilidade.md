---
status: rascunho
fontes:
  - NIST/SEMATECH e-Handbook, 1.3.6.6.18 Binomial Distribution | https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm
  - NIST/SEMATECH e-Handbook, 1.3.6.6.1 Normal Distribution | https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm
  - OpenStax, Introductory Statistics 2e (caps. 3–6) | https://openstax.org/details/books/introductory-statistics-2e
  - Provas FGV Receita Federal 2023 (AFRFB e ATRFB), Tipo 1 | https://conhecimento.fgv.br/concursos/rfb22
---
## Resumo

A FGV cobra probabilidade de forma aplicada: probabilidade total com tabelas, complementar, independência, binomial, esperança (jogo honesto) e leitura de função de probabilidade. Quase tudo se resolve com P(A) = Σ P(A | Bi)·P(Bi) ou com 1 − P(complementar).

## Conceitos

- **Clássica**: P = casos favoráveis / casos possíveis (equiprováveis).
- **Complementar**: P(pelo menos um) = 1 − P(nenhum).
- **Independência**: P(A ∩ B) = P(A)·P(B). **União**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- **Condicional**: P(A | B) = P(A ∩ B)/P(B). **Probabilidade total**: P(A) = Σ P(A | Bi)·P(Bi). **Bayes**: P(Bi | A) = P(A | Bi)·P(Bi)/P(A).
- **Variável aleatória discreta**: função de probabilidade p(x), Σ p(x) = 1; E(X) = Σ x·p(x); Var(X) = E(X²) − [E(X)]².
- **Jogo honesto**: esperança de ganho zero ⇒ P(ganhar)·prêmio = P(perder)·perda.
- **Binomial(n, p)**: n ensaios independentes (com reposição); P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ; média np, variância np(1 − p).
- **Hipergeométrica**: sem reposição (ver análise combinatória).
- **Normal**: simétrica em torno de μ; padronização Z = (X − μ)/σ; P(−1,96 < Z < 1,96) = 0,95.

## O que a banca cobra

- **RFB 2023 AFRFB, q. 19** (D): probabilidade total em tabela de renda × saídas: 0,59.
- **RFB 2023 AFRFB, q. 25** (E): goleiro presente/ausente: 0,6·0,7 + 0,4·0,25 = 0,52.
- **RFB 2023 AFRFB, q. 29** (D): Binomial(4; 0,5), P(X > 1) = 1 − 5/16 = 0,6875.
- **RFB 2023 AFRFB, q. 28** (B): hipergeométrica, 0,5.
- **RFB 2023 ATRFB, q. 26** (C): jogo honesto com dois dados: (1/4)·X = (3/4)·10 ⇒ X = 30.
- **RFB 2023 ATRFB, q. 27** (D): pelo menos um dia sem chuva: 1 − 0,3·0,4 = 0,88.
- **RFB 2023 ATRFB, q. 29** (B): probabilidade total em tabela de livros: 0,41.
- **RFB 2023 ATRFB, q. 33** (B): P(X > 2) = p(3) = 0,2.

## Pegadinhas

- "Maior que 2" não inclui o 2; "mais de uma" = 2 ou mais.
- "Com reposição" ⇒ binomial; "sem reposição" ⇒ hipergeométrica.
- Ler o enunciado para saber qual evento é pedido: em "ir à praia sem pegar chuva" no fim de semana, a FGV considerou "ao menos um dia sem chuva" (0,88), não "dois dias sem chuva" (0,42, ausente das opções).
- Em tabelas, as linhas somam 1 dentro de cada subpopulação; o peso de cada linha vem da coluna de percentual.
