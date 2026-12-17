# Mais provas FGV (rodada 2) — complemento de fontes/extra/INSTRUCOES.md

Leia primeiro fontes/extra/INSTRUCOES.md (formato, regras de extração, teoria). Esta rodada busca MAIS provas FGV para aumentar as questões de TODAS as matérias do concurso (BACEN Auditor TI): as de TI (public/data/bacen-ti/conhecimentos.json) e as básicas (português, lógica/estatística, direito administrativo, micro/macroeconomia).

## Cada agente tem um conjunto de provas (para não duplicar)
Procure só nos concursos do SEU conjunto. Em cada prova importe TUDO que couber nas matérias do app (TI e básicas), não só uma área. Concursos no site conhecimento.fgv.br/concursos (provas e gabaritos oficiais). Cargos de nível superior, de preferência 2019 em diante; priorize os de TI/informática/sistemas e os de auditor/analista de controle.

## Antes de importar cada prova
1. Veja o que já existe: public/data/bacen-ti/provas.json, fontes/extra/*.json e fontes/fgv/pdf. Se a prova já tem id lá, reuse o id e importe só os números que ainda não estão (outras seções/matérias); não repita questão.
2. Não importe a mesma questão duas vezes: reaplicações e provas de cargos diferentes costumam repetir questões; compare o enunciado com as já existentes.
3. Gabarito DEFINITIVO do tipo de caderno certo (a ordem das questões muda entre tipos). Conferir pelo conteúdo: resolva antes de olhar o gabarito; divergência = investigar. Questão anulada: gabarito null, status "anulada".
4. Ids: "<id-da-prova>-<numero>"; se a prova tiver turnos/cadernos com numeração própria, ids de prova distintos (ex.: -manha / -tarde).

## Saída
fontes/extra/<seu-grupo>.json (formato do INSTRUCOES.md). Tópicos novos só se o conteúdo não couber nos existentes; para cada tópico novo (ou existente ainda sem teoria) escreva a teoria em content/bacen-ti/teoria/<materia>/<topico>.md (status: rascunho). Para tópicos que já têm teoria, NÃO reescreva; se descobrir erro no que existe, aponte no relatório.
Meta: o máximo de questões válidas e bem extraídas (qualidade acima de quantidade); sem figura que você não consiga transcrever.
Resposta final curta: provas importadas (id, nº de questões por matéria), o que ficou de fora e por quê, dúvidas.
