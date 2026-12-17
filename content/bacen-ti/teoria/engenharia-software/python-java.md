---
status: revisado
fontes:
  - Tutorial oficial de Python | https://docs.python.org/pt-br/3/tutorial/
  - The Java Tutorials (Oracle) | https://docs.oracle.com/javase/tutorial/
---
## Resumo

Cobrança típica: **leitura de código** — dado um trecho curto em Python ou Java, prever o que ele imprime. Exige dominar tipos de dados, funções, recursão e as funções embutidas básicas.

## Python — essencial

- Tipagem dinâmica, indentação define blocos; tipos: `int`, `float`, `str`, `list`, `tuple`, `dict`, `set`, `bool`.
- **`len()`** devolve o tamanho: de `str` (nº de caracteres), de `list` (nº de elementos), de `dict` (nº de **pares chave-valor**).
- Cada chamada a `print()` imprime em uma linha própria (por padrão `end="\n"`); `print(a, b)` separa por espaço. Listas `[..]` mutáveis; tuplas `(..)` imutáveis; dicionário `{k: v}`.
- *List comprehension*, `range`, `for/while`, funções (`def`), `lambda`, exceções (`try/except`), módulos, orientação a objetos (`class`, herança).

## Java — essencial

- Tipagem estática e forte; compilado para *bytecode* e executado na JVM; todo código em classes; ponto de entrada `public static void main(String[] args)`.
- Tipos primitivos (`int`, `double`, `boolean`...) e referência (`String`, objetos); coletor de lixo.
- Orientação a objetos: herança, interfaces, polimorfismo, encapsulamento; coleções (`List`, `Map`, `Set`); exceções (checked/unchecked).

## Recursão — como traçar

Exemplo da prova (Java): `fun(y) = (y > 1) ? y + fun(y - 1) : 0`.
- `fun(3) = 3 + fun(2)`; `fun(2) = 2 + fun(1)`; `fun(1) = 0` (não satisfaz `y > 1`).
- Logo `fun(3) = 3 + 2 + 0 = **5**`. **Não é 6.** O caso-base retorna 0, não 1.

## O que a banca cobra

- **Item 94 (Java)**: código recursivo; afirmava saída `6` → **errado** (a saída é `5`).
- **Item 95 (Python)**: `len("Banco")` → `5`; `len(["Banco","Central","do Brasil"])` → `3`; `len({...2 chaves...})` → `2`. Os três valores (`5`, `3`, `2`, um por linha, pois são três `print()`) → **certo**.
- **FGV TCE-SC 2026, q. 80**: remover duplicatas com a melhor busca → **`set`** (C): elementos únicos, busca média O(1) por *hash*; `list`/`tuple` buscam em O(n); `linked_list` não é tipo nativo do Python.
- **FGV STN 2024 (Infra), q. 65 — JBoss Modules** (WildFly/JBoss EAP): cada módulo é um grupo isolado de classes com **classloader próprio**, que declara dependências de outros módulos; um módulo pode ser definido por um JAR ou por um diretório (gabarito A).
- Estratégia: **execute o código à mão**, passo a passo, sem confiar na "cara" do resultado.

## Pegadinhas

- Caso-base de recursão que retorna 0 versus 1.
- `len` de dicionário conta chaves (pares), não caracteres.
- Outras armadilhas de "o que imprime": divisão `/` (sempre float) × `//` em Python e divisão inteira de `int` em Java; *slicing* e índices negativos; `==` × `.equals()` em `String` no Java; `i++` × `++i`.
- Aspas "curvas" no PDF da prova são só formatação — em código real seriam aspas retas.
