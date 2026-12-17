---
status: revisado
fontes:
  - Refactoring Guru — Padrões de projeto | https://refactoring.guru/pt-br/design-patterns
  - Gamma et al. — Design Patterns (GoF, 1994), livro | https://en.wikipedia.org/wiki/Design_Patterns
  - GRASP (Larman) | https://en.wikipedia.org/wiki/GRASP_(object-oriented_design)
---
## Resumo

**GoF** catalogam 23 padrões de projeto em três categorias (criação, estrutural, comportamental). **GRASP** são 9 princípios (Larman os chama de "padrões GRASP") de atribuição de responsabilidades em orientação a objetos.

## GoF — 23 padrões

**Criação** (como criar objetos):
- **Abstract Factory**: interface para criar **famílias** de objetos relacionados sem especificar classes concretas.
- **Builder**: **separa a construção** de um objeto complexo de sua representação, de modo que o mesmo processo de construção crie representações diferentes.
- **Factory Method**, **Prototype**, **Singleton**.

**Estruturais** (como compor classes/objetos):
- **Adapter** (compatibiliza interfaces), **Bridge**, **Composite** (árvore parte-todo tratada uniformemente), **Decorator** (**adiciona responsabilidades a um objeto dinamicamente**), **Facade** (interface **simplificada** para um subsistema), **Flyweight**, **Proxy**.

**Comportamentais** (como objetos interagem):
- **Memento** (**captura e externaliza o estado interno** sem violar o encapsulamento, para restaurar depois), **Observer**, **Strategy**, **State**, **Command**, **Iterator**, **Mediator**, **Template Method**, **Visitor**, **Chain of Responsibility**, **Interpreter**.

## GRASP — 9 princípios

Information Expert (atribuir a responsabilidade a quem tem a informação), Creator (quem cria instâncias), Controller (recebe e coordena eventos do sistema), Low Coupling, High Cohesion, Polymorphism, Pure Fabrication (classe artificial para preservar coesão/acoplamento), Indirection (intermediário para reduzir acoplamento), Protected Variations (proteger pontos de variação atrás de interfaces).

O GoF também classifica por **escopo**: de classe (ex.: Factory Method, Adapter de classe, Interpreter, Template Method) ou de objeto (os demais).

## O que a banca cobra

- Associar **definição ↔ padrão ↔ categoria**. O item de 2024 trocou definições:
  - "**Abstract Factory** (criação) e **Facade** (estrutural)" — as categorias estão certas, mas a definição de Facade como "separa a construção de um objeto complexo da sua representação" é a do **Builder** → errado.
  - "**Composite** atribui responsabilidades adicionais dinamicamente" — isso é **Decorator** → errado; a parte do Memento estava certa.
- **FGV SEF-MG 2023, q. 18**: pilar de OO mais usado pelo Abstract Factory → **abstração** (D): o cliente depende só de interfaces abstratas de fábrica e produto, sem conhecer as classes concretas (o polimorfismo é o mecanismo que viabiliza; a banca ficou com abstração).
- Técnica: leia **definição por definição** e identifique de qual padrão ela é.

## Pegadinhas

- Misturar a definição de um padrão com o nome de outro (Builder × Facade; Decorator × Composite).
- Esquecer a categoria: Singleton, Factory, Builder → criação; Adapter, Decorator, Facade, Proxy, Composite → estrutural; Observer, Strategy, Memento → comportamental.
