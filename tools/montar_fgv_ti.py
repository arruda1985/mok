#!/usr/bin/env python3
"""Importa questões de TI de provas FGV (TCE-GO 2024 e STN 2024) para public/data/bacen-ti.
Entradas: fontes/fgv/raw/*.json (de extrair_prova_fgv.py) e os PDFs de gabarito definitivo.
A classificação em (matéria, tópico) foi feita à mão, questão por questão, lendo os enunciados."""
import glob, json, os, re, subprocess

D = "public/data/bacen-ti"; PDF = "fontes/fgv/pdf"
def gabarito(pdf, titulo):
    """Lê o bloco do gabarito cujo título casa `titulo` (regex) → {numero: letra|'*'}"""
    L = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True, check=True).stdout.split("\n")
    i = next(k for k, l in enumerate(L) if re.search(titulo, l))
    g, nums = {}, None
    for l in L[i + 1:]:
        if l.strip().startswith("(*)"): break
        t = l.split()
        if g and t and re.search(r"TIPO|Turno|MANHÃ|TARDE", l) and not all(x.isdigit() for x in t): break  # próximo bloco
        if t and all(x.isdigit() for x in t): nums = [int(x) for x in t]
        elif t and nums and all(x in "ABCDE*" for x in t):
            g.update(dict(zip(nums, t))); nums = None
    return g

# (matéria, tópico) por número da questão ------------------------------------------------------------
G, E, B = "gestao-ti", "engenharia-software", "bancos-dados"
TCE = {61:(G,"frameworks-governanca"),62:(G,"segregacao-terceirizacao"),63:(G,"peti"),64:(G,"frameworks-governanca"),65:(G,"segregacao-terceirizacao"),
 66:(G,"frameworks-governanca"),67:(E,"uml"),68:(E,"programacao-fundamentos"),69:(B,"indexacao-otimizacao"),70:(B,"sql"),71:(E,"frameworks-front-end"),
 72:(E,"devops-cicd"),73:("infraestrutura-ti","so-windows-linux"),74:("redes-computadores","roteamento-interconexao"),75:("redes-computadores","roteamento-interconexao"),
 76:("redes-computadores","roteamento-interconexao"),77:("redes-computadores","gerencia-snmp"),78:("redes-computadores","voip"),79:("seguranca-informacao","seguranca-redes"),
 80:("redes-computadores","dns"),81:("seguranca-informacao","frameworks-seguranca"),82:("seguranca-informacao","seguranca-redes"),83:("seguranca-informacao","seguranca-redes"),
 84:("seguranca-informacao","seguranca-redes"),85:("seguranca-informacao","criptografia-certificacao"),86:("seguranca-informacao","mfa"),
 87:("ciencia-dados","aprendizado-maquina"),88:("ciencia-dados","ferramentas-python"),89:(B,"inteligencia-negocio"),90:("ciencia-dados","aprendizado-maquina"),
 91:(G,"governanca-dados"),92:("ciencia-dados","pln"),93:("ciencia-dados","deep-learning"),94:("ciencia-dados","llm-ia-generativa"),
 95:("contratacoes-ti","contratacao-tic"),96:("contratacoes-ti","contratacao-tic"),97:("contratacoes-ti","contratacao-tic"),
 98:("contratacoes-ti","gestao-contratos"),99:("contratacoes-ti","gestao-contratos"),100:("contratacoes-ti","gestao-contratos")}
