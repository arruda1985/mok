// Confere um pacote de concurso em public/data/<id>/ antes de publicar.
// Uso: node tools/validar_pacote.mjs [id ...]   (sem argumentos: todos do index.json)
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', 'public/data')
const ler = (p) => JSON.parse(readFileSync(p, 'utf8'))
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ler(join(DATA, 'index.json')).concursos.map((c) => c.id)
const TIPOS = ['certo-errado', 'multipla-escolha', 'multipla-resposta', 'sim-nao', 'sequencia', 'associacao']

let falhou = false
for (const id of ids) {
  const dir = join(DATA, id)
  const erros = []
  const concurso = ler(join(dir, 'concurso.json'))
  const edital = ler(join(dir, 'conhecimentos.json'))
  const provas = new Set(ler(join(dir, 'provas.json')).map((p) => p.id))
  const vistos = new Set()
  const tipos = {}
  let total = 0
  for (const m of edital.conhecimentos.flatMap((c) => c.materias)) {
    const arq = join(dir, 'materias', m.id, 'questoes.json')
    if (!existsSync(arq)) continue
    const topicos = new Set(m.topicos.map((t) => t.id))
    for (const q of ler(arq).questoes) {
      total++
      const at = `${m.id}/${q.id}`
      const e = (msg) => erros.push(`${at}: ${msg}`)
      if (vistos.has(q.id)) e('id duplicado'); vistos.add(q.id)
      if (!provas.has(q.prova)) e(`prova "${q.prova}" não está em provas.json`)
      for (const t of q.topicos ?? []) if (!topicos.has(t.id)) e(`tópico "${t.id}" não existe na matéria`)
      if (!q.topicos?.length) e('sem tópico')
      if (!q.enunciado) e('sem enunciado')
      if (!TIPOS.includes(q.tipo)) { e(`tipo "${q.tipo}" inválido`); continue }
      tipos[q.tipo] = (tipos[q.tipo] ?? 0) + 1
      if (!concurso.pontuacao?.[q.tipo]) e(`concurso.json sem regra de pontuação para "${q.tipo}"`)
      const g = q.gabarito
      if (q.status === 'anulada' && g == null) continue
      if (typeof g !== 'string' || !g) { e('sem gabarito'); continue }
      if (g.length > 50) e('gabarito com mais de 50 caracteres (não cabe no histórico)')
      const letras = new Set((q.alternativas ?? []).map((a) => a.letra))
      const nItens = q.itens?.length ?? 0
      switch (q.tipo) {
        case 'certo-errado': if (!['C', 'E'].includes(g)) e('gabarito deve ser C ou E'); break
        case 'multipla-escolha': if (!letras.has(g)) e(`gabarito "${g}" não está nas alternativas`); break
        case 'multipla-resposta':
          if ([...g].some((l) => !letras.has(l))) e(`gabarito "${g}" tem letra fora das alternativas`)
          if ([...g].sort().join('') !== g) e('gabarito deve estar em ordem alfabética')
          if (new Set(g).size !== g.length) e('gabarito com letra repetida')
          if (g.length < 2 || g.length >= letras.size) e('escolha várias precisa de 2+ certas e ao menos uma errada')
          break
        case 'sim-nao':
          if (!nItens) e('sem itens')
          if (g.length !== nItens || /[^SN]/.test(g)) e('gabarito deve ter um S/N por item')
          break
        case 'sequencia':
          if ([...g].some((l) => !letras.has(l))) e(`gabarito "${g}" tem letra fora das alternativas`)
          if (new Set(g).size !== g.length) e('gabarito com letra repetida')
          break
        case 'associacao':
          if (!nItens) e('sem itens')
          if (g.length !== nItens) e('gabarito deve ter uma letra por item')
          if ([...g].some((l) => !letras.has(l))) e(`gabarito "${g}" tem letra fora das alternativas`)
          break
      }
    }
  }
  if (erros.length) { falhou = true; console.error(`✘ ${id} (${erros.length} problemas)\n  ` + erros.slice(0, 40).join('\n  ')) }
  else console.log(`✔ ${id}: ${total} questões`, tipos)
}
process.exit(falhou ? 1 : 0)
