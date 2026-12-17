---
status: rascunho
fontes:
  - OMG – UML 2.5.1 (formal/17-12-05) | https://www.omg.org/spec/UML/2.5.1/
  - OMG – About the UML Specification | https://www.omg.org/spec/UML/About-UML/
---
## Resumo

A **UML** (*Unified Modeling Language*) é a linguagem gráfica padronizada pelo OMG para especificar, visualizar e documentar sistemas, sobretudo orientados a objetos. A versão vigente é a **UML 2.5.1** (formal/17-12-05, dez/2017). Os **14 diagramas** dividem-se em **estruturais** (o que o sistema é: visão estática) e **comportamentais** (o que faz: visão dinâmica), e estes incluem os **de interação**. A UML é notação, não processo nem metodologia.

## Conceitos

- **Diagramas estruturais (7)**: **classes**, **objetos**, **componentes**, **implantação** (*deployment*), **pacotes**, **estrutura composta** e **perfil** (*profile*).
- **Diagramas comportamentais (7)**: **casos de uso**, **atividades**, **máquina de estados**, e os **de interação**: **sequência**, **comunicação** (antigo "colaboração" na UML 1.x), **visão geral de interação** e **temporização** (*timing*).
- **Classes**: classes com atributos e operações, visibilidade (`+` público, `-` privado, `#` protegido, `~` pacote) e relacionamentos:
  - **Associação** (com multiplicidade `1`, `0..1`, `*`, `1..*`; navegabilidade; papéis).
  - **Agregação** (losango vazio: todo-parte fraca, a parte existe sem o todo) × **composição** (losango cheio: a parte não existe sem o todo, e o todo controla o ciclo de vida dela).
  - **Generalização** (seta de triângulo vazio: herança), **realização** (tracejada com triângulo: classe implementa interface), **dependência** (tracejada com seta aberta).
  - Classe abstrata em itálico ou `{abstract}`; membro estático sublinhado.
- **Objetos**: instantâneo (*snapshot*) de **instâncias** e seus vínculos (*links*) num momento; é estrutural/estático (nome no formato `objeto:Classe`, sublinhado).
- **Casos de uso**: **atores** (fora da fronteira), casos de uso (elipses), **fronteira do sistema**; relacionamentos **`<<include>>`** (obrigatório: o base sempre incorpora o incluído), **`<<extend>>`** (opcional/condicional, em pontos de extensão; a seta vai do extensor para o base) e generalização entre atores ou entre casos de uso. Mostra **o que** o sistema faz do ponto de vista dos atores, não **como**.
- **Sequência**: troca de mensagens ordenada no **tempo** (eixo vertical), com linhas de vida, ativações, mensagens síncronas/assíncronas/retorno e **fragmentos combinados** (`alt`, `opt`, `loop`, `par`, `ref`).
- **Comunicação**: mesmas interações, com ênfase nos **vínculos** entre objetos; a ordem vem da numeração das mensagens.
- **Atividades**: fluxo de trabalho/processo (nós de ação, decisão/junção, **fork/join** para paralelismo, raias/partições).
- **Máquina de estados**: estados de **um** objeto e as transições disparadas por eventos (`evento [guarda] / ação`).
- **Componentes** (módulos e interfaces fornecidas/requeridas) e **implantação** (nós físicos/ambientes de execução e artefatos implantados).

## O que a banca cobra

- **FGV – TCE-SC 2026 (Auditor TI), q. 93**: validar interações entre atores e sistema e identificar os limites da aplicação → **Diagrama de Casos de Uso** (**C**).
- **FGV – TCE-GO 2024 (Analista TI), q. 67**: diferenças entre diagrama de classes e de objetos na UML 2.5 → questão **anulada** (sem gabarito; justificativa oficial não registrada na base). Provável motivo (a confirmar): nenhuma alternativa estava correta. A melhor candidata (E) chama o diagrama de objetos de foco em "interações dinâmicas", mas ele é **estático** (instantâneo de instâncias), e a C diz que ele é "dinâmico".
- Espere: escolher o diagrama adequado a um cenário; classificar diagramas em estruturais × comportamentais; `include` × `extend`; agregação × composição; multiplicidades.

## Pegadinhas

- Diagrama de **objetos** é **estrutural** (estático), embora mostre instâncias. Quem mostra comportamento e interação é sequência, comunicação, atividades, estados.
- Diagramas de **interação** são um subgrupo dos **comportamentais**.
- `<<include>>`: obrigatório, a seta parte do caso base. `<<extend>>`: opcional, a seta parte do caso que estende.
- Composição (losango **cheio**) ≠ agregação (losango **vazio**).
- "Implementação" não é nome de diagrama UML 2: o correto é diagrama de **implantação** (*deployment*) ou de **componentes**.
- Diagrama de colaboração da UML 1.x passou a se chamar **comunicação** na UML 2.
- A lista exata dos 14 diagramas e da taxonomia segue o Anexo A da especificação (o site do OMG bloqueia acesso automatizado; conferência no PDF a confirmar).
