#!/usr/bin/env python3
"""Extrai questões de múltipla escolha (A–E) de uma prova da FGV em PDF (2 colunas).
Saída: JSON bruto [{numero, secao, enunciado, alternativas:[{letra,texto}]}].

Uso: extrair_prova_fgv.py PROVA.pdf SAIDA.json
"""
import json, re, subprocess, sys

def txt(pdf, p, x):
    return subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), "-x", str(x), "-y", "0", "-W", "298", "-H", "842", "-layout", pdf, "-"],
                          capture_output=True, text=True, check=True).stdout.split("\n")

def paginas(pdf):
    o = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True, check=True).stdout
    return int(re.search(r"Pages:\s+(\d+)", o).group(1))

RUIDO = re.compile(r"PÁGINA\s+\d+|FGV CONHECIMENTO|^\s*(TRIBUNAL|SECRETARIA|CONCURSO PÚBLICO)\b|^\s*[A-ZÇÃÕÉ\s\-–()]+ – (MANHÃ|TARDE)\b")
def CAIXA_ALTA(l):
    """Rodapé/cabeçalho de página cortado ao meio pelo corte de coluna (maiúsculas + palavras típicas do rodapé)."""
    s = l.strip()
    if s.startswith('(') or re.match(r'^[IVX]+\.\s', s): return False
    return (not any(c.islower() for c in s)) and bool(re.search(r"INFORM|MANHÃ|TARDE|ANALISTA|ÁREA|TRIBUNAL|SECRETARIA|CONHECIMENTO|PÁGINA|TIPO ", s))

SECAO = re.compile(r"^(Conhecimentos (Gerais|Específicos|Especificos)|Língua Portuguesa|Direito [A-Za-zÀ-ú ]+|Raciocínio Lógico[A-Za-zÀ-ú ]*|[A-Z][A-Za-zÀ-ú ,/\-]{3,60})$")
NUM = re.compile(r"^\s*(\d{1,3})\s*$")
ALT = re.compile(r"^\s*\(([A-E])\)\s*(.*)$")

CODIGO = re.compile(r"^(create|select|grant|revoke|insert|update|delete|from|where)\b", re.I)
ITEM_LISTA = re.compile(r"^(Está correto|Assinale|Sobre essas|Com base|É correto)|^(I{1,3}|IV|V|VI)\.\s|^\d+\.\s|^\(\s*\)|^[•\-]\s")

def reflow(texto):
    """Junta linhas quebradas pela largura da coluna; mantém quebras em itens (I., II., 1.) e em blocos de código/SQL."""
    ls = texto.split("\n")
    if any(CODIGO.match(l.strip()) for l in ls): return texto
    out = []
    for l in ls:
        if not out or ITEM_LISTA.match(l.strip()): out.append(l.strip())
        else: out[-1] += " " + l.strip()
    return "\n".join(re.sub(r"\s{2,}", " ", o) for o in out)

def parse(pdf, ini=2):
    linhas = []
    for p in range(ini, paginas(pdf) + 1):
        for x in (0, 297):
            col = [l.rstrip() for l in txt(pdf, p, x) if l.strip() and not RUIDO.search(l) and not CAIXA_ALTA(l)]
            m = min((len(l) - len(l.lstrip()) for l in col), default=0)
            linhas += [l[m:] for l in col]
    qs, cur, alt, secao = [], None, None, None
    for l in linhas:
        n = NUM.match(l)
        if n and (cur is None or alt is not None or True) and int(n.group(1)) <= 120 and (not qs or int(n.group(1)) == qs[-1]["numero"] + 1 or cur is None):
            cur = {"numero": int(n.group(1)), "secao": secao, "enunciado": [], "alternativas": []}; qs.append(cur); alt = None; continue
        if cur is None: continue
        a = ALT.match(l)
        if a:
            alt = {"letra": a.group(1), "texto": a.group(2).strip()}; cur["alternativas"].append(alt); continue
        if alt is not None and cur["alternativas"] and len(cur["alternativas"]) == 5 and not l.startswith(" ") and SECAO.match(l.strip()) and not l.strip().endswith((".", ";", ",", ")")) and len(l.strip()) < 45:
            secao = l.strip(); cur = None; alt = None; continue  # cabeçalho de seção entre questões
        if alt is not None: alt["texto"] += " " + l.strip()
        else: cur["enunciado"].append(l.strip())
    for q in qs:
        q["enunciado"] = reflow("\n".join(q["enunciado"]).strip())
        for a in q["alternativas"]: a["texto"] = re.sub(r"\s{2,}", " ", a["texto"]).strip()
    return qs

if __name__ == "__main__":
    qs = parse(sys.argv[1]); json.dump(qs, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
    nums = [q["numero"] for q in qs]
    print(len(qs), "questões;", min(nums), "-", max(nums), "; faltando:", sorted(set(range(min(nums), max(nums) + 1)) - set(nums)),
          "; sem 5 alternativas:", [q["numero"] for q in qs if len(q["alternativas"]) != 5])
