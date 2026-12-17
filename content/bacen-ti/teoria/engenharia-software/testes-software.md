---
status: revisado
fontes:
  - Martin Fowler — Practical Test Pyramid | https://martinfowler.com/articles/practical-test-pyramid.html
  - Martin Fowler — Test Driven Development | https://martinfowler.com/bliki/TestDrivenDevelopment.html
  - Cucumber — Behaviour-Driven Development | https://cucumber.io/docs/bdd/
  - Cucumber — Gherkin | https://cucumber.io/docs/gherkin/
  - Dan North — Introducing BDD | https://dannorth.net/blog/introducing-bdd/
---
## Resumo

Tipos de teste (unitário, integração, sistema, aceitação), a pirâmide de testes e as abordagens TDD (testes antes do código) e BDD (comportamento em linguagem natural).

## Tipos e pirâmide

- **Unitário**: menor unidade (função/classe), isolada com *mocks/stubs*; rápido e numerosos.
- **Integração**: módulos/camadas juntos (ex.: serviço + banco).
- **Sistema / ponta a ponta (E2E)**: fluxo completo; lentos e caros, poucos. (A nomenclatura varia: a pirâmide original de Cohn usa *unit*, *service* e *UI*; Fowler avisa que "integração/componente/serviço" não têm consenso — atenção ao enunciado.)
- **Aceitação**: valida requisitos com o cliente.
- **Pirâmide**: base larga de unitários, meio de integração, topo estreito de E2E.
- Também: regressão, fumaça (*smoke*), carga/estresse, segurança, usabilidade.

## TDD

Ciclo **Red → Green → Refactor**: (1) escreve um teste que falha **antes** do código; (2) escreve o mínimo para passar; (3) refatora. O teste **vem antes** do código de produção.

## BDD

- Prática que se originou do TDD (Dan North) e foca em **comportamento**, estruturada em três atividades segundo o Cucumber: *Discovery*, *Formulation* e *Automation*, com linguagem comum entre negócio, QA e dev.
- Cenários em **Given / When / Then** (dado / quando / então), escritos em linguagem natural (Gherkin: Cucumber, SpecFlow, Behave).
- Os nomes dos testes/cenários são **frases com significado de negócio** (alinhadas às histórias de usuário), não identificadores técnicos — Dan North tem uma seção literalmente intitulada *"Test method names should be sentences"*.

## O que a banca cobra

- **BDD**: nomes de testes como frases legíveis, derivadas das histórias de usuário (item certo).
- **TDD**: o teste é escrito **antes** do código; TDD **não é "um tipo de teste"**, é uma prática de desenvolvimento guiada por testes automatizados (geralmente unitários) (item errado por dizer que o teste vem "logo após o código").
- **FGV TCE-SC 2026, q. 97**: ciclo Red-Green-Refactor = teste que falha → código mínimo para passar → melhorar o código (B).
- **FGV SEF-MG 2023, q. 24**: equipe que define e escreve testes "a partir das regras de negócio" **antes** de implementar → gabarito **TDD** (B). Cuidado: a menção a regras de negócio puxa para BDD, mas a banca ficou com TDD (teste antes do código).
- Diferenciar TDD de BDD e identificar cada tipo de teste na pirâmide.

## Pegadinhas

- Dizer que TDD escreve o teste depois do código.
- Chamar TDD de "tipo de teste" (é método de desenvolvimento que usa testes unitários).
- Confundir teste de integração com teste de sistema.
