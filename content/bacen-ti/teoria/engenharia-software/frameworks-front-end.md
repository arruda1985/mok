---
status: rascunho
fontes:
  - React – Writing Markup with JSX | https://react.dev/learn/writing-markup-with-jsx
  - React – State: A Component's Memory | https://react.dev/learn/state-a-components-memory
  - React Blog – Introducing the New JSX Transform (2020) | https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html
  - Bootstrap 5.3 – Get started | https://getbootstrap.com/docs/5.3/getting-started/introduction/
  - Bootstrap 5.3 – Grid system | https://getbootstrap.com/docs/5.3/layout/grid/
  - Bootstrap 5.3 – Bootstrap and Vite | https://getbootstrap.com/docs/5.3/getting-started/vite/
---
## Resumo

**React** é uma biblioteca JavaScript para construir interfaces a partir de **componentes** (funções que retornam JSX), com **estado** local e renderização declarativa. **Bootstrap** é um framework **CSS** (com componentes JS opcionais) para layouts responsivos, *mobile-first*, baseado em um **grid de 12 colunas** e classes utilitárias. Usá-los juntos exige **importar o CSS do Bootstrap** no projeto; as classes são aplicadas em JSX via `className`.

## Conceitos

- **JSX**: sintaxe parecida com HTML dentro do JavaScript. Regras:
  1. Retornar **um único elemento raiz** (uma `<div>` ou um **Fragment** `<>...</>`).
  2. **Fechar todas as tags** (`<img ... />`, `<br />`).
  3. Atributos em **camelCase**: `className` (pois `class` é palavra reservada do JS), `strokeWidth`, `onClick`. Exceção: `aria-*` e `data-*` mantêm hífen.
  - Expressões JS entre `{}`; estilo inline como objeto: `style={{ color: 'red' }}`.
- **Nova JSX transform (React 17+)**: não é mais preciso `import React from 'react'` apenas para usar JSX. Ainda é preciso importar o que se usa (`useState` etc.). A importação antiga continua funcionando.
- **Componentes e props**: componente = função que começa com maiúscula; *props* são entradas somente leitura passadas pelo pai; fluxo de dados **unidirecional** (pai → filho).
- **Estado (`useState`)**: `const [valor, setValor] = useState(inicial)`. Chamar o *setter* atualiza o valor e **agenda um re-render**. Variáveis locais comuns não persistem entre renders nem disparam re-render. O estado é **local e privado** a cada instância; para compartilhar, "eleva-se" o estado ao ancestral comum.
- **Regras dos Hooks**: funções que começam com `use`; chamar **só no topo** do componente (ou de outro Hook), nunca dentro de condições, laços ou funções aninhadas: o React associa estados pela **ordem** das chamadas. Outros Hooks: `useEffect` (efeitos colaterais), `useContext`, `useRef`, `useMemo`.
- **Virtual DOM / reconciliação**: o React calcula as diferenças e atualiza só o necessário no DOM real. Listas exigem `key` estável.
- **Bootstrap**:
  - Inclusão: CSS (`bootstrap.min.css`) no `<head>` e JS (`bootstrap.bundle.min.js`, que **já inclui o Popper**) antes de `</body>`. Em projeto com bundler (guia oficial com Vite): `npm i bootstrap @popperjs/core`, importar o SCSS (`@import "bootstrap/scss/bootstrap"`) ou o CSS já compilado (`import 'bootstrap/dist/css/bootstrap.min.css'`, forma usual em React; caminho a confirmar na documentação) e, se precisar de componentes JS, `import * as bootstrap from 'bootstrap'`.
  - Bootstrap 5 **não depende de jQuery** (JS puro).
  - **Grid**: `container` → `row` → `col-*`; **12 colunas**; *mobile-first* (breakpoints por `min-width`): xs (<576px, `.col-`), **sm** ≥576, **md** ≥768, **lg** ≥992, **xl** ≥1200, **xxl** ≥1400. `.col-md-6` vale de md para cima.
  - Utilitários: espaçamento `m-*`/`p-*` (`mt-5` = margem superior), texto (`text-center`), cores, display/flex. Componentes: `btn btn-primary`, `navbar`, `card`, `modal`, `alert`.
  - **React-Bootstrap**: reimplementa os componentes como componentes React (sem o JS do Bootstrap/jQuery), mas ainda requer o CSS.
- **Outros frameworks**: Angular (framework completo, TypeScript, injeção de dependência), Vue (progressivo), Next.js (React com SSR/SSG).

## O que a banca cobra

- **FGV – TCE-GO 2024 (Analista TI), q. 71**: componente React usa classes do Bootstrap (`container`, `text-center mt-5`, `btn btn-primary`), mas o código não importa o Bootstrap → correto: **é necessário acrescentar a importação do CSS do Bootstrap** (**B**). Erradas: React e Bootstrap são compatíveis; as classes funcionam via `className`; `<div>` é HTML5 válido; a explicação da A ("a exportação incorpora o React") é falsa, ainda que, com a nova JSX transform, o `import React` não seja estritamente necessário.
- Espere: regras de JSX (`className`, raiz única), Hooks e estado, props × state, grid e breakpoints do Bootstrap.

## Pegadinhas

- Em JSX é `className`, não `class`; `htmlFor`, não `for`.
- Classes do Bootstrap **sem o CSS importado** não têm efeito (não dão erro).
- Hooks dentro de `if`/laço quebram a ordem e violam as regras.
- Alterar o estado diretamente (`estado.x = 1`) não provoca re-render: use o *setter*.
- O grid é de **12** colunas, e as classes valem do breakpoint indicado **para cima**.
- `bootstrap.bundle.js` inclui o Popper; `bootstrap.js` sozinho não.
