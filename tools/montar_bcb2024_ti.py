#!/usr/bin/env python3
"""Gera public/data/bacen-ti/materias/*/questoes.json a partir da extração bruta
da prova BCB 2024 (Cargo 2 — TI). A classificação em tópicos foi feita à mão."""
import json, os, subprocess, sys
RAW = sys.argv[1]; OUT = "public/data/bacen-ti/materias"
PROVA = "bcb-2024-cebraspe-analista-ti"

MATERIAS = [("ciencia-dados",51,64),("seguranca-informacao",65,71),("engenharia-software",72,95),
            ("infraestrutura-ti",96,112),("bancos-dados",113,116),("gestao-ti",117,120)]

TOPICO = {51:"pln",52:"aprendizado-maquina",53:"deep-learning",54:"aprendizado-maquina",55:"big-data",56:"qualidade-dados",
 57:"tipos-aprendizado",58:"tipos-aprendizado",59:"llm-ia-generativa",60:"llm-ia-generativa",61:"deep-learning",62:"mlops",63:"mlops",64:"governanca-etica-ia",
 65:"iam-sso-saml-oauth",66:"iam-sso-saml-oauth",67:"seguranca-web",68:"ataques-vulnerabilidades",69:"mfa",70:"mfa",71:"frameworks-seguranca",
 72:"arquitetura-web",73:"arquitetura-web",74:"arquitetura-web",75:"arquitetura-web",76:"devops-cicd",77:"devops-cicd",78:"desenvolvimento-seguro",79:"desenvolvimento-seguro",
 80:"testes-software",81:"testes-software",82:"arquiteturas",83:"arquiteturas",84:"arquiteturas",85:"arquiteturas",86:"arquiteturas",87:"programacao-assincrona",88:"ux-ui",
 89:"rest-graphql",90:"rest-graphql",91:"padroes-gof-grasp",92:"padroes-gof-grasp",93:"dlt",94:"python-java",95:"python-java",
 96:"docker-kubernetes",97:"iac-automacao",98:"docker-kubernetes",99:"docker-kubernetes",100:"observabilidade",101:"observabilidade",102:"observabilidade",
 103:"protocolos-aplicacao",104:"protocolos-aplicacao",105:"virtualizacao",106:"nuvem-iaas-paas-saas",107:"tolerancia-falhas",108:"tolerancia-falhas",
 109:"redes-lan-wan-sdn",110:"so-windows-linux",111:"redes-lan-wan-sdn",112:"so-windows-linux",
 113:"sgbd-sql-nosql",114:"sql",115:"modelagem-dados",116:"inteligencia-negocio",117:"scrum",118:"kanban",119:"governanca-dados",120:"itil4"}

SITUACAO_K8S = ("A área de tecnologia da informação e comunicação (TIC) do Banco Central do Brasil (BCB) necessita disponibilizar determinado aplicativo para transações digitais que o BCB vem desenvolvendo, utilizando contêineres no Kubernetes junto ao seu provedor de nuvem. Existe o requisito de que essa aplicação seja gerida no modo serverless.\n\nTendo como referência a situação hipotética apresentada, julgue os próximos itens, relativos a microsserviços e serverless.")
SITUACAO_API = ("A equipe de TIC do BCB necessita desenvolver uma API a ser utilizada em uma solução que o BCB vem desenvolvendo e que será disponibilizada pelo órgão. Como requisitos, tal API deve apresentar: solicitações gerenciadas por HTTP; possibilidade de os clientes solicitarem recursos em qualquer ordem; e isolamento de cada solicitação em relação às outras solicitações.\n\nConsiderando a situação hipotética anterior, julgue os itens que se seguem, relativos a RESTful e GraphQL.")
COMANDO = {**{n:SITUACAO_K8S for n in range(82,87)}, **{n:SITUACAO_API for n in (89,90)},
           87:"No que se refere a programação assíncrona, UX design e UI design, julgue os itens a seguir.",
           88:"No que se refere a programação assíncrona, UX design e UI design, julgue os itens a seguir.",
           79:"No que se refere a técnicas de desenvolvimento seguro, julgue os itens que se seguem."}
ANULADA = {53:"O emprego da expressão “descente de gradiente” prejudicou o julgamento objetivo do item.",
 55:"O item possibilita mais de uma interpretação, o que prejudicou seu julgamento objetivo.",
 56:"O emprego da expressão “garante que não haja discrepâncias” prejudicou o julgamento objetivo do item.",
 61:"O erro de grafia na palavra “convolucional” prejudicou o julgamento objetivo do item.",
 101:"O item possibilita mais de uma interpretação, o que prejudicou seu julgamento objetivo."}

raw = {i["numero"]: i for i in json.load(open(RAW))}
for mid, a, b in MATERIAS:
    qs = []
    for n in range(a, b + 1):
        r = raw[n]
        assert r["status"] == ("anulada" if n in ANULADA else "ativa"), n
        enun = r["enunciado"].split(" A equipe de TIC do BCB necessita")[0] if n == 88 else r["enunciado"]  # parágrafo da situação de 89-90 vazou
        qs.append({"id": f"bcb2024-ti-{n}", "prova": PROVA, "numero": n,
            "topicos": [{"id": TOPICO[n], "confianca": 0.9}], "tipo": "certo-errado",
            "comando": COMANDO.get(n, r["comando"]), "enunciado": enun, "alternativas": None,
            "gabarito": r["gabarito"], "comentario": None, "status": r["status"],
            "justificativaAnulacao": ANULADA.get(n), "revisado": False})
    os.makedirs(f"{OUT}/{mid}", exist_ok=True)
    json.dump({"materia": mid, "questoes": qs}, open(f"{OUT}/{mid}/questoes.json", "w"), ensure_ascii=False, indent=1)
    print(mid, len(qs))
