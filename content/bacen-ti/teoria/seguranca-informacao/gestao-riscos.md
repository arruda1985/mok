---
status: revisado
fontes:
  - ISO/IEC 27005:2022 (página ISO) | https://www.iso.org/standard/80585.html
  - ISO 31000:2018 (página ISO) | https://www.iso.org/standard/65694.html
  - IN GSI/PR nº 3/2021 (consolidada) | https://www.gov.br/gsi/pt-br/ssic/legislacao/copy_of_IN03_consolidada.pdf
  - NIST SP 800-30 Rev. 1 (Guide for Conducting Risk Assessments) | https://csrc.nist.gov/pubs/sp/800/30/r1/final
---
## Resumo

Gestão de riscos de SI = processo contínuo para **manter os riscos em níveis aceitáveis**: definir contexto → **processo de avaliação de riscos** (identificação, análise, avaliação) → **tratamento** → **aceitação** → com **comunicação/consulta** e **monitoramento/análise crítica** contínuos. Referências: ISO/IEC 27005 (baseada na ISO 31000), NIST SP 800-30, e na APF a IN GSI 3/2021 (que substituiu, na prática, a antiga NC 04/IN01/DSIC/GSIPR).

## Conceitos

- **Risco** = combinação de probabilidade (likelihood) e consequência (impacto); nasce de ameaça explorando vulnerabilidade de um ativo.
- **ISO/IEC 27005:2011** (versão cobrada pela FGV): definição do contexto; **processo de avaliação de riscos** = identificação (ativos, ameaças, controles existentes, vulnerabilidades, consequências) + estimativa/análise + avaliação (comparar com critérios); tratamento (opções: **modificação/redução, retenção, evitação, compartilhamento/transferência**); **aceitação** (entrada: plano de tratamento e avaliação do risco residual sujeito à decisão dos gestores; saída: lista de riscos aceitos com justificativa); comunicação e consulta; monitoramento e análise crítica.
- **ISO/IEC 27005:2022** (atual): realinhada à ISO 31000:2018 e à 27001:2022; introduz abordagens baseadas em **eventos** e em **ativos**; terminologia "probabilidade (likelihood)". (Edição ABNT NBR correspondente — a confirmar.)
- **Risco residual**: o que sobra após o tratamento. **Apetite/tolerância a risco**: quanto a organização aceita.
- **Análise qualitativa** (escalas alto/médio/baixo, matriz) × **quantitativa** (valores: SLE = valor do ativo × fator de exposição; **ALE = SLE × ARO**).
- **NC 04/IN01/DSIC/GSIPR** (rev. 01, 15/02/2013) — etapas (reconstruídas a partir das alternativas da STN 2024 q.2; texto integral da NC não consultado — a confirmar): definições preliminares; análise/avaliação dos riscos; plano de tratamento (reduzir, evitar, transferir ou reter, observando custo/benefício); **aceitação do risco** (verificar resultados considerando o plano de tratamento e submeter a nova avaliação se necessário); implementação do plano; monitoramento e análise crítica; melhoria do processo. Convém que a GRSIC esteja **alinhada ao planejamento estratégico** e ao processo maior de gestão de riscos corporativos, se existir. Situação: a IN GSI 3/2021 revogou a Portaria nº 2, de 15/02/2013 (mesma data da NC 04 rev.01) — revogação expressa da NC 04 **a confirmar**.
- **IN GSI 3/2021** (vigente): gestão de riscos de SI é processo obrigatório; objetivo "direcionar e controlar o risco de SI, a fim de adequá-lo aos níveis aceitáveis"; deve estar alinhado ao modelo de gestão de riscos institucional, considerando processos internos, requisitos legais, POSIN, política de gestão de riscos institucional e estrutura do órgão. Documentos: **plano de gestão de riscos**, **relatório de identificação, análise e avaliação** (atualização **anual** e sempre que mudarem fatores de risco) e **relatório de tratamento**. Gestor de SI aprova; agente responsável (servidor efetivo) elabora.

## O que a banca cobra

- **STN 2024 q.2** — NC 04, etapa **Aceitação do Risco** = "verificar os resultados do processo executado, considerando o plano de tratamento, submetendo-os a nova avaliação se necessário" (**E**). Distratores: A = análise/avaliação; B = plano de tratamento; C = implementação; D = monitoramento e análise crítica.
- **STN 2024 q.3** — NC 04: convém que a GRSIC "esteja alinhada ao planejamento estratégico da organização e com o processo maior de gestão de riscos corporativos, se existir" (**B**).
- **SEF-MG 2023 q.39** (**anulada**) — pedia a **entrada** da atividade de aceitação do risco na ISO 27005:2011. A alternativa que reproduz a norma é "plano de tratamento do risco e processo de avaliação do risco residual sujeito à decisão dos gestores" (E). Use a questão para estudar o conteúdo, mas ela não tem gabarito.

## Pegadinhas

- Aceitação vem **depois** do tratamento; é decisão dos gestores sobre o risco residual.
- "Transferir" (seguro, terceirização) não transfere a responsabilidade final pela informação.
- Evitar = eliminar a atividade que gera o risco; reter = aceitar conscientemente.
- FGV ainda cobra as NCs do DSIC mesmo após a reestruturação normativa do GSI (IN 1/2020, IN 3/2021).