T, N, A = "governo-transformacao-digital", "ciencia-dados", "analise-negocios"
STN = {1:(T,"transformacao-digital"),2:(N,"aprendizado-maquina"),3:(T,"web-cultura-digital"),4:(T,"web-cultura-digital"),5:(T,"iot"),6:(T,"iot"),7:(T,"iot"),
 8:(N,"aprendizado-maquina"),9:(N,"deep-learning"),10:(N,"llm-ia-generativa"),11:(N,"llm-ia-generativa"),12:(N,"deep-learning"),
 13:("infraestrutura-ti","nuvem-iaas-paas-saas"),14:("infraestrutura-ti","nuvem-iaas-paas-saas"),15:("infraestrutura-ti","nuvem-iaas-paas-saas"),
 16:(E,"dlt"),17:(E,"dlt"),18:(E,"dlt"),19:(T,"realidade-estendida"),20:(T,"realidade-estendida"),21:(T,"realidade-estendida"),22:(E,"web-services"),
 23:(T,"governo-digital"),24:(T,"governo-digital"),25:(T,"governo-digital"),26:(G,"iso-38500"),27:(G,"itil4"),28:(G,"cobit"),29:(G,"iso-38500"),30:(G,"itil4"),
 31:(G,"cobit"),32:(G,"pmbok"),33:(G,"pmbok"),34:(G,"scrum"),35:(G,"scrum"),36:(T,"governo-digital"),37:(T,"governo-digital"),38:(T,"governo-digital"),
 39:("contratacoes-ti","contratacao-tic"),40:(T,"governo-digital"),41:(A,"babok"),42:(A,"bpm-automacao"),43:(A,"analise-estrategica"),44:(A,"bpm-automacao"),
 45:(A,"bpm-automacao"),46:(A,"babok"),47:(A,"babok"),48:(A,"requisitos"),49:(A,"requisitos"),50:(A,"requisitos"),51:(A,"design-thinking"),52:(A,"visualizacao-dados"),
 53:(T,"smart-cities"),54:(A,"bpm-automacao"),55:(A,"bpm-automacao"),56:(B,"sql"),57:(B,"sql"),58:(B,"sql"),59:(B,"sql"),60:(B,"modelagem-dados"),61:(B,"modelagem-dados"),
 62:(B,"sql"),63:(N,"aprendizado-maquina"),64:(N,"big-data"),65:("direito-administrativo","lgpd"),66:(N,"big-data"),67:(B,"indexacao-otimizacao"),68:(B,"inteligencia-negocio"),
 69:(B,"indexacao-otimizacao"),70:(B,"modelagem-dados")}


# STN 2024 — Operação e Infraestrutura (tipo 1)
S_, I_, R_ = "seguranca-informacao", "infraestrutura-ti", "redes-computadores"
STN_INFRA = {1:(S_,"fundamentos-seguranca"),2:(S_,"gestao-riscos"),3:(S_,"gestao-riscos"),4:(S_,"politica-normas-gsi"),5:(S_,"politica-normas-gsi"),6:(S_,"continuidade-backup"),
 7:(S_,"continuidade-backup"),8:(R_,"fundamentos-redes"),9:(S_,"tratamento-incidentes"),10:(S_,"continuidade-backup"),11:(S_,"ataques-vulnerabilidades"),12:(S_,"ataques-vulnerabilidades"),
 13:(R_,"dns"),14:(S_,"criptografia-certificacao"),15:(S_,"solucoes-seguranca"),16:(S_,"criptografia-certificacao"),17:(S_,"fundamentos-seguranca"),18:(S_,"frameworks-seguranca"),
 19:(I_,"protocolos-aplicacao"),20:(S_,"politica-normas-gsi"),21:(G,"iso-20000"),22:(G,"itil4"),23:(G,"itil4"),24:(G,"itil4"),25:(G,"itil4"),26:(G,"itil4"),
 27:(T,"governo-digital"),28:(T,"governo-digital"),29:(T,"governo-digital"),30:(T,"governo-digital"),31:("contratacoes-ti","contratacao-tic"),32:("contratacoes-ti","contratacao-tic"),
 33:("contratacoes-ti","contratacao-tic"),34:("contratacoes-ti","gestao-contratos"),35:("contratacoes-ti","contratacao-tic"),
 36:(B,"sql"),37:(B,"sql"),38:(B,"sql"),39:(B,"sql"),40:(B,"modelagem-dados"),41:(B,"sql"),42:(B,"inteligencia-negocio"),43:(B,"administracao-sgbd"),44:(B,"administracao-sgbd"),
 45:(B,"indexacao-otimizacao"),46:(B,"sgbd-sql-nosql"),47:(B,"administracao-sgbd"),48:(B,"administracao-sgbd"),49:(B,"indexacao-otimizacao"),50:(B,"administracao-sgbd"),
 51:(R_,"redes-sem-fio"),52:(R_,"fundamentos-redes"),53:(R_,"fundamentos-redes"),54:(R_,"enlace-ethernet"),55:(R_,"enlace-ethernet"),56:(I_,"so-windows-linux"),57:(R_,"gerencia-snmp"),
 58:(R_,"enlace-ethernet"),59:(R_,"redes-sem-fio"),60:(I_,"iac-automacao"),61:(I_,"so-windows-linux"),62:(I_,"so-windows-linux"),63:(I_,"so-windows-linux"),64:(I_,"virtualizacao"),
 65:(E,"python-java"),66:(I_,"observabilidade"),67:(I_,"so-windows-linux"),68:(I_,"docker-kubernetes"),69:(E,"web-services"),70:(E,"arquiteturas")}

