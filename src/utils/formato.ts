import type { Questao, TipoQuestao } from '../types'

/** Tipos em que a resposta é montada em várias partes (precisa de "Confirmar" no modo estudo). */
export const composta = (t: TipoQuestao) => t === 'multipla-resposta' || t === 'sim-nao' || t === 'sequencia' || t === 'associacao'

/** Tamanho esperado da resposta: quantas letras/marcações compõem uma resposta completa. */
export const tamanhoResposta = (q: Questao) => (q.gabarito ?? '').length

export const rotuloTipo: Record<TipoQuestao, string> = {
  'certo-errado': 'Certo ou errado',
  'multipla-escolha': 'Escolha uma',
  'multipla-resposta': 'Escolha várias',
  'sim-nao': 'Sim ou não',
  sequencia: 'Sequência',
  associacao: 'Associação',
}

/** Texto legível de uma resposta ou gabarito ("Certo", "A, C", "1 Sim · 2 Não", "C → A → B"...). */
export function rotulo(q: Questao, r: string | null | undefined): string {
  if (!r) return '—'
  switch (q.tipo) {
    case 'certo-errado': return r === 'C' ? 'Certo' : r === 'E' ? 'Errado' : r
    case 'multipla-resposta': return [...r].join(', ')
    case 'sequencia': return [...r].map((c) => q.alternativas?.find((a) => a.letra === c)?.texto ?? c).join(' → ')
    case 'sim-nao': return [...r].map((c, i) => `${q.itens?.[i]?.letra ?? i + 1} ${c === 'S' ? 'Sim' : c === 'N' ? 'Não' : '—'}`).join(' · ')
    case 'associacao': return [...r].map((c, i) => `${q.itens?.[i]?.letra ?? i + 1} → ${q.alternativas?.find((a) => a.letra === c)?.texto ?? '?'}`).join(' · ')
    default: return r
  }
}
