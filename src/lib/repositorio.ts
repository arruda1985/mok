import type { Sessao, Tentativa } from '../types'
import { supabase } from './supabase'

/** Onde o histórico do usuário com conta é guardado. enviar() é idempotente. */
export interface Repositorio {
  carregar(): Promise<{ tentativas: Tentativa[]; sessoes: Sessao[] }>
  enviar(tentativas: Tentativa[], sessoes: Sessao[]): Promise<void>
  apagar(): Promise<void>
  /** Opcional: marcações "revisar depois". Sem isso, ficam só neste navegador. */
  carregarMarcadas?(): Promise<string[]>
  marcar?(qid: string, marcada: boolean): Promise<void>
}

export const chaveTentativa = (t: Tentativa) => `${t.sessao}|${t.qid}|${t.ts}`

async function todas(tabela: 'tentativas' | 'sessoes') {
  const db = await supabase()
  const linhas: any[] = []
  for (let i = 0; ; i += 1000) { // o PostgREST devolve no máximo 1000 por vez
    const { data, error } = await db.from(tabela).select('*').order(tabela === 'sessoes' ? 'id' : 'ts').range(i, i + 999)
    if (error) throw error
    linhas.push(...data)
    if (data.length < 1000) return linhas
  }
}

export const repoSupabase: Repositorio = {
  async carregar() {
    const [t, s] = await Promise.all([todas('tentativas'), todas('sessoes')])
    return {
      tentativas: t.map(({ qid, resp, correta, ts, sessao }) => ({ qid, resp, correta, ts: Number(ts), sessao })),
      sessoes: s.map((x) => x.dados as Sessao),
    }
  },
  async enviar(tentativas, sessoes) {
    const db = await supabase()
    if (tentativas.length) {
      const { error } = await db.from('tentativas').upsert(tentativas, { onConflict: 'user_id,sessao,qid,ts', ignoreDuplicates: true })
      if (error) throw error
    }
    if (sessoes.length) {
      const { error } = await db.from('sessoes').upsert(sessoes.map((s) => ({ id: s.id, dados: s })), { onConflict: 'user_id,id', ignoreDuplicates: true })
      if (error) throw error
    }
  },
  async apagar() {
    const db = await supabase()
    for (const [tabela, coluna] of [['tentativas', 'qid'], ['sessoes', 'id']]) {
      const { error } = await db.from(tabela).delete().neq(coluna, '')
      if (error) throw error
    }
  },
}

/** Histórico em arquivo SQLite no computador do usuário (server/api.mjs). */
export const repoLocal: Repositorio = {
  async carregar() {
    const r = await fetch('/api/historico')
    if (!r.ok) throw new Error('falha ao ler o histórico')
    return r.json()
  },
  async enviar(tentativas, sessoes) {
    const r = await fetch('/api/historico', { method: 'POST', headers: { 'content-type': 'application/json', 'x-mok': '1' }, body: JSON.stringify({ tentativas, sessoes }) })
    if (!r.ok) throw new Error('falha ao gravar o histórico')
  },
  async carregarMarcadas() {
    const r = await fetch('/api/marcadas')
    if (!r.ok) throw new Error('falha ao ler as marcações')
    return (await r.json()).qids
  },
  async marcar(qid, marcada) {
    const r = await fetch('/api/marcadas', { method: 'POST', headers: { 'content-type': 'application/json', 'x-mok': '1' }, body: JSON.stringify({ qid, marcada }) })
    if (!r.ok) throw new Error('falha ao gravar a marcação')
  },
  async apagar() {
    const r = await fetch('/api/historico', { method: 'DELETE', headers: { 'x-mok': '1' } })
    if (!r.ok) throw new Error('falha ao apagar o histórico')
  },
}

const DEMO = 'mok.demo.historico'
const lerDemo = () => { try { return JSON.parse(localStorage.getItem(DEMO) ?? '') } catch { return { tentativas: [], sessoes: [] } } }
export const repoDemo: Repositorio = {
  async carregar() { return lerDemo() },
  async enviar(tentativas, sessoes) {
    const d = lerDemo()
    const t = new Map<string, Tentativa>([...d.tentativas, ...tentativas].map((x) => [chaveTentativa(x), x]))
    const s = new Map<string, Sessao>([...d.sessoes, ...sessoes].map((x) => [x.id, x]))
    localStorage.setItem(DEMO, JSON.stringify({ tentativas: [...t.values()], sessoes: [...s.values()] }))
  },
  async apagar() { localStorage.removeItem(DEMO) },
}