# SEFAZ-MG 2023 — Auditor Fiscal da Receita Estadual, TI (tipo 1, tarde). 1–6 = inglês; 43–50 = legislação (fora); 37 depende de texto-base ausente.
SEFMG = {7:(N,"aprendizado-maquina"),8:(N,"big-data"),9:(N,"big-data"),10:(N,"big-data"),11:(N,"big-data"),12:(N,"ferramentas-python"),13:(N,"big-data"),14:(N,"big-data"),
 15:(N,"deep-learning"),16:(N,"big-data"),17:(G,"scrum"),18:(E,"padroes-gof-grasp"),19:(E,"git"),20:(E,"arquiteturas"),21:(E,"desenvolvimento-seguro"),22:(E,"programacao-fundamentos"),
 23:(I_,"nuvem-iaas-paas-saas"),24:(E,"testes-software"),25:(B,"inteligencia-negocio"),26:(B,"inteligencia-negocio"),27:(G,"governanca-dados"),28:(B,"modelagem-dados"),29:(B,"sql"),
 30:(B,"administracao-sgbd"),31:(E,"arquiteturas"),32:(E,"arquiteturas"),33:(E,"arquiteturas"),34:(I_,"docker-kubernetes"),35:(I_,"docker-kubernetes"),36:(I_,"docker-kubernetes"),
 38:(S_,"iam-sso-saml-oauth"),39:(S_,"gestao-riscos"),40:(S_,"ataques-vulnerabilidades"),41:(S_,"tratamento-incidentes"),42:(E,"desenvolvimento-seguro")}
SEFMG[37] = (S_, "frameworks-seguranca")
del SEFMG[37]

# TCE-SC 2026 — Auditor Fiscal de Controle Externo, Computação (tipo 2). Só 71–100 (habilitação em TI).
SC = {71:(G,"cobit"),72:(I_,"docker-kubernetes"),73:(N,"big-data"),74:(E,"arquiteturas"),75:(E,"metricas-pontos-funcao"),76:(N,"llm-ia-generativa"),77:(B,"sgbd-sql-nosql"),
 78:("contratacoes-ti","contratacao-tic"),79:(G,"pmbok"),80:(E,"python-java"),81:(G,"pmbok"),82:(S_,"continuidade-backup"),83:(G,"scrum"),84:(N,"big-data"),85:(G,"itil4"),
 86:(I_,"nuvem-iaas-paas-saas"),87:(G,"itil4"),88:(A,"bpm-automacao"),89:(B,"sql"),90:(A,"visualizacao-dados"),91:(N,"big-data"),92:(S_,"forense-auditoria-ti"),93:(E,"uml"),
 94:(G,"scrum"),95:(G,"pmbok"),96:(S_,"forense-auditoria-ti"),97:(E,"testes-software"),98:(E,"arquitetura-web"),99:(N,"aprendizado-maquina"),100:(S_,"forense-auditoria-ti")}

