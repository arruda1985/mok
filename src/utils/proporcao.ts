import type { Questao } from '../types'
import { shuffle } from './score'

// Os grupos e pesos vêm de `proporcao` no concurso.json de cada pacote.
export type Grupo = { materias: string[]; peso: number }

/** Sorteia `n` questões na proporção dos grupos, priorizando as ainda não respondidas. */
export function sortearProporcional(qs: Questao[], n: number, respondida: (q: Questao) => boolean, grupos: Grupo[]): Questao[] {
  const total = grupos.reduce((s, g) => s + g.peso, 0)
  // arredondamento por maiores restos, para somar exatamente n
  const cotas = grupos.map((g) => ({ g, exata: (n * g.peso) / total, n: Math.floor((n * g.peso) / total) }))
  let falta = n - cotas.reduce((s, c) => s + c.n, 0)
  for (const c of [...cotas].sort((a, b) => (b.exata - b.n) - (a.exata - a.n))) if (falta-- > 0) c.n++
  return shuffle(cotas.flatMap((c) => {
    const pool = shuffle(qs.filter((q) => c.g.materias.includes(q.materiaId)))
    return pool.sort((a, b) => Number(respondida(a)) - Number(respondida(b))).slice(0, c.n)
  }))
}
