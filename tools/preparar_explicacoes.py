import json,glob,os
BASE='public/data/bacen-ti'
ja=set(json.load(open(f'{BASE}/explicacoes.json')))
TI=['bancos-dados','ciencia-dados','seguranca-informacao','engenharia-software','infraestrutura-ti','gestao-ti','redes-computadores','contratacoes-ti','governo-transformacao-digital','analise-negocios']
import sys
mats=sys.argv[1:] or TI
n=0
for m in mats:
    qs=[q for q in json.load(open(f'{BASE}/materias/{m}/questoes.json'))['questoes'] if q.get('status')!='anulada' and q['id'] not in ja]
    for i in range(0,len(qs),70):
        ch=qs[i:i+70]
        out=[{k:q.get(k) for k in('id','topicos','comando','enunciado','textoBase','alternativas','gabarito','comentario')} for q in ch]
        p=f'fontes/explicacoes/entrada/{m}-{i//70+1}.json'
        json.dump(out,open(p,'w'),ensure_ascii=False,indent=1);n+=1;print(p,len(ch))