BASE_IPCA = ("ATENÇÃO: use a tabela relacional IPCA a seguir para responder às quatro próximas questões.\n```\nTabela IPCA\nindice   ano   mes\n0,56     2023  12\n0,28     2023  11\n0,24     2023  10\n...      ...   ...\n0,2      2003  7\n-0,15    2003  6\n...      ...   ...\n2,25     2003  1\n2,1      2002  12\n3,02     2002  11\n...      ...   ...\n0,57     2001  1\n```\n"
 "A instância da tabela contém os valores do índice IPCA para todos os meses dos anos de 2001 até 2023. Os valores pontilhados representam a continuidade mensal da série. Todas as colunas são numéricas, e não aceitam valores nulos.")
TEXTO_BASE = {("fgv-stn-2024-auditor-ti-transformacao-digital", n): BASE_IPCA for n in (56, 57, 58, 59)}
TEXTO_BASE.update({("fgv-stn-2024-auditor-ti-operacao-infraestrutura", n): BASE_IPCA for n in (36, 37, 38, 39)})

PROVAS = [
 dict(id="fgv-tcego-2024-analista-ti", raw="tcego2024-ti-tipo1", mapa=TCE, faixa=range(61, 101), gab=("gabarito-definitivo-tce-go.pdf", r"Tecnologia da Informação - TIPO 1"),
      meta=dict(banca="FGV", orgao="TCE-GO", ano=2024, cargo="Analista de Controle Externo — TI", origem="mesma-banca-outro-orgao", aderencia="media", formato="multipla-escolha", aplicacao="2024-06-16",
                urlOficial="https://conhecimento.fgv.br/concursos/tcego24", gabaritoDefinitivo=True, observacao="Só as questões 61–100 (específicas de TI) foram importadas.")),
 dict(id="fgv-stn-2024-auditor-ti-transformacao-digital", raw="stn2024-ti-tipo1", mapa=STN, faixa=range(1, 71), gab=("stn2024_gabaritos_manha-e-tarde_sdjsldds.pdf", r"TECNOLOGIA DA INFORMAÇÃO \(TRANSFORMAÇÃO DIGITAL\) - TIPO 1"),
      meta=dict(banca="FGV", orgao="Secretaria do Tesouro Nacional", ano=2024, cargo="Auditor Federal de Finanças e Controle — TI (Transformação Digital)", origem="mesma-banca-outro-orgao", aderencia="alta", formato="multipla-escolha", aplicacao="2024-07-07",
                urlOficial="https://conhecimento.fgv.br/concursos/stn", gabaritoDefinitivo=True, observacao="Cargo de Auditor (mesma nomenclatura que o BACEN pode adotar).")),
 dict(id="fgv-stn-2024-auditor-ti-operacao-infraestrutura", raw="stn2024-infra-tipo1", mapa=STN_INFRA, faixa=range(1, 71), gab=("stn2024_gabaritos_manha-e-tarde_sdjsldds.pdf", r"TECNOLOGIA DA INFORMAÇÃO \(OPERAÇÃO E INFRAESTRUTURA\) - TIPO 1"),
      meta=dict(banca="FGV", orgao="Secretaria do Tesouro Nacional", ano=2024, cargo="Auditor Federal de Finanças e Controle — TI (Operação e Infraestrutura)", origem="mesma-banca-outro-orgao", aderencia="alta", formato="multipla-escolha", aplicacao="2024-07-07",
                urlOficial="https://conhecimento.fgv.br/concursos/stn", gabaritoDefinitivo=True, observacao="Cargo de Auditor. Q6 (backup): o gabarito definitivo é E (\"referencial\", termo fora do padrão); o esperado seria backup completo, que não está entre as alternativas.")),
 dict(id="fgv-sefmg-2023-auditor-ti", raw="sefmg2023-ti-tipo1", mapa=SEFMG, faixa=range(7, 43), gab=("sefmg-gabarito-definitivo.pdf", r"Tecnologia da Informação - TARDE - TIPO 1"),
      meta=dict(banca="FGV", orgao="SEF-MG", ano=2023, cargo="Auditor Fiscal da Receita Estadual — TI", origem="mesma-banca-outro-orgao", aderencia="media", formato="multipla-escolha", aplicacao="2023-01-08",
                urlOficial="https://conhecimento.fgv.br/concursos/sefmg22", gabaritoDefinitivo=True, observacao="TI: questões 7–42 (exceto 37, que depende de texto-base ausente). Muitos itens anulados (~20%): a prova teve polêmica de gabarito.")),
 dict(id="fgv-tcesc-2026-auditor-ti", raw="tcesc2026-ti-tipo2", mapa=SC, faixa=range(71, 101), gab=("gabarito-definitivo-tce-sc-2.pdf", r"Computação e Engenharia de Software - 2 - Turno Manhã"),
      meta=dict(banca="FGV", orgao="TCE-SC", ano=2026, cargo="Auditor Fiscal de Controle Externo — Computação (TI)", origem="mesma-banca-outro-orgao", aderencia="alta", formato="multipla-escolha", aplicacao="2026",
                urlOficial="https://conhecimento.fgv.br/concursos/tcesc26", gabaritoDefinitivo=True, observacao="TI: questões 71–100 (habilitação); Português e Lógica: 1–20. Prova recente (2026) de Auditor, estilo situação-problema.")),
]

