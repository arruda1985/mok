// Lista os erros do seu histórico (dados/mok.db) que ainda não têm explicação em public/data/bacen-ti/explicacoes.json.
// Use: node tools/erros_sem_explicacao.mjs   (e peça ao Claude para escrever as explicações)
import { DatabaseSync } from 'node:sqlite'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const D = 'public/data/bacen-ti'
const expl = existsSync(`${D}/explicacoes.json`) ? JSON.parse(readFileSync(`${D}/explicacoes.json`)) : {}
const Q = {}
for (const m of readdirSync(`${D}/materias`)) {
  const p = `${D}/materias/${m}/questoes.json`
  if (existsSync(p)) for (const q of JSON.parse(readFileSync(p)).questoes) Q[q.id] = { ...q, materia: m }
}
const db = new DatabaseSync('dados/mok.db', { readOnly: true })
const ultima = {}
for (const t of db.prepare('select qid, resp, correta from tentativas order by ts').all()) ultima[t.qid] = t
const faltam = Object.values(ultima).filter((t) => t.correta === 0 && Q[t.qid] && !expl[t.qid])
console.log(`${faltam.length} erros sem explicação`)
for (const t of faltam) {
  const q = Q[t.qid]
  console.log(`\n## ${q.id} | ${q.materia}/${q.topicos[0].id} | gabarito ${q.gabarito} | marcou ${t.resp}`)
  if (q.textoBase) console.log('[BASE]', q.textoBase)
  console.log(q.enunciado)
  for (const a of q.alternativas ?? []) console.log(`  ${a.letra}) ${a.texto}`)
}
