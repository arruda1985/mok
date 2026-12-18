import { defineStore } from 'pinia'
import { useData } from './data'
import { chaveTentativa, type Repositorio } from '../lib/repositorio'
import type { Modo, Questao, Resposta, Sessao, Tentativa } from '../types'
import { pontuar, shuffle } from '../utils/score'

const KEY = 'mok.sessao' // sessionStorage: vale enquanto a aba está aberta
const ANTIGO = 'mok.progresso.v1' // histórico salvo antes das contas; vai para a conta paga
const ler = (s: Storage, k: string) => { try { return JSON.parse(s.getItem(k) ?? '') } catch { return null } }

let repo: Repositorio | null = null // só existe para quem tem conta
const enviados = new Set<string>()
const MARCADAS = 'mok.marcadas' // cache no navegador; com banco local, o banco é a fonte

const unir = <T>(a: T[], b: T[], chave: (x: T) => string) => [...new Map([...a, ...b].map((x) => [chave(x), x])).values()]
const uid = () => Math.random().toString(36).slice(2, 10)

export const useProgress = defineStore('progress', {
  state: () => {
    const s = ler(sessionStorage, KEY)
    return {
      dono: (s?.dono ?? null) as string | null, // conta a que o cache da aba pertence
      erroSync: '',
      tentativas: (s?.tentativas ?? []) as Tentativa[],
      sessoes: (s?.sessoes ?? []) as Sessao[], // encerradas (histórico)
      atual: (s?.atual ?? null) as Sessao | null,
      marcadas: (ler(localStorage, MARCADAS) ?? []) as string[], // questões para revisar depois
    }
  },
  getters: {
    ultima(s): Record<string, Tentativa> {
      const m: Record<string, Tentativa> = {}
      for (const t of s.tentativas) m[t.qid] = t
      return m
    },
  },
  actions: {
    async alternarMarca(qid: string) {
      const on = !this.marcadas.includes(qid)
      this.marcadas = on ? [...this.marcadas, qid] : this.marcadas.filter((x) => x !== qid)
      localStorage.setItem(MARCADAS, JSON.stringify(this.marcadas))
      try { await repo?.marcar?.(qid, on) } catch { this.erroSync = 'Não foi possível gravar a marcação no servidor.' }
    },
    salvar() {
      sessionStorage.setItem(KEY, JSON.stringify({ dono: this.dono, tentativas: this.tentativas, sessoes: this.sessoes, atual: this.atual }))
      this.sincronizar()
    },
    /** Envia o que ainda não foi gravado; o que falhar é tentado de novo na próxima vez. */
    async sincronizar() {
      if (!repo) return
      const t = this.tentativas.filter((x) => !enviados.has(chaveTentativa(x)))
      const s = this.sessoes.filter((x) => !enviados.has(x.id))
      if (!t.length && !s.length) return
      try {
        await repo.enviar(t, s)
        t.forEach((x) => enviados.add(chaveTentativa(x))); s.forEach((x) => enviados.add(x.id))
        this.erroSync = ''
      } catch {
        this.erroSync = 'Sem conexão com o servidor: o histórico será enviado depois.'
      }
    },
    /** Plano ativo: junta o que está no banco com o que foi feito nesta aba (e antes das contas). */
    async ligar(userId: string, r: Repositorio) {
      if (this.dono && this.dono !== userId) this.sair()
      let remoto
      try { remoto = await r.carregar() } catch { this.erroSync = 'Não foi possível carregar seu histórico.'; return }
      const antigo = ler(localStorage, ANTIGO)
      repo = r
      if (r.carregarMarcadas) {
        try {
          const remotas = await r.carregarMarcadas()
          for (const q of this.marcadas) if (!remotas.includes(q)) r.marcar?.(q, true).catch(() => {})
          this.marcadas = [...new Set([...remotas, ...this.marcadas])]
          localStorage.setItem(MARCADAS, JSON.stringify(this.marcadas))
        } catch { /* mantém o cache do navegador */ }
      }
      this.dono = userId
      enviados.clear()
      remoto.tentativas.forEach((x) => enviados.add(chaveTentativa(x))); remoto.sessoes.forEach((x) => enviados.add(x.id))
      this.tentativas = unir(unir(remoto.tentativas, antigo?.tentativas ?? [], chaveTentativa), this.tentativas, chaveTentativa).sort((a, b) => a.ts - b.ts)
      this.sessoes = unir(unir(remoto.sessoes, antigo?.sessoes ?? [], (x) => x.id), this.sessoes, (x) => x.id).sort((a, b) => b.inicio - a.inicio)
      this.salvar()
      await this.sincronizar()
      if (antigo && !this.erroSync) localStorage.removeItem(ANTIGO)
    },
    desligar() { repo = null; enviados.clear() },
    /** Saiu da conta: nada dela fica nesta aba. */
    sair() {
      this.desligar()
      this.dono = null; this.tentativas = []; this.sessoes = []; this.atual = null; this.erroSync = ''
      sessionStorage.removeItem(KEY)
    },

    /** Cria uma sessão a partir de uma lista de questões já filtrada. */
    iniciar(titulo: string, modo: Modo, qs: Questao[], quantidade: number, embaralhar = true) {
      const ids = (embaralhar ? shuffle(qs) : [...qs]).slice(0, quantidade).map((q) => q.id)
      this.atual = { id: uid(), modo, titulo, questoes: ids, respostas: {}, indice: 0, inicio: Date.now(), fim: null }
      this.salvar()
    },
    registrar(qid: string, resp: Resposta) {
      const q = useData().questoes[qid]; if (!q || !this.atual) return
      const correta = resp === null || q.status === 'anulada' ? null : resp === q.gabarito
      this.tentativas.push({ qid, resp, correta, ts: Date.now(), sessao: this.atual.id })
    },
    responder(qid: string, resp: Resposta) {
      const s = this.atual; if (!s) return
      if (s.modo === 'estudo') {
        if (qid in s.respostas) return // travado após responder
        s.respostas[qid] = resp
        this.registrar(qid, resp)
      } else {
        s.respostas[qid] = s.respostas[qid] === resp ? null : resp // alterna/desmarca
      }
      this.salvar()
    },
    ir(i: number) { if (this.atual) { this.atual.indice = Math.max(0, Math.min(i, this.atual.questoes.length - 1)); this.salvar() } },
    encerrar() {
      const s = this.atual; if (!s) return
      if (s.modo === 'prova') for (const qid of s.questoes) if (s.respostas[qid]) this.registrar(qid, s.respostas[qid])
      s.fim = Date.now()
      this.sessoes.unshift(s)
      this.atual = null
      this.salvar()
      return s.id
    },
    descartar() { this.atual = null; this.salvar() },
    sessao(id: string) { return this.sessoes.find((s) => s.id === id) ?? null },

    exportar() { return JSON.stringify({ versao: 1, tentativas: this.tentativas, sessoes: this.sessoes }, null, 1) },
    importar(txt: string) {
      const d = JSON.parse(txt)
      if (!Array.isArray(d.tentativas) || !Array.isArray(d.sessoes)) throw new Error('Arquivo inválido')
      this.tentativas = unir(this.tentativas, d.tentativas as Tentativa[], chaveTentativa).sort((a, b) => a.ts - b.ts)
      this.sessoes = unir(this.sessoes, d.sessoes as Sessao[], (x) => x.id).sort((a, b) => b.inicio - a.inicio)
      this.salvar()
    },
    async limpar() {
      try { await repo?.apagar() } catch { this.erroSync = 'Não foi possível apagar no servidor.'; return }
      enviados.clear(); localStorage.removeItem(ANTIGO)
      this.tentativas = []; this.sessoes = []; this.atual = null; this.salvar()
    },
  },
})

export { pontuar }
