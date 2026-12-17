# Cartões de quiz (pergunta direta, resposta curta) para estudar no celular
Para cada item de entrada (já traz `regra`, `certa`, `erradas`), crie 1 a 2 cartões que ensinem o PONTO, sem depender do enunciado original.
Saída: `fontes/quiz/<nome-do-chunk>.json` = `{ "<id da questão>": [ {"p": "pergunta", "o": ["correta", "errada1", "errada2"], "porque": "1 frase"} ] }`
- A PRIMEIRA opção de `o` é sempre a correta (o app embaralha). 2 a 4 opções, curtas (até ~8 palavras cada). Erradas plausíveis, tiradas das pegadinhas de `erradas`.
- `p`: pergunta direta, autossuficiente (nunca "qual alternativa", "o texto", "a questão", "como no enunciado"). Afirmativa verdadeira, nunca "assinale a falsa".
- `porque`: até 20 palavras; o macete.
- Se a explicação é específica demais de um código/tabela/cálculo e não vira fato geral, pule o id. Se `discutivel` for true, pule.
- Não invente fatos além da explicação; confira com seu conhecimento e pule se duvidar.
- Escreva SOMENTE o arquivo de saída; valide com python3 (JSON ok, ids da entrada, correta na 1ª posição, sem opções repetidas).
