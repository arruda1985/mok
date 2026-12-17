import json,glob
P='public/data/bacen-ti/explicacoes.json'
d=json.load(open(P));ini=len(d)
ids=set()
import glob
for m in glob.glob('public/data/bacen-ti/materias/*/questoes.json'):
    for q in json.load(open(m))['questoes']: ids.add(q['id'])
for f in sorted(glob.glob('fontes/explicacoes/*.json')):
    for k,v in json.load(open(f)).items():
        assert k in ids,(f,k)
        assert v.get('regra') and v.get('certa') and isinstance(v.get('alternativas'),dict),(f,k)
        if k not in d: d[k]=v
json.dump(d,open(P,'w'),ensure_ascii=False,indent=1)
print(ini,'->',len(d))
