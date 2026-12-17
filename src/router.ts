import { createRouter, createWebHashHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
    { path: '/simulado', name: 'setup', component: () => import('./views/SetupView.vue') },
    { path: '/sessao', name: 'sessao', component: () => import('./views/SessaoView.vue') },
    { path: '/resultado/:id', name: 'resultado', component: () => import('./views/ResultadoView.vue') },
    { path: '/estudar', name: 'estudar', component: () => import('./views/EstudarView.vue') },
    { path: '/teoria/:materia/:topico', name: 'teoria', component: () => import('./views/TeoriaView.vue') },
    { path: '/revisar', name: 'revisar', component: () => import('./views/RevisarView.vue') },
    { path: '/quiz', name: 'quiz', component: () => import('./views/QuizView.vue') },
    { path: '/guia', name: 'guia', component: () => import('./views/GuiaView.vue') },
    { path: '/erros', name: 'erros', component: () => import('./views/ErrosView.vue') },
    { path: '/historico', name: 'historico', component: () => import('./views/HistoricoView.vue') },
    { path: '/desempenho', name: 'desempenho', component: () => import('./views/DesempenhoView.vue') },
    { path: '/planos', name: 'planos', component: () => import('./views/PlanosView.vue') },
    { path: '/entrar', name: 'entrar', component: () => import('./views/EntrarView.vue') },
    { path: '/config', name: 'config', component: () => import('./views/ConfigView.vue') },
  ],
})
