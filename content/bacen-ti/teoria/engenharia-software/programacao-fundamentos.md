---
status: rascunho
fontes:
  - Tutorial Python – Mais ferramentas de controle de fluxo | https://docs.python.org/pt-br/3/tutorial/controlflow.html
  - MDN – Equality comparisons and sameness | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness
  - The Java Tutorials – Control Flow Statements | https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html
---
## Resumo

Fundamentos de programação cobrados pela FGV: estruturas de controle (sequência, seleção, repetição), tipos e operadores, variáveis e escopo, funções/procedimentos, passagem de parâmetros, recursão, vetores/matrizes e noções de orientação a objetos. A cobrança costuma ser conceitual (diferença entre laços) ou de leitura de pequenos trechos de código, inclusive em JavaScript.

## Conceitos

- **Programação estruturada**: todo programa pode ser escrito com **sequência**, **seleção** (`if/else`, `switch/case`) e **repetição** (laços), sem `goto`, com módulos (funções/procedimentos).
- **Laços**:
  - **`for`** (contado): em C/Java, `for (init; condição; incremento)` reúne inicialização, teste e passo. É usado tipicamente quando o **número de iterações é conhecido** de antemão. O teste é feito **antes** de cada iteração.
  - **`while`** (pré-teste): repete **enquanto** a condição for verdadeira, testada antes de cada iteração; pode executar zero vezes. Usado quando o número de iterações **depende de uma condição**.
  - **`do...while`** / `repeat...until` (pós-teste): executa **ao menos uma vez**.
  - Em **Python**, o `for` "itera sobre os itens de qualquer sequência" (lista, string), não sobre uma progressão aritmética como em C/Pascal; `range(n)` gera `0..n-1` (**fim exclusivo**). `break` sai do laço mais interno; `continue` vai para a próxima iteração; o `else` de um laço roda se ele terminar **sem `break`**.
  - Qualquer `for` pode ser reescrito como `while` e vice-versa (equivalência de poder expressivo); a diferença é de legibilidade e intenção.
- **Operadores**: aritméticos (`/` vs divisão inteira `//` em Python; `%` resto), relacionais, lógicos com **curto-circuito** (`&&`/`and`, `||`/`or`), precedência.
- **JavaScript – igualdade**:
  - `==` (**igualdade ampla**): faz **coerção de tipos** antes de comparar → `1 == '1'` é `true`; `null == undefined` é `true`.
  - `===` (**igualdade estrita**): sem coerção; tipos diferentes dão `false` → `1 === '1'` é `false`.
  - `NaN` é diferente de si mesmo em `==` e `===`; `Object.is(NaN, NaN)` é `true`; `-0 === +0` é `true`, mas `Object.is(-0, +0)` é `false`.
  - `var` tem escopo de função (com *hoisting*); `let`/`const` têm escopo de bloco.
- **Passagem de parâmetros**: por **valor** (cópia) × por **referência** (alias). Java é sempre por valor (para objetos, passa-se por valor a **referência**); Python passa referências a objetos (mutáveis podem ser alterados dentro da função).
- **Recursão**: caso base + chamada recursiva que se aproxima dele; usa a pilha de chamadas (estouro se não houver caso base).
- **Tipos**: tipagem **estática** (Java, C) × **dinâmica** (Python, JS); **forte** (Python) × **fraca** (JS, com coerção implícita).

## O que a banca cobra

- **FGV – TCE-GO 2024 (Analista TI), q. 68**: diferença entre `for` e `while` na programação estruturada → **A**: `for` quando o número de iterações é conhecido antecipadamente; `while` quando é desconhecido e depende de uma condição. As outras alternativas trazem generalizações falsas: `while` "mais eficiente" (E), só `for` permitir declarar variáveis de controle (C), `while` "mais propenso" a laço infinito (D). A B descreve um uso comum, mas não é a diferença conceitual pedida.
- **FGV – SEF-MG 2023 (Auditor TI), q. 22**: em JavaScript, `1 == '1'` e `1 === '1'` → `true` e `false` (**E**).
- Para leitura de código em Python/Java, ver também *python-java*.

## Pegadinhas

- `while` pode executar **zero** vezes; `do...while` executa **pelo menos uma**.
- `==` em JS converte tipos; `===` não. Em Java, `==` em objetos compara **referências** (use `equals` para conteúdo).
- `range(1, 5)` em Python gera 1, 2, 3, 4 (o 5 fica de fora).
- O `else` de laço em Python **não** é executado se houve `break`.
- Divisão de inteiros: em Java `7/2` é `3`; em Python 3 `7/2` é `3.5` e `7//2` é `3`.
