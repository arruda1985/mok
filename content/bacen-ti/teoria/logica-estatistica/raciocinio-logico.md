---
status: rascunho
fontes:
  - OpenStax, Contemporary Mathematics (cap. 2, Logic) | https://openstax.org/details/books/contemporary-mathematics
  - Prova FGV TCE-SC 2026, Auditor Fiscal de Controle Externo (Computação), Tipo 2 | https://conhecimento.fgv.br/concursos/tcesc26
---
## Resumo

Na FGV, "Raciocínio Lógico" costuma vir como **problemas de raciocínio** (verdades e mentiras, quebra-cabeças numéricos, calendário, ordenação), mais do que como cálculo formal de proposições. A técnica é sempre a mesma: testar hipóteses e eliminar as que levam a contradição.

## Conceitos

- **Proposição**: frase declarativa com valor V ou F. Conectivos: negação (¬p), conjunção (p ∧ q), disjunção (p ∨ q), disjunção exclusiva, condicional (p → q, só falsa com V → F) e bicondicional (p ↔ q).
- **Equivalências mais cobradas**: p → q ≡ ¬q → ¬p (contrapositiva) ≡ ¬p ∨ q. De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q. Negação da condicional: ¬(p → q) ≡ p ∧ ¬q.
- **Quantificadores**: a negação de "todo A é B" é "algum A não é B"; a de "nenhum A é B" é "algum A é B".
- **"Apenas uma afirmação é verdadeira"**: suponha cada uma verdadeira e as demais falsas; descarte as suposições contraditórias. Procure primeiro afirmações que **implicam** outras (se a 1ª implica a 3ª, a 1ª não pode ser a única verdadeira).
- **Calendário**: um mês de 31 dias = 4 semanas + 3 dias; os três dias da semana que aparecem 5 vezes são os dos dias 1, 2 e 3 (e 29, 30, 31). Dias que distam múltiplos de 7 caem no mesmo dia da semana.
- **Ordenação por trocas de vizinhos**: o número mínimo de trocas adjacentes para ordenar uma sequência é o **número de inversões** (pares fora de ordem).
- **Quebra-cabeças de soma** (círculos, quadrados mágicos, criptoaritmética): monte equações por coluna/região, começando pelo que tem menos incógnitas; use o "vai-um" na adição.

## O que a banca cobra

- **TCE-SC 2026, q. 12** (A): três afirmações, só uma verdadeira; a 1ª implica a 3ª, então a 2ª é a única verdadeira ⇒ Catarina comprou a bolsa.
- **TCE-SC 2026, q. 14** (C): maio com 5 quartas e 4 quintas ⇒ 29, 30, 31 = seg, ter, qua ⇒ dia 15 = segunda.
- **TCE-SC 2026, q. 19** (B): menor número de "pulos" para ordenar 6 3 5 1 4 2 = 11 inversões.
- **TCE-SC 2026, q. 11** (D) e **q. 13** (E): quebra-cabeças numéricos (cinco círculos com soma 20; criptoaritmética ABA + DCCD = 2026).
- Não há, nas provas importadas, questão de tabela-verdade ou equivalência formal; elas são comuns em outras provas FGV (a confirmar para o BACEN).

## Pegadinhas

- "Apenas uma é verdadeira" ≠ "apenas uma é falsa": releia o comando.
- Negar "Laura comprou a bolsa" não diz o que Laura comprou: diz só que não foi a bolsa.
- Condicional com antecedente falso é verdadeira.
- Em criptoaritmética, letras diferentes ⇒ algarismos diferentes: use isso para descartar casos (ex.: C = A).
