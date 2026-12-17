---
status: revisado
fontes:
  - Lei 14.133/2021 (arts. 5º e 7º) | https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm
  - Decreto 9.507/2018 (execução indireta) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9507.htm
  - IN SGD/ME 94/2022 (texto reproduzido) | https://ronnycharles.com.br/?p=9124
---
## Resumo

A **segregação de funções** separa atividades conflitantes (solicitar/autorizar, executar/aprovar, desenvolver/operar, desenvolver/auditar) para **reduzir conflitos de interesse, erros e fraudes**. É princípio explícito da Lei 14.133/2021.

A **terceirização (execução indireta)** de TI exige **análise prévia de necessidade e impacto**, e há limites legais: o Decreto 9.507/2018 e a IN SGD/ME 94/2022.

## Conceitos

- **Lei 14.133/2021**:
  - **art. 5º** lista a "segregação de funções" entre os princípios;
  - **art. 7º, §1º**: veda designar o mesmo agente para funções simultâneas mais suscetíveis a riscos, "de modo a reduzir a possibilidade de ocultação de erros e de ocorrência de fraudes".
- **Segregação em TI**: desenvolvimento × produção (operação); requisitante × aprovador de mudança; desenvolvedor × revisor/auditor; quem concede acesso × quem usa. Em times pequenos, controles compensatórios (logs, revisão independente).
- **Decreto 9.507/2018, art. 3º**: não podem ser objeto de execução indireta na administração direta, autárquica e fundacional os serviços que:
  - envolvam tomada de decisão ou posicionamento institucional (planejamento, coordenação, supervisão e controle);
  - sejam **estratégicos**, cuja terceirização comprometa o controle de processos, conhecimentos e tecnologias;
  - estejam ligados a poder de polícia, regulação, outorga e sanção;
  - sejam inerentes a cargos do órgão.
  - Serviços auxiliares, instrumentais ou acessórios podem ser terceirizados, sem transferir a responsabilidade.
- **Decreto 9.507/2018, art. 7º** veda nos editais:
  - indexação por índices gerais (quando há dedicação de mão de obra);
  - objeto como mero fornecimento de mão de obra;
  - reembolso de salários;
  - pessoalidade e subordinação direta.
- **IN SGD/ME 94/2022**:
  - **art. 3º** veda contratar mais de uma solução de TIC num único contrato e os serviços do art. 3º do Decreto 9.507 (ex.: gestão de processos e de segurança da informação). Admite apoio técnico ao planejamento sob supervisão exclusiva de servidores.
  - **art. 4º**: quem presta a solução não pode ser quem a avalia, mede ou apoia sua fiscalização.
  - **art. 5º** veda subordinação, pessoas nominadas e reembolso de salários (ver `contratacao-tic`).
- **Antes de terceirizar**:
  - análise de necessidades, custos (TCO), riscos e impacto em processos e pessoas;
  - definição de SLAs;
  - plano de transição e saída (lock-in, transferência de conhecimento).

## O que a banca cobra

- **TCE-GO 2024 q.65**: o objetivo principal da segregação de funções é **minimizar conflitos de interesse e prevenir fraudes** → **B**.
- **TCE-GO 2024 q.62**: a etapa crítica antes de terceirizar é **conduzir uma análise detalhada das necessidades da empresa e do impacto da terceirização no ambiente de TI e nos funcionários** → **C**.
- **TCE-GO 2024 q.64**: equipes distintas para incidente e problema; não concentrar desenvolvimento+operação nem mudança+liberação → **B** (ver `frameworks-governanca`).

## Pegadinhas

- Segregação **não** visa eficiência, rapidez nem redução de custo/pessoal: as distratoras de q.65 usam exatamente isso.
- Cortar pessoal antes de contratar ou "focar em tendências de mercado" não é etapa prévia válida.
- A terceirização transfere a execução, **não a responsabilidade**. A gestão e a fiscalização ficam com a Administração.
- A empresa que executa não pode ser a mesma que mede ou fiscaliza (IN 94, art. 4º).
