import { defineStore } from 'pinia'
import { configurado, demo, supabase } from '../lib/supabase'
import { repoDemo, repoLocal, repoSupabase } from '../lib/repositorio'
import { useProgress } from './progress'
import settings from '../../supabase/functions/_shared/app.settings.json'

const DEMO = 'mok.demo.conta'
export const planos = settings.planos
export const destaque = settings.destaque

export const useConta = defineStore('conta', {
  state: () => ({ local: false, pronto: false, userId: null as string | null, email: '', validoAte: null as number | null, erro: '' }),
  getters: {
    logado: (s) => !!s.userId,
    pago: (s) => s.local || (!!s.validoAte && s.validoAte > Date.now()),
  },
  actions: {
    async init() {
      // servidor local do histórico (server/api.mjs): uso pessoal, sem login nem pagamento
      try {
        const r = await fetch('/api/ping')
        this.local = r.ok && (await r.json()).ok === true
      } catch { this.local = false }
      if (this.local) {
        await useProgress().ligar('local', repoLocal)
      } else if (configurado) {
        const db = await supabase()
        const { data } = await db.auth.getSession()
        await this.aplicar(data.session?.user ?? null)
        // setTimeout: o supabase-js trava se outra chamada dele rodar dentro do callback
        db.auth.onAuthStateChange((_e, s) => setTimeout(() => {
          if ((s?.user.id ?? null) !== this.userId) this.aplicar(s?.user ?? null)
        }))
      } else if (demo) {
        const d = JSON.parse(localStorage.getItem(DEMO) ?? 'null')
        if (d) Object.assign(this, d)
        await this.ligarHistorico()
      }
      this.pronto = true
    },
    async aplicar(user: { id: string; email?: string } | null) {
      const saiu = !!this.userId && !user
      this.userId = user?.id ?? null
      this.email = user?.email ?? ''
      this.validoAte = null
      if (saiu) return useProgress().sair()
      if (user) await this.atualizarPlano()
    },
    async atualizarPlano() {
      if (configurado && this.userId) {
        const { data, error } = await (await supabase()).from('perfis').select('valido_ate').maybeSingle()
        this.erro = error ? 'Não foi possível consultar seu plano.' : ''
        this.validoAte = data ? Date.parse(data.valido_ate) : null
      }
      await this.ligarHistorico()
    },
    async ligarHistorico() {
      if (this.local) return
      if (!this.pago) return useProgress().desligar()
      await useProgress().ligar(this.userId!, demo ? repoDemo : repoSupabase)
    },
    async entrar(email: string, senha: string, criar: boolean) {
      if (demo) return this.gravarDemo({ userId: 'demo', email, validoAte: null })
      const db = await supabase()
      const { data, error } = criar
        ? await db.auth.signUp({ email, password: senha, options: { emailRedirectTo: location.origin + location.pathname } })
        : await db.auth.signInWithPassword({ email, password: senha })
      if (error) throw error
      if (data.session) await this.aplicar(data.session.user)
      return !!data.session // false: falta confirmar o e-mail
    },
    async sair() {
      if (demo) { await this.gravarDemo({ userId: null, email: '', validoAte: null }); return useProgress().sair() }
      await (await supabase()).auth.signOut()
      await this.aplicar(null)
    },
    /** Redireciona para o Stripe. Na demonstração, só simula a compra. */
    async comprar(planoId: string) {
      const p = planos.find((x) => x.id === planoId)!
      if (demo) {
        const fim = new Date(Math.max(this.validoAte ?? 0, Date.now()))
        fim.setMonth(fim.getMonth() + p.meses)
        await this.gravarDemo({ userId: this.userId, email: this.email, validoAte: fim.getTime() })
        return true
      }
      const { data, error } = await (await supabase()).functions.invoke('criar-checkout', { body: { plano: planoId } })
      if (error || !data?.url) throw new Error('Não foi possível iniciar o pagamento.')
      location.href = data.url
      return false
    },
    async gravarDemo(d: { userId: string | null; email: string; validoAte: number | null }) {
      Object.assign(this, d)
      localStorage.setItem(DEMO, JSON.stringify(d))
      await this.ligarHistorico()
      return true
    },
  },
})
