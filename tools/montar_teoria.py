#!/usr/bin/env python3
"""Compila content/<concurso>/teoria/<materia>/<topico>.md  →  public/data/<concurso>/materias/<materia>/teoria.json

Formato do .md:
  ---
  status: rascunho | revisado
  fontes:
    - Título | https://url
  ---
  ## Resumo          (1 parágrafo)
  ## O que a banca cobra   (lista)
  ## Pegadinhas      (lista)
  ## <qualquer outra seção> → vai para o corpo (conteudo)
"""
import json, os, re, sys, glob

concurso = sys.argv[1] if len(sys.argv) > 1 else "bacen-ti"
SRC, OUT = f"content/{concurso}/teoria", f"public/data/{concurso}/materias"

def frontmatter(txt):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", txt, re.S)
    if not m: raise ValueError("sem frontmatter")
    meta, fontes = {}, []
    for l in m.group(1).split("\n"):
        if l.startswith("  - "):
            t, _, u = l[4:].partition("|"); fontes.append({"titulo": t.strip(), "url": u.strip()})
        elif ":" in l and not l.startswith(" "):
            k, _, v = l.partition(":"); meta[k.strip()] = v.strip()
    meta["fontes"] = fontes
    return meta, m.group(2)

def secoes(body):
    out, cur = {}, None
    for l in body.split("\n"):
        h = re.match(r"^## (.+)$", l)
        if h: cur = h.group(1).strip(); out[cur] = []
        elif cur: out[cur].append(l)
    return {k: "\n".join(v).strip() for k, v in out.items()}

def lista(txt): return [re.sub(r"^[-*] ", "", l).strip() for l in txt.split("\n") if re.match(r"^[-*] ", l)]

# questões por tópico (para incidência e relacionadas)
rel = {}
for f in glob.glob(f"public/data/{concurso}/materias/*/questoes.json"):
    for q in json.load(open(f))["questoes"]:
        for t in q["topicos"]: rel.setdefault((json.load(open(f))["materia"], t["id"]), []).append(q["id"])

for mdir in sorted(glob.glob(f"{SRC}/*/")):
    materia = os.path.basename(mdir.rstrip("/")); topicos = []
    total = sum(len(v) for (m, _), v in rel.items() if m == materia) or 1
    for f in sorted(glob.glob(mdir + "*.md")):
        tid = os.path.basename(f)[:-3]
        meta, body = frontmatter(open(f, encoding="utf8").read()); s = secoes(body)
        resto = [f"## {k}\n\n{v}" for k, v in s.items() if k not in ("Resumo", "O que a banca cobra", "Pegadinhas")]
        qs = rel.get((materia, tid), [])
        topicos.append({"id": tid, "status": meta.get("status", "rascunho"), "resumo": s.get("Resumo", ""),
            "conteudo": "\n\n".join(resto), "pontosCobrados": lista(s.get("O que a banca cobra", "")),
            "pegadinhas": lista(s.get("Pegadinhas", "")), "fontes": meta["fontes"], "questoesRelacionadas": qs,
            "incidencia": {"questoesHistoricas": len(qs), "percentualMateria": round(len(qs) / total, 2)}})
    os.makedirs(f"{OUT}/{materia}", exist_ok=True)
    json.dump({"materia": materia, "topicos": topicos}, open(f"{OUT}/{materia}/teoria.json", "w"), ensure_ascii=False, indent=1)
    print(materia, len(topicos), "tópicos")