# tópicos novos no edital provisório ---------------------------------------------------------------
NOVOS_TOP = {"gestao-ti": [("frameworks-governanca","COBIT, ITIL e PMBOK: visão comparativa"),("cobit","COBIT 2019"),("pmbok","PMBOK e gestão de projetos"),("iso-38500","ABNT NBR ISO/IEC 38500 — governança de TI"),("peti","Planejamento estratégico de TI (PETI)"),("segregacao-terceirizacao","Segregação de funções e terceirização de TI")],
 "engenharia-software": [("uml","UML"),("programacao-fundamentos","Fundamentos de programação"),("frameworks-front-end","Frameworks front-end (React, Bootstrap)")],
 "bancos-dados": [("indexacao-otimizacao","Indexação (Árvore B) e otimização de consultas")], "seguranca-informacao": [("seguranca-redes","Segurança de redes: IPSec, Wi-Fi (WEP/WPA), firewall")],
 "ciencia-dados": [("ferramentas-python","Python para ciência de dados")], "infraestrutura-ti": []}
NOVOS_TOP["redes-computadores"] = [("fundamentos-redes","Fundamentos: topologias, OSI/TCP-IP, NAT"),("enlace-ethernet","Enlace e Ethernet: ARP, pontes, ATM"),("redes-sem-fio","Redes sem fio")]
NOVOS_TOP["gestao-ti"] += [("iso-20000","ISO/IEC 20000 — gestão de serviços de TI")]
NOVOS_TOP["engenharia-software"] += [("metricas-pontos-funcao","Métricas de software: pontos de função")]
NOVOS_TOP["bancos-dados"] += [("administracao-sgbd","Administração de SGBD (SQL Server, Oracle, PostgreSQL)")]
NOVOS_TOP["seguranca-informacao"] += [("fundamentos-seguranca","Fundamentos: CID, ameaças, hardening"),("gestao-riscos","Gestão de riscos (ISO 27005, NC 04 GSI)"),("politica-normas-gsi","POSIC e normas complementares do GSI/PR"),("continuidade-backup","Continuidade, backup, RPO/RTO e redundância"),("forense-auditoria-ti","Forense digital e auditoria de TI")]
NOVAS_MAT = [("redes-computadores","Redes de Computadores",[("roteamento-interconexao","Roteamento, multicast (IGMP) e interconexão de redes"),("gerencia-snmp","Gerência de redes: SNMP/MIB"),("voip","VoIP: SIP e H.323"),("dns","DNS"),("fundamentos-redes","Fundamentos: topologias, OSI/TCP-IP, NAT"),("enlace-ethernet","Enlace e Ethernet: ARP, pontes, ATM"),("redes-sem-fio","Redes sem fio")]),
 ("analise-negocios","Análise de Negócios e Requisitos",[("babok","BABOK"),("bpm-automacao","BPM, RPA, ERP e low-code"),("requisitos","Engenharia de requisitos"),("design-thinking","Design Thinking"),("visualizacao-dados","Visualização de dados"),("analise-estrategica","Planejamento e análise estratégica")]),
 ("contratacoes-ti","Contratações de TI",[("contratacao-tic","Lei 14.133 e contratação de soluções de TIC"),("gestao-contratos","Gestão e fiscalização de contratos")]),
 ("governo-transformacao-digital","Governo Digital e Transformação Digital",[("transformacao-digital","Transformação digital"),("governo-digital","Governo digital: Lei 14.129, GTMI, SISP, ePING, eMAG"),("iot","Internet das Coisas"),("realidade-estendida","Realidade virtual, aumentada e estendida"),("web-cultura-digital","Web e cultura digital"),("smart-cities","GIS, gêmeos digitais e cidades inteligentes")])]

