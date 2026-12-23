import type { useData } from '../stores/data'
import type { useProgress } from '../stores/progress'
import type { Questao } from '../types'
import { rotulo } from './formato'

const gab = (l: string | null | undefined, q: Questao) => rotulo(q, l)

/** Documento Markdown com os erros pendentes, agrupados por matéria e tema. */
export function docErros(data: ReturnType<typeof useData>, progress: ReturnType<typeof useProgress>, erradas: Questao[]) {
  const grupos = new Map<string, Map<string, Questao[]>>()
  for (const q of erradas) {
    const m = grupos.get(q.materiaId) ?? new Map<string, Questao[]>()
    const t = q.topicos[0]?.id ?? ''
    m.set(t, [...(m.get(t) ?? []), q])
    grupos.set(q.materiaId, m)
  }
  const total = (m: Map<string, Questao[]>) => [...m.values()].reduce((n, qs) => n + qs.length, 0)
  const ordenados = [...grupos].sort((a, b) => total(b[1]) - total(a[1]))

  const l = [`# Meus erros — ${new Date().toLocaleDateString('pt-BR')}`, '', `${erradas.length} questões pendentes.`, '']
  for (const [id, m] of ordenados) l.push(`- ${data.materia(id)?.nome ?? id}: ${total(m)}`)
  for (const [materia, temas] of ordenados) {
    l.push('', `## ${data.materia(materia)?.nome ?? materia}`)
    for (const [topico, qs] of [...temas].sort((a, b) => b[1].length - a[1].length)) {
      l.push('', `### ${data.topicoNome(materia, topico)}`)
      const resumo = data.teoria[materia]?.[topico]?.resumo
      if (resumo) l.push('', `> ${resumo}`)
      qs.forEach((q, i) => {
        const e = data.explicacoes[q.id]
        const resp = progress.ultima[q.id]?.resp
        l.push('', `#### Erro ${i + 1}`, '')
        if (q.textoBase) l.push(q.textoBase, '')
        l.push(q.enunciado, '')
        for (const it of q.itens ?? []) l.push(`${it.letra}. ${it.texto}`)
        if (q.itens?.length) l.push('')
        for (const a of q.alternativas ?? []) l.push(`- **${a.letra})** ${a.texto}`)
        l.push('', `**Você marcou:** ${gab(resp, q)} · **Certa:** ${gab(q.gabarito, q)}`)
        if (e) {
          l.push('', `**Regra:** ${e.regra}`, '', `**Por que a certa está certa:** ${e.certa}`)
          if (resp && e.alternativas[resp]) l.push('', `**Por que a sua enganou:** ${e.alternativas[resp]}`)
        } else if (q.comentario) l.push('', `**Comentário:** ${q.comentario}`)
      })
    }
  }
  return l.join('\n') + '\n'
}

export function baixar(nome: string, texto: string) {
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/markdown;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
