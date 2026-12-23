import { defineStore } from 'pinia'
import type { Explicacao, Concurso, ConcursoIndice, Edital, Materia, Questao, TeoriaTopico, ProvaInfo } from '../types'

const base = import.meta.env.BASE_URL + 'data/'
const CONCURSO = 'mok.concurso' // concurso escolhido neste navegador

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url)
    if (!r.ok) return null
    return (await r.json()) as T
  } catch {
    return null // 404 do vite dev devolve HTML → JSON inválido → trata como ausente
  }
}

export const useData = defineStore('data', {
  state: () => ({
    pronto: false,
    concursos: [] as ConcursoIndice[],
    concursoId: localStorage.getItem(CONCURSO) ?? 'bacen-ti',
    concurso: null as Concurso | null,
    edital: null as Edital | null,
    provas: [] as ProvaInfo[],
    explicacoes: {} as Record<string, Explicacao>,
    questoes: {} as Record<string, Questao>,
    teoria: {} as Record<string, Record<string, TeoriaTopico>>, // materia → topico → teoria
  }),
  getters: {
    materias(s): (Materia & { conhecimentoId: string; conhecimentoNome: string })[] {
      return (s.edital?.conhecimentos ?? []).flatMap((c) =>
        c.materias.map((m) => ({ ...m, conhecimentoId: c.id, conhecimentoNome: c.nome })))
    },
    listaQuestoes(s): Questao[] { return Object.values(s.questoes) },
    bancaDe(s): (q: Questao) => string {
      const porProva = Object.fromEntries(s.provas.map((p) => [p.id, p.banca]))
      return (q) => porProva[q.prova] ?? ''
    },
  },
  actions: {
    async init() {
      if (this.pronto) return
      this.concursos = (await getJson<{ concursos: ConcursoIndice[] }>(base + 'index.json'))?.concursos ?? []
      if (this.concursos.length && !this.concursos.some((c) => c.id === this.concursoId)) this.concursoId = this.concursos[0].id
      const dir = `${base}${this.concursoId}/`
      this.concurso = await getJson<Concurso>(dir + 'concurso.json')
      this.edital = await getJson<Edital>(dir + 'conhecimentos.json')
      this.provas = (await getJson<ProvaInfo[]>(dir + 'provas.json')) ?? []
      this.explicacoes = (await getJson<Record<string, Explicacao>>(dir + 'explicacoes.json')) ?? {}
      await Promise.all(this.materias.map(async (m) => {
        const q = await getJson<{ questoes: Omit<Questao, 'materiaId'>[] }>(`${dir}materias/${m.id}/questoes.json`)
        q?.questoes.forEach((x) => (this.questoes[x.id] = { ...x, materiaId: m.id }))
        const t = await getJson<{ topicos: TeoriaTopico[] }>(`${dir}materias/${m.id}/teoria.json`)
        if (t) this.teoria[m.id] = Object.fromEntries(t.topicos.map((x) => [x.id, x]))
      }))
      this.pronto = true
    },
    /** Troca o concurso ativo e recarrega os dados. O histórico é um só; cada tela mostra só o do concurso ativo. */
    async trocar(id: string) {
      if (id === this.concursoId) return
      localStorage.setItem(CONCURSO, id)
      this.$patch({ pronto: false, concursoId: id, concurso: null, edital: null, provas: [], explicacoes: {} })
      this.questoes = {}; this.teoria = {}
      await this.init()
    },
    materia(id: string) { return this.materias.find((m) => m.id === id) },
    topicoNome(materiaId: string, topicoId: string) {
      return this.materia(materiaId)?.topicos.find((t) => t.id === topicoId)?.nome ?? topicoId
    },
    questoesDo(materiaId: string, topicoId?: string) {
      return this.listaQuestoes.filter((q) => q.materiaId === materiaId &&
        (!topicoId || q.topicos.some((t) => t.id === topicoId)))
    },
  },
})
