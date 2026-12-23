export interface Topico { id: string; nome: string }
export interface Materia { id: string; nome: string; itensNaProva?: number; topicos: Topico[] }
export interface Conhecimento { id: string; nome: string; cargos: string[]; materias: Materia[] }
export interface Edital { edital: { versao: string; status: string; fonte: string }; cargos: { id: string; nome: string }[]; conhecimentos: Conhecimento[] }
export interface Concurso {
  id: string; nome: string; orgao: string; banca: string; bancaReferencia?: string
  pontuacao: Record<string, { acerto: number; erro: number; branco: number }>
  /** simulado "no formato da prova": sorteio proporcional por grupos de matérias */
  proporcao?: { titulo: string; descricao: string; banca?: string; tamanhos: number[]; grupos: { materias: string[]; peso: number }[] }
  /** nota convertida para uma escala (ex.: Microsoft 0–1000, aprovação 700) */
  escala?: { maximo: number; aprovacao: number; aviso?: string }
}
export interface ConcursoIndice { id: string; nome: string; banca: string; status?: string }

/**
 * Tipos de questão. O gabarito (e a resposta) é sempre uma string, para caber no histórico:
 * - certo-errado: "C" | "E"
 * - multipla-escolha: uma letra ("B")
 * - multipla-resposta: letras certas em ordem alfabética ("AC"); a quantidade pedida = tamanho do gabarito
 * - sim-nao: um "S"/"N" por item de `itens`, na ordem ("SNS")
 * - sequencia: letras das `alternativas` na ordem correta ("CADB"); alternativas que sobram são distratores
 * - associacao: para cada item de `itens`, a letra da alternativa associada ("BACD")
 */
export type TipoQuestao = 'certo-errado' | 'multipla-escolha' | 'multipla-resposta' | 'sim-nao' | 'sequencia' | 'associacao'
export interface Questao {
  id: string; prova: string; numero: number
  topicos: { id: string; confianca: number }[]
  tipo: TipoQuestao
  comando: string | null; enunciado: string
  alternativas: { letra: string; texto: string }[] | null
  /** afirmações (sim-nao) ou itens a associar (associacao) */
  itens?: { letra: string; texto: string }[] | null
  referencias?: string[]
  gabarito: string | null; comentario: string | null
  status: 'ativa' | 'anulada' | 'desatualizada'
  justificativaAnulacao?: string | null
  textoBase?: string | null
  materiaId: string
}
export interface ProvaInfo { id: string; banca: string; orgao: string; ano: number; cargo: string; formato: string }
export interface TeoriaTopico {
  id: string; status?: 'rascunho' | 'revisado'; resumo?: string; conteudo?: string
  pontosCobrados?: string[]; pegadinhas?: string[]; fontes?: { titulo: string; url: string }[]
  incidencia?: { questoesHistoricas: number; percentualMateria: number }
}

export interface Explicacao {
  regra: string // a frase para fixar
  certa: string // por que a certa está certa
  alternativas: Record<string, string> // por que cada errada engana
  confianca?: 'media' // gabarito ou convenção discutível
}
export type Resposta = string | null
export interface Tentativa { qid: string; resp: Resposta; correta: boolean | null; ts: number; sessao: string }
export type Modo = 'estudo' | 'prova'
export interface Sessao {
  id: string; modo: Modo; titulo: string; questoes: string[]; respostas: Record<string, Resposta>
  indice: number; inicio: number; fim: number | null
}
