#!/usr/bin/env python3
"""Junta fontes/extra/*.json (matérias básicas e outras provas) à base. Idempotente; roda após aplicar_revisao.py."""
import glob, json, os

R = os.path.join(os.path.dirname(__file__), "..")
D = f"{R}/public/data/bacen-ti"
CAMPOS = ("id prova numero topicos tipo comando enunciado alternativas gabarito comentario status "
          "justificativaAnulacao revisado secaoProva textoBase").split()

OBS = {"fgv-cvm-2024-analista-ti": "Prova da manhã de 23/06/2024 (tipo 1). Importadas: Português (1–10), Direito Administrativo (26–30), Ciência de Dados (31–34) e Lógica/Estatística (36–40). Direito Constitucional e Fundamentos de Mercado ficaram de fora."}

def main():
    edital = json.load(open(f"{D}/conhecimentos.json"))
    mats = {m["id"]: m for c in edital["conhecimentos"] for m in c["materias"]}
    provas = {p["id"]: p for p in json.load(open(f"{D}/provas.json"))}
    novas, vistos = {}, set()
    for f in sorted(glob.glob(f"{R}/fontes/extra/*.json")):
        x = json.load(open(f))
        for p in x.get("provas", []):
            provas.setdefault(p["id"], p)  # prova já existente (só TI importada) mantém a ficha
        for mid, tops in x.get("topicos_novos", {}).items():
            ids = {t["id"] for t in mats[mid]["topicos"]}
            mats[mid]["topicos"] += [t for t in tops if t["id"] not in ids]
        for q in x.get("questoes", []):
            m = q["materia"]
            assert q["prova"] in provas, (f, q["id"], "prova desconhecida")
            tops = {t["id"] for t in mats[m]["topicos"]}
            assert all(t["id"] in tops for t in q["topicos"]), (f, q["id"], "tópico desconhecido")
            assert q["gabarito"] is None or q["gabarito"] in {a["letra"] for a in q["alternativas"]}, (f, q["id"])
            assert q["id"] not in vistos, (f, q["id"], "id repetido entre arquivos de fontes/extra")
            vistos.add(q["id"])
            novas.setdefault(m, []).append({k: q.get(k) for k in CAMPOS})
    ids = {q["id"] for qs in novas.values() for q in qs}
    for m, qs in novas.items():
        p = f"{D}/materias/{m}/questoes.json"
        os.makedirs(os.path.dirname(p), exist_ok=True)
        d = json.load(open(p)) if os.path.exists(p) else {"materia": m, "questoes": []}
        d["questoes"] = [q for q in d["questoes"] if q["id"] not in ids] + qs
        json.dump(d, open(p, "w"), ensure_ascii=False, indent=1)
    for i, o in OBS.items():
        if i in provas: provas[i]["observacao"] = o
    json.dump(edital, open(f"{D}/conhecimentos.json", "w"), ensure_ascii=False, indent=2)
    json.dump(list(provas.values()), open(f"{D}/provas.json", "w"), ensure_ascii=False, indent=2)
    print(f"extras: {len(ids)} questões em {len(novas)} matérias")

if __name__ == "__main__":
    main()
