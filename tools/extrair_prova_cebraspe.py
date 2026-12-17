#!/usr/bin/env python3
"""Extrai itens (Certo/Errado) de uma prova objetiva do Cebraspe em PDF de 2 colunas
e cruza com o gabarito definitivo. Saída: JSON bruto (sem classificação de tópico).

Uso: extrair_prova_cebraspe.py PROVA.pdf GABARITO.pdf SAIDA.json
"""
import json, re, subprocess, sys

def pdftotext(pdf, page, x, w):
    return subprocess.run(
        ["pdftotext", "-f", str(page), "-l", str(page), "-x", str(x), "-y", "0",
         "-W", str(w), "-H", "842", "-layout", pdf, "-"],
        capture_output=True, text=True, check=True).stdout

def n_pages(pdf):
    out = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True, check=True).stdout
    return int(re.search(r"Pages:\s+(\d+)", out).group(1))

def dedent(lines):
    ind = [len(l) - len(l.lstrip()) for l in lines if re.match(r"^\s*\d{1,3}\s+\S", l)]
    m = min(ind) if ind else 0
    return [l[m:].rstrip() for l in lines]

ITEM = re.compile(r"^(\d{1,3})\s{1,}(\S.*)$")
JUNK = re.compile(r"CEBRASPE\s*[–-]\s*BCB|^\s*\*?\s*--|ESPECÍFICOS\s*--|CONHECIMENTOS?\s*$|^\s*-?\s*$|OS ESPECÍFICOS")

CODE = re.compile(r"^\s*(def |public |print\(|apiVersion|kind:|metadata:|name:|labels:|app:|spec:|type:|ports:|- port|selector:|[{}]|int |System\.|if |return |[abc]\(\)|“Email|\d+\s*$)")

def render(lines):
    """Junta linhas de prosa em parágrafo; blocos de código viram ```cercas```."""
    out, prose, code = [], [], []
    def flush_prose():
        if prose: out.append(" ".join(prose)); prose.clear()
    def flush_code():
        if code:
            m = min(len(c) - len(c.lstrip()) for c in code)
            out.append("```\n" + "\n".join(c[m:].rstrip() for c in code) + "\n```"); code.clear()
    for i, l in enumerate(lines):
        if i > 0 and CODE.match(l):
            flush_prose(); code.append(l)
        else:
            flush_code(); prose.append(re.sub(r"\s{2,}", " ", l.strip()))
    flush_prose(); flush_code()
    return "\n".join(out)

MATERIAS_CONHECIDAS = {"CIÊNCIA DE DADOS", "SEGURANÇA DA INFORMAÇÃO", "ENGENHARIA DE SOFTWARE",
                       "INFRAESTRUTURA EM TI", "BANCOS DE DADOS", "GESTÃO EM TI"}

def parse(pdf):
    lines = []
    for p in range(1, n_pages(pdf) + 1):
        for x in (0, 297):
            col = pdftotext(pdf, p, x, 298).split("\n")
            lines += dedent(col)
    itens, comando, materia, cur = [], [], None, None
    for raw in lines:
        l = raw.rstrip()
        if not l.strip() or JUNK.search(l):
            continue
        if l.strip() in MATERIAS_CONHECIDAS:
            materia = l.strip(); cur = None; comando = []; continue
        m = ITEM.match(l)
        if m and not l.startswith(" "):
            cur = {"numero": int(m.group(1)), "materiaProva": materia,
                   "comando": " ".join(comando).strip(), "texto": [m.group(2)]}
            itens.append(cur); continue
        if l.startswith(" ") and cur is not None:
            cur["texto"].append(l); continue
        # linha sem indentação e sem número = comando (introdução) do próximo grupo
        if cur is not None:
            comando = []; cur = None
        comando.append(l.strip())
    for it in itens:
        it["enunciado"] = render(it.pop("texto"))
    return itens

def gabarito(pdf):
    txt = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True, check=True).stdout
    g, itens = {}, None
    for l in txt.split("\n"):
        t = l.split()
        if t[:1] == ["Item"]:
            itens = [int(x) for x in t[1:] if x.isdigit() and int(x) > 0]
        elif t[:1] == ["Gabarito"] and itens:
            vals = t[1:]
            for n, v in zip(itens, vals):
                g[n] = v
            itens = None
    return g

if __name__ == "__main__":
    prova, gab, out = sys.argv[1:4]
    its, g = parse(prova), gabarito(gab)
    for it in its:
        v = g.get(it["numero"])
        it["gabarito"] = None if v == "X" else v
        it["status"] = "anulada" if v == "X" else "ativa"
    json.dump(its, open(out, "w"), ensure_ascii=False, indent=1)
    nums = [i["numero"] for i in its]
    print(len(its), "itens;", min(nums), "-", max(nums), "; faltando:",
          sorted(set(range(min(nums), max(nums) + 1)) - set(nums)))
