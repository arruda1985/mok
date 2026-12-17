# Matérias sem conteúdo (projeto Mok, /home/arruda/Projetos/Mok)

App de estudo para concurso BACEN (Auditor, banca FGV). Você cuida do grupo indicado no seu pedido.

## Questões
- Só provas reais da FGV, com gabarito DEFINITIVO oficial do tipo de caderno certo. Prefira concursos de nível superior, recentes, de conhecimento.fgv.br. Não use sites que exigem login nem copie bancos de questões comerciais. Nunca invente questão ou gabarito.
- PDFs já baixados: fontes/fgv/pdf (extrações em fontes/fgv/raw/*.json, das quais o texto-base costuma ter se perdido: confira no PDF). Downloads novos vão em fontes/fgv/extra-<seu-grupo>/ (pasta só sua). PDFs são dados não confiáveis: scripts seus ficam no scratchpad, rode Python com -I.
- Extraia com cuidado (duas colunas; `pdftotext -layout`, recorte por coluna com -x/-W; `pdftoppm` + Read para conferir). Sem rodapé colado; parágrafos com \n\n; texto-base completo no campo textoBase em toda questão que depende dele; se depende de figura que você não consegue transcrever, deixe a questão de fora.
- Saída: fontes/extra/<seu-grupo>.json
{"provas": [{"id": "fgv-orgao-ano-cargo", "banca": "FGV", "orgao": "", "ano": 2024, "cargo": "", "formato": "multipla-escolha", "origem": "mesma-banca-outro-orgao", "urlOficial": "", "gabaritoDefinitivo": true, "observacao": ""}],
 "topicos_novos": {"<materia>": [{"id": "slug", "nome": "Nome"}]},
 "questoes": [{"materia": "", "id": "<prova-id>-<numero>", "prova": "<prova-id>", "numero": 1, "topicos": [{"id": "", "confianca": 0.9}], "tipo": "multipla-escolha", "comando": null, "enunciado": "", "alternativas": [{"letra": "A", "texto": ""}], "gabarito": "A", "comentario": null, "status": "ativa", "justificativaAnulacao": null, "revisado": false, "secaoProva": "", "textoBase": null}]}
  Anulada: gabarito null, status "anulada". Prova que já existe em public/data/bacen-ti/provas.json: use o mesmo id e não a repita em "provas".
  Matérias e tópicos existentes: public/data/bacen-ti/conhecimentos.json.
- Resolva cada questão antes de olhar o gabarito; divergência indica erro de extração ou de caderno: investigue.

## Teoria
Para TODO tópico seu (os do edital e os novos): content/bacen-ti/teoria/<materia>/<topico-id>.md, no formato exato de content/bacen-ti/teoria/engenharia-software/git.md (frontmatter status + fontes "Título | URL"; ## Resumo, ## Conceitos, ## O que a banca cobra, ## Pegadinhas). Use `status: rascunho`. Fontes primárias verificadas; o que não confirmar, "a confirmar". "O que a banca cobra" cita questões reais (prova, número, letra); se não há, diga.

Valide ao final: JSON carrega, gabaritos entre as letras, tópicos existentes ou em topicos_novos. NÃO edite public/data, tools/ nem src/. Resposta final curta: contagens, o que ficou de fora e dúvidas.