def atualizar_edital():
    p = f"{D}/conhecimentos.json"; e = json.load(open(p)); mats = {m["id"]: m for c in e["conhecimentos"] for m in c["materias"]}
    for mid, tops in NOVOS_TOP.items():
        if mid not in mats: continue
        ids = {t["id"] for t in mats[mid]["topicos"]}
        mats[mid]["topicos"] += [{"id": i, "nome": n} for i, n in tops if i not in ids]
    c = next((c for c in e["conhecimentos"] if c["id"] == "especificos-fgv"), None)
    if not c:
        c = {"id": "especificos-fgv", "nome": "Específicos — inferidos de provas FGV (provisório)", "cargos": ["analista-ti", "auditor"], "materias": []}; e["conhecimentos"].append(c)
    ex = {m["id"] for m in c["materias"]}
    c["materias"] += [{"id": i, "nome": n, "topicos": [{"id": a, "nome": b} for a, b in t]} for i, n, t in NOVAS_MAT if i not in ex]
    json.dump(e, open(p, "w"), ensure_ascii=False, indent=2)

def main():
    atualizar_edital()
    novos, provas = {}, json.load(open(f"{D}/provas.json"))
    provas = [p for p in provas if not p["id"].startswith("fgv-")]
    for P in PROVAS:
        raw = json.load(open(f"fontes/fgv/raw/{P['raw']}.json")); g = gabarito(f"{PDF}/{P['gab'][0]}", P["gab"][1])
        assert len(g) >= max(P["faixa"]), (P["id"], len(g))
        for q in raw:
            n = q["numero"]
            if n not in P["faixa"] or n not in P["mapa"]: continue
            m, t = P["mapa"][n]; v = g[n]; anul = v == "*"
            novos.setdefault(m, []).append({"id": f"{P['id']}-{n}", "prova": P["id"], "numero": n, "topicos": [{"id": t, "confianca": 0.85}], "tipo": "multipla-escolha",
              "comando": None, "enunciado": q["enunciado"], "alternativas": q["alternativas"], "gabarito": None if anul else v, "comentario": None,
              "status": "anulada" if anul else "ativa", "justificativaAnulacao": None, "revisado": False, "secaoProva": q["secao"], "textoBase": TEXTO_BASE.get((P["id"], n))})
        provas.append({"id": P["id"], **P["meta"], "arquivos": {"prova": f"fontes/fgv/pdf/{P['raw'].split('-')[0]}", "gabarito": f"fontes/fgv/pdf/{P['gab'][0]}"}, "questoesIngeridas": True})
    json.dump(provas, open(f"{D}/provas.json", "w"), ensure_ascii=False, indent=2)
    for m, qs in novos.items():
        p = f"{D}/materias/{m}/questoes.json"; os.makedirs(os.path.dirname(p), exist_ok=True)
        d = json.load(open(p)) if os.path.exists(p) else {"materia": m, "questoes": []}
        d["questoes"] = [q for q in d["questoes"] if not q["prova"].startswith("fgv-")] + qs
        json.dump(d, open(p, "w"), ensure_ascii=False, indent=1); print(m, "+", len(qs), "=", len(d["questoes"]))
if __name__ == "__main__":
    main()
    import aplicar_revisao
    aplicar_revisao.main()
    import montar_extras
    montar_extras.main()
    aplicar_revisao.main()  # de novo: limpa também as questões que vieram dos extras
