# Cartões do quiz rápido. A 1ª opção é sempre a correta (o app embaralha).
import json
C={}
def c(q,p,opcoes,porque): C.setdefault(q,[]).append({'p':p,'o':opcoes.split('|'),'porque':porque})
a='fgv-tcepe-2026-auditor-ti-reaplicacao-19'
c(a,'Sem rótulos e quero achar o que foge do padrão. Uso...','Detecção de anomalias|Classificação supervisionada|Regressão','Sem rótulo não há supervisionado; o incomum é anomalia.')
a='fgv-smfcuiaba-2024-auditor-ti-tarde-54'
c(a,'O erro médio quadrático (MSE) vai de...','0 a infinito|0 a 1|-1 a 1','Depende da escala dos dados. Quem tem teto 1 é o R².')
c(a,'Posso comparar o MSE de modelos em conjuntos de dados diferentes?','Não|Sim','Só compare MSE no mesmo conjunto de dados.')
a='fgv-tcego-2024-analista-ti-93'
c(a,'O Keras serve só para alguns tipos de arquitetura?','Não: MLP, CNN, RNN, Transformers...|Sim, só redes densas e CNN','"Restrito a / apenas / somente" costuma ser a afirmação falsa.')
a='fgv-pbh-2023-auditor-interno-ciencia-computacao-61'
c(a,'No pivot do pandas, sem informar values, o que preenche a tabela?','Todas as colunas restantes|Nenhuma, dá erro|Só a primeira coluna','Depois de index e columns, o que sobra vira valor.')
a='fgv-sefmg-2023-auditor-ti-9'
c(a,'Quais são as 3 abstrações do Spark?','RDD, operações paralelas e variáveis compartilhadas|RDD, operações paralelas e operações de comunicação|HDFS, MapReduce e YARN','Variáveis compartilhadas = broadcast e accumulators.')
a='fgv-tcepe-2026-auditor-ti-reaplicacao-76'
c(a,'Mais camadas numa rede neural sempre melhoram o resultado?','Não|Sim','Pode haver overfitting. Desconfie de "sempre".')
a='fgv-stn-2024-auditor-ti-transformacao-digital-63'
c(a,'No K-means final, cada ponto está...','mais perto do centro do próprio grupo|mais perto do ponto inicial|à mesma distância de todos os centros','Se um ponto está mais perto de outro centro, não convergiu.')
c(a,'Entre agrupamentos estáveis, o melhor tem...','a menor soma dos erros quadráticos|a maior soma dos erros quadráticos|grupos do mesmo tamanho','K-means minimiza o SSE.')
a='fgv-sefmg-2023-auditor-ti-13'
c(a,'No YARN, quem monitora CPU e memória de cada máquina?','NodeManager|Scheduler|NameNode','NodeManager monitora e reporta ao ResourceManager.')
c(a,'O Scheduler do YARN faz o quê?','Só aloca recursos|Monitora o status das aplicações|Armazena os blocos','É um escalonador "puro".')
a='fgv-cvm-2024-analista-ciencia-dados-tarde-2'
c(a,'Qual é de aprendizado por reforço?','TD3|SVM|K-means','Família do reforço: Q-learning, DQN, PPO, DDPG, TD3, SAC.')
a='fgv-smfcuiaba-2024-auditor-ti-tarde-53'
c(a,'Precisão = acertos da classe ÷ ...','tudo que foi PREVISTO como a classe|tudo que REALMENTE é da classe|total de exemplos','Precisão olha o previsto.')
c(a,'Revocação (recall) = acertos da classe ÷ ...','tudo que REALMENTE é da classe|tudo que foi PREVISTO como a classe|total de exemplos','Recall olha o real.')
a='fgv-tjdft-2022-analista-dados-53'
c(a,'Resumo que reescreve com palavras novas é...','abstrativo|extrativo','Extrativo só copia trechos do original.')
a='fgv-cvm-2024-analista-ciencia-dados-tarde-16'
c(a,'Vetores de 768 dimensões e distâncias sem sentido. O que fazer?','Reduzir com UMAP e agrupar com HDBSCAN|Visualizar com t-SNE e agrupar com K-means|Agrupar com KNN','Primeiro reduz, depois agrupa. t-SNE é para visualizar.')
a='fgv-tjdft-2022-analista-dados-50'
c(a,'Tirar "o, de, uma, também" do texto é...','filtragem de stop words|sumarização|stemização','Stop words: muito comuns e com pouco significado.')
a='fgv-smfcuiaba-2024-auditor-ti-tarde-67'
c(a,'DSA é...','assimétrico (assinatura digital)|simétrico (cifra de bloco)','DES e AES é que são simétricos.')
c(a,'AES é...','simétrico|assimétrico','Mesma chave para cifrar e decifrar.')
a='fgv-tcesp-2023-agente-fiscalizacao-ti-30'
c(a,'iptables: qual cadeia bloqueia ping que CHEGA?','INPUT|OUTPUT|FORWARD','INPUT = pacotes destinados à própria máquina.')
c(a,'Comando iptables precisa de qual prompt?','# (root)|$ (usuário comum)','Alterar o firewall exige root.')
a='fgv-cvm-2024-analista-ti-infra-tarde-21'
c(a,'No DKIM, onde fica a chave PÚBLICA?','Em registro TXT no DNS|No cabeçalho de cada e-mail|No cliente do destinatário','O receptor busca no DNS; o e-mail leva o DKIM-Signature.')
a='fgv-seplagniteroi-2024-appgg-ti-67'
c(a,'Na ISO 27002, a segurança em RH começa quando?','Antes da contratação|Depois da contratação|No primeiro incidente','Cobre antes, durante e após o vínculo.')
a='fgv-tjdft-2022-analista-suporte-ti-35'
c(a,'Esconder que a mensagem existe, dentro de uma foto, é...','esteganografia|cifra polialfabética|hash','Cifra esconde o conteúdo; esteganografia esconde a existência.')
a='fgv-smfcuiaba-2024-auditor-ti-tarde-41'
c(a,'Assinatura digital garante confidencialidade?','Não|Sim','Garante autenticidade e integridade.')
c(a,'Certificado autoassinado tem a mesma segurança de um de autoridade certificadora?','Não|Sim','Nenhum terceiro confiável validou a identidade.')
a='fgv-tcego-2024-analista-ti-79'
c(a,'IPSec: qual protocolo cifra (confidencialidade)?','ESP|AH','AH só autentica e garante integridade.')
c(a,'IPSec: qual modo protege o pacote IP inteiro?','Túnel|Transporte','Transporte protege só o payload.')
a='fgv-sjc-2024-analista-ti-69'
c(a,'O monitoramento de riscos acontece...','de forma contínua|só depois que o evento ocorre','Identificar, avaliar, priorizar, tratar e monitorar sempre.')
a='fgv-pbh-2023-auditor-interno-ciencia-computacao-45'
c(a,'Em Java, o que torna uma classe abstrata?','A palavra abstract|Ter atributo private|Ser herdada','Sem abstract, a classe pode ser instanciada.')
c(a,'Atributo private acessado por getter é exemplo de...','encapsulamento|herança|polimorfismo','Herança é o extends.')
a='fgv-mpsc-2022-analista-ti-46'
c(a,'A tag <p> é...','de bloco|inline','Bloco começa em nova linha: div, p, h1. Inline: span, a.')
a='fgv-sefazam-2022-analista-ti-tarde-13'
c(a,'jQuery: como deixar o texto da div vermelho?',"$('div').css('color','red')|$('div').css('foreground-color','red')|$('div').attr('color','red')",'A propriedade CSS é color; foreground-color não existe.')
a='fgv-mpu-2025-analista-desenvolvimento-sistemas-70'
c(a,'Na integração contínua, o que dá estabilidade a cada commit?','Testes de integração automatizados|Testes manuais de usabilidade|Dispensar a manutenção dos testes','Teste automatizado roda a cada mudança.')
a='fgv-tjdft-2022-analista-sistemas-30'
c(a,'Para que serve o placeholder de um campo?','Dar dica do formato esperado|Substituir o rótulo|Impor máscara de entrada','É só exemplo dentro do campo.')
a='fgv-tcepi-2025-auditor-ti-dados-66'
c(a,'CRISP-DM: juntar tabelas numa base única é...','preparação dos dados|modelagem|entendimento dos dados','Modelagem aplica algoritmos a dados já prontos.')
a='fgv-tcepe-2026-auditor-ti-reaplicacao-18'
c(a,'Ao padronizar um CNPJ recebido, o valor original deve ser...','preservado|sobrescrito','Preserve, padronize, valide e só cruze os válidos.')
a='fgv-tcesp-2023-agente-fiscalizacao-ti-73'
c(a,'Transformar temperatura em faixas (35-37, 38-40) é...','discretização|normalização|imputação','Normalização muda a escala e continua contínua.')
a='fgv-sjc-2024-analista-ti-62'
c(a,'Qual NÃO é tipo de dado ausente?','MICE|MCAR|MAR','MICE é técnica de imputação. Tipos: MCAR, MAR, MNAR.')
a='fgv-tcepi-2025-auditor-ti-dados-90'
c(a,'Aplicar log nos dados remove os outliers?','Não, só comprime a escala|Sim, de forma definitiva','Log reduz assimetria.')
c(a,'A distância de Mahalanobis usa...','média e covariância|só a mediana|só a moda','Por isso serve para outlier multivariado.')
a='fgv-tcepi-2025-auditor-ti-dados-93'
c(a,'Experiência de app nativo no navegador é objetivo de...','PWA|SPA','SPA = uma página só que se atualiza.')
c(a,'TypeScript acrescenta ao JavaScript...','tipagem estática|execução no servidor|um novo navegador','Acha erros antes de executar.')
a='fgv-tjdft-2022-analista-dados-35'
c(a,'json.loads: true e null viram...','True e None|"true" e "null"|true e null','Objeto vira dict, array vira list.')
a='fgv-cvm-2024-analista-ti-sistemas-tarde-38'
c(a,'Σ(peso × valor) ÷ Σ(pesos) é...','média ponderada|média aritmética simples|mediana','Cada valor conta conforme o peso.')
a='fgv-cvm-2024-analista-ti-sistemas-tarde-25'
c(a,'Um microsserviço cai e os outros seguem funcionando. Isso é...','resiliência|portabilidade|escalabilidade','Resiliência = isolamento de falhas.')
a='fgv-alema-2023-analista-sistemas-46'
c(a,'VPN com autenticação e cifra na camada de REDE usa...','IPSec|TLS|SSH','TLS atua acima do transporte.')
a='fgv-cvm-2024-analista-ti-infra-tarde-46'
c(a,"Snort, 'flags: SF,12': o que exige?",'SYN e FIN ligados, ignorando os bits 1 e 2|SYN ou FIN desligados|Portas 1 e 2','O que vem depois da vírgula é ignorado.')
a='fgv-mpu-2025-analista-suporte-infraestrutura-56'
c(a,'Esteganografia que se ajusta às características da mídia é...','adaptativa|por streaming|linear','"Adaptando o processo de incorporação" é a pista.')
a='fgv-mpu-2025-analista-suporte-infraestrutura-57'
c(a,'ISO 27002:2022: qual é fonte de requisitos de segurança?','Avaliação de riscos|Sistema de continuidade de negócios|Orçamento de TI','As 3: riscos, requisitos legais/contratuais e princípios de negócio.')

import glob
ids=set()
for f in glob.glob('public/data/bacen-ti/materias/*/questoes.json'):
    ids|={q['id'] for q in json.load(open(f))['questoes']}
manual=set(C)
for f in sorted(glob.glob('fontes/quiz/*.json')):
    for q,cs in json.load(open(f)).items():
        assert q in ids,(f,q)
        if q in manual: continue
        for x in cs:
            o=x['o']; assert 2<=len(o)<=4 and len(set(o))==len(o) and x['p'] and x['porque'],(f,q)
            C.setdefault(q,[]).append({'p':x['p'],'o':o,'porque':x['porque']})
d=[{'id':f'{q}#{i}','q':q,**x} for q,l in C.items() for i,x in enumerate(l)]
json.dump(d,open('public/data/bacen-ti/quiz.json','w'),ensure_ascii=False,indent=1)
print(len(C),'questões',len(d),'cartões')
