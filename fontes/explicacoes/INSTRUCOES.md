# Explicação curta por questão
Para cada questão do arquivo de entrada, escreva o PONTO específico que a questão testa, para quem errou entender e não errar de novo. Nada de teoria geral.
Saída: JSON `{ "<id>": {"regra": "...", "certa": "...", "alternativas": {"A": "...", ...}} }` em `fontes/explicacoes/<nome-do-chunk>.json` (mesmo nome do arquivo de entrada).
- regra: UMA frase, o macete/critério ("X = Y; cuidado com Z"). Máx. 25 palavras.
- certa: 1–3 frases, por que o gabarito está certo, citando a pista do enunciado. Máx. 55 palavras.
- alternativas: SÓ as erradas (não a do gabarito); 1 frase cada, dizendo exatamente o que há de errado (a troca, o termo falso). Máx. 25 palavras cada.
- Linguagem simples, direta, em português. Sem enrolação, sem "vale lembrar".
- Questões de "assinale a FALSA/INCORRETA": regra deve avisar isso.
- Use o gabarito oficial. Se achar o gabarito realmente indefensável, mantenha-o, escreva a explicação do que a banca considerou e acrescente `"confianca": "media"`. Não invente fatos; se não tiver certeza, `confianca: "media"`.
- Questões com imagem/tabela que não aparecem no texto: pule (não inclua o id).
- Se `comentario` existir, use-o como base.
- Escreva SOMENTE o arquivo de saída. Valide com python3 que o JSON é válido e que cada id existe na entrada.
