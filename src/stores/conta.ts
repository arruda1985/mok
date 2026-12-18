import { defineStore } from 'pinia'
import { configurado, demo, supabase } from '../lib/supabase'
import { repoDemo, repoLocal, repoSupabase } from '../lib/repositorio'
import { useProgress } from './progress'

const DEMO = 'mok.demo.conta'

export const useConta = defineStore('conta', {
  state: () => ({ local: false, pronto: false, userId: null as string | null, email: '' }),
  getters: {
    logado: (s) => !!s.userId,
    /** O histórico fica guardado (no banco local ou na conta). Sem conta, só nesta aba. */
    guarda: (s) => s.local || !!s.userId,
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
      if (saiu) return useProgress().sair()
      await this.ligarHistorico()
    },
    async ligarHistorico() {
      if (this.local) return
      if (!this.guarda) return useProgress().desligar()
      await useProgress().ligar(this.userId!, demo ? repoDemo : repoSupabase)
    },
    async entrar(email: string, senha: string, criar: boolean) {
      if (demo) return this.gravarDemo({ userId: 'demo', email })
      const db = await supabase()
      const { data, error } = criar
        ? await db.auth.signUp({ email, password: senha, options: { emailRedirectTo: location.origin + location.pathname } })
        : await db.auth.signInWithPassword({ email, password: senha })
      if (error) throw error
      if (data.session) await this.aplicar(data.session.user)
      return !!data.session // false: falta confirmar o e-mail
    },
    /** Reenvia o e-mail de confirmação da conta recém-criada. */
    async reenviar(email: string) {
      if (demo) return
      const { error } = await (await supabase()).auth.resend({ type: 'signup', email, options: { emailRedirectTo: location.origin + location.pathname } })
      if (error) throw error
    },
    async sair() {
      if (demo) { await this.gravarDemo({ userId: null, email: '' }); return useProgress().sair() }
      await (await supabase()).auth.signOut()
      await this.aplicar(null)
    },
    async gravarDemo(d: { userId: string | null; email: string }) {
      Object.assign(this, d)
      localStorage.setItem(DEMO, JSON.stringify(d))
      await this.ligarHistorico()
      return true
    },
  },
})
