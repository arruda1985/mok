import type { Concurso, Questao, Resposta } from '../types'

export interface Placar { acertos: number; erros: number; brancos: number; anuladas: number; nota: number; total: number }

/** Aplica a regra de pontuação da banca (ex.: Cebraspe C/E: +1 / −0,5 / 0). Itens anulados não contam. */
export function pontuar(qs: Questao[], respostas: Record<string, Resposta>, concurso: Concurso | null): Placar {
  const p: Placar = { acertos: 0, erros: 0, brancos: 0, anuladas: 0, nota: 0, total: qs.length }
  for (const q of qs) {
    const regra = concurso?.pontuacao[q.tipo] ?? { acerto: 1, erro: 0, branco: 0 }
    if (q.status === 'anulada') { p.anuladas++; continue }
    const r = respostas[q.id]
    if (!r) { p.brancos++; p.nota += regra.branco }
    else if (r === q.gabarito) { p.acertos++; p.nota += regra.acerto }
    else { p.erros++; p.nota += regra.erro }
  }
  return p
}

export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
export const fmtTempo = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60
  return (h ? `${h}:${String(m).padStart(2, '0')}` : `${m}`) + `:${String(x).padStart(2, '0')}`
}

export const shuffle = <T>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
