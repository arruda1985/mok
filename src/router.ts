import { watch } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { useConta } from './stores/conta'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    { path: '/simulado', name: 'setup', component: () => import('./views/SetupView.vue') },
    { path: '/sessao', name: 'sessao', component: () => import('./views/SessaoView.vue') },
    { path: '/resultado/:id', name: 'resultado', component: () => import('./views/ResultadoView.vue') },
    { path: '/estudar', name: 'estudar', component: () => import('./views/EstudarView.vue') },
    { path: '/teoria/:materia/:topico', name: 'teoria', component: () => import('./views/TeoriaView.vue') },
    { path: '/revisar', name: 'revisar', meta: { conta: true }, component: () => import('./views/RevisarView.vue') },
    { path: '/quiz', name: 'quiz', meta: { conta: true }, component: () => import('./views/QuizView.vue') },
    { path: '/guia', name: 'guia', meta: { conta: true }, component: () => import('./views/GuiaView.vue') },
    { path: '/erros', name: 'erros', component: () => import('./views/ErrosView.vue') },
    { path: '/historico', name: 'historico', meta: { conta: true }, component: () => import('./views/HistoricoView.vue') },
    { path: '/desempenho', name: 'desempenho', meta: { conta: true }, component: () => import('./views/DesempenhoView.vue') },
    { path: '/apoiar', name: 'apoiar', component: () => import('./views/ApoioView.vue') },
    { path: '/entrar', name: 'entrar', component: () => import('./views/EntrarView.vue') },
    { path: '/config', name: 'config', component: () => import('./views/ConfigView.vue') },
  ],
})

// Áreas que dependem do histórico guardado: só com conta (ou no modo local do servidor pessoal).
router.beforeEach(async (to) => {
  if (!to.meta.conta) return true
  const conta = useConta()
  if (!conta.pronto) await new Promise<void>((ok) => { const parar = watch(() => conta.pronto, (v) => { if (v) { parar(); ok() } }) })
  return conta.guarda ? true : { path: '/entrar', query: { voltar: to.fullPath } }
})
