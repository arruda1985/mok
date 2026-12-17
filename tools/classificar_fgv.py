"""Classificação (matéria, tópico) das questões FGV por palavras-chave. Primeira regra que casar vence.
A saída DEVE ser revisada à mão — use OVERRIDE por prova/número para corrigir."""
import re
R = [  # (regex sobre enunciado+alternativas em minúsculas, matéria, tópico)
 (r"cobit", "gestao-ti", "cobit"), (r"pmbok|tailoring|inteligência emocional", "gestao-ti", "pmbok"),
 (r"38500", "gestao-ti", "iso-38500"), (r"itil", "gestao-ti", "itil4"),
 (r"burndown|scrum|backlog|user stor|kanban|ágil|ageis|ágeis", "gestao-ti", "scrum"),
 (r"peti\b|planejamento estratégico de tecnologia", "gestao-ti", "peti"),
 (r"segregação de funç|terceiriza", "gestao-ti", "segregacao-terceirizacao"),
 (r"dados abertos|governança de dados", "gestao-ti", "governanca-dados"),
 (r"babok|baccm|elicitação", "analise-negocios", "babok"),
 (r"bpm|rpa\b|as-is|to-be|processos de negócio|low-code|no-code", "analise-negocios", "bpm-automacao"),
 (r"requisito", "analise-negocios", "requisitos"), (r"design thinking", "analise-negocios", "design-thinking"),
 (r"visualização de dados", "analise-negocios", "visualizacao-dados"),
 (r"planejamento estratégico", "analise-negocios", "analise-estrategica"),
 (r"14\.133|licitação|contrato|fiscal de contrato|instrução normativa|contratação", "contratacoes-ti", "contratacao-tic"),
 (r"14\.129|gtmi|govtech|going digital|ocde|7579|sisp|eping|emag|siafi|governo digital", "governo-transformacao-digital", "governo-digital"),
 (r"internet das coisas|iot\b", "governo-transformacao-digital", "iot"),
 (r"realidade (virtual|aumentada|estendida)|\bxr\b|vision pro|\bvr\b", "governo-transformacao-digital", "realidade-estendida"),
 (r"ted nelson|hipertexto|futuro da web|web 3|web3", "governo-transformacao-digital", "web-cultura-digital"),
 (r"gêmeos digitais|cidades inteligentes|\bgis\b|smart city", "governo-transformacao-digital", "smart-cities"),
 (r"transformação digital", "governo-transformacao-digital", "transformacao-digital"),
 (r"blockchain|bitcoin|contratos inteligentes", "engenharia-software", "dlt"),
 (r"soa\b|web services|orientada a serviços", "engenharia-software", "web-services"),
 (r"uml|diagrama de classe", "engenharia-software", "uml"),
 (r"react|bootstrap", "engenharia-software", "frameworks-front-end"),
 (r"deploy|ci/cd", "engenharia-software", "devops-cicd"), (r"laços de repetição|programação estruturada", "engenharia-software", "programacao-fundamentos"),
 (r"b-tree|árvore b|explain\b|otimização de consultas", "bancos-dados", "indexacao-otimizacao"),
 (r"normaliza|forma normal|dependência funcional", "bancos-dados", "modelagem-dados"),
 (r"data warehouse|data lake|etl|integração de dados", "bancos-dados", "inteligencia-negocio"),
 (r"select |create view|\bsql\b|dcl|grant|three-valued|três estados|nulos", "bancos-dados", "sql"),
 (r"mapreduce|big data|hadoop", "ciencia-dados", "big-data"),
 (r"rag\b|prompt|ia generativa|inteligência artificial generativa|llm|modelos de linguagem", "ciencia-dados", "llm-ia-generativa"),
 (r"processamento de linguagem natural|\bpln\b", "ciencia-dados", "pln"),
 (r"keras|rede neural|redes neurais|aprendizagem profunda|deep learning|desvanecimento|vanishing", "ciencia-dados", "deep-learning"),
 (r"python", "ciencia-dados", "ferramentas-python"),
 (r"naive bayes|clustering|agrupamento|aprendizado de máquina|machine learning|data mining|supervisionad", "ciencia-dados", "aprendizado-maquina"),
 (r"inteligência artificial", "ciencia-dados", "aprendizado-maquina"),
 (r"mfa|múltiplos fatores", "seguranca-informacao", "mfa"),
 (r"criptografia|certificado digital|assinatura digital", "seguranca-informacao", "criptografia-certificacao"),
 (r"27001|27002|cis v8|siem|lgpd|13\.709", "seguranca-informacao", "frameworks-seguranca"),
 (r"eap|wep|wpa|ipsec|firewall|ids\b|ips\b|vpn|segurança d[ea] rede|segurança de redes", "seguranca-informacao", "seguranca-redes"),
 (r"igmp|multicast|sistemas autônomos|bgp|roteamento|ospf|\blans?\b|interligar", "redes-computadores", "roteamento-interconexao"),
 (r"snmp|mib\b", "redes-computadores", "gerencia-snmp"), (r"voip|sip\b|h\.323", "redes-computadores", "voip"),
 (r"\bdns\b|sistema de nomes", "redes-computadores", "dns"),
 (r"nuvem|cloud|aws|azure|iaas|paas|saas", "infraestrutura-ti", "nuvem-iaas-paas-saas"),
 (r"linux|links? (simbólico|físico)|windows server|active directory", "infraestrutura-ti", "so-windows-linux"),
 (r"docker|kubernetes|container", "infraestrutura-ti", "docker-kubernetes"),
]
def classificar(q):
    t = (q["enunciado"] + " " + " ".join(a["texto"] for a in q["alternativas"])).lower()
    for rx, m, tp in R:
        if re.search(rx, t): return m, tp
    return None, None
