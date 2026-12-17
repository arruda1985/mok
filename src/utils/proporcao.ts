import type { Questao } from '../types'
import { shuffle } from './score'

// Parte específica de TI, BCB 2024 (Cebraspe), 70 itens. Trocar quando sair o edital novo.
// Redes entra junto com Infraestrutura.
export const BACEN_2024 = [
  { materias: ['engenharia-software'], peso: 24 },
  { materias: ['infraestrutura-ti', 'redes-computadores'], peso: 17 },
  { materias: ['ciencia-dados'], peso: 14 },
  { materias: ['seguranca-informacao'], peso: 7 },
  { materias: ['bancos-dados'], peso: 4 },
  { materias: ['gestao-ti'], peso: 4 },
]

/** Sorteia `n` questões na proporção acima, priorizando as ainda não respondidas. */
export function sortearProporcional(qs: Questao[], n: number, respondida: (q: Questao) => boolean): Questao[] {
  const total = BACEN_2024.reduce((s, g) => s + g.peso, 0)
  // arredondamento por maiores restos, para somar exatamente n
  const cotas = BACEN_2024.map((g) => ({ g, exata: (n * g.peso) / total, n: Math.floor((n * g.peso) / total) }))
  let falta = n - cotas.reduce((s, c) => s + c.n, 0)
  for (const c of [...cotas].sort((a, b) => (b.exata - b.n) - (a.exata - a.n))) if (falta-- > 0) c.n++
  return shuffle(cotas.flatMap((c) => {
    const pool = shuffle(qs.filter((q) => c.g.materias.includes(q.materiaId)))
    return pool.sort((a, b) => Number(respondida(a)) - Number(respondida(b))).slice(0, c.n)
  }))
}
