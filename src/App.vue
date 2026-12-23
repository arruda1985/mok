<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useTheme, useDisplay } from 'vuetify'
import { useData } from './stores/data'
import { useProgress } from './stores/progress'
import { useConta } from './stores/conta'
import { useRouter } from 'vue-router'

const data = useData()
const progress = useProgress()
const theme = useTheme()
const { mdAndUp } = useDisplay()
const drawer = ref(mdAndUp.value)

const conta = useConta()
const router = useRouter()
onMounted(() => { data.init(); conta.init() })

async function sair() {
  await router.push('/')
  await conta.sair()
}

function toggleTema() {
  const novo = theme.global.name.value === 'dark' ? 'light' : 'dark'
  theme.change(novo)
  localStorage.setItem('mok.tema', novo)
}

const itensLivres = [
  { to: '/', icon: 'mdi-view-dashboard-outline', t: 'Painel' },
  { to: '/simulado', icon: 'mdi-play-circle-outline', t: 'Fazer simulado' },
  { to: '/estudar', icon: 'mdi-book-open-page-variant-outline', t: 'Edital e teoria' },
  { to: '/erros', icon: 'mdi-notebook-edit-outline', t: 'Caderno de erros' },
]
// dependem do histórico guardado: só com conta
const itensConta = [
  { to: '/revisar', icon: 'mdi-bookmark-outline', t: 'Para revisar' },
  { to: '/quiz', icon: 'mdi-cards-outline', t: 'Quiz dos meus erros' },
  { to: '/guia', icon: 'mdi-lightbulb-on-outline', t: 'Guia dos meus erros' },
  { to: '/historico', icon: 'mdi-history', t: 'Histórico' },
  { to: '/desempenho', icon: 'mdi-chart-bar', t: 'Meu desempenho' },
]
const itensFim = [
  { to: '/config', icon: 'mdi-cog-outline', t: 'Configurações' },
]
const bloqueado = computed(() => !conta.guarda)
const titulo = computed(() => {
  const c = data.concurso; if (!c) return ''
  return c.bancaReferencia ? `Próxima banca: ${c.banca} · base de questões: ${c.bancaReferencia}` : `${c.orgao} · ${c.banca}`
})
async function trocarConcurso(id: string) {
  await data.trocar(id)
  if (router.currentRoute.value.path !== '/') router.push('/')
}
const destino = (to: string) => (bloqueado.value ? { path: '/entrar', query: { voltar: to } } : to)
</script>

<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" :permanent="mdAndUp" :width="300" border="e" elevation="0">
      <div class="pa-5 pb-3">
        <div class="text-h6 font-weight-bold">Gabba</div>
        <v-select v-if="data.concursos.length > 1" :model-value="data.concursoId" :items="data.concursos" item-title="nome" item-value="id"
          density="compact" variant="outlined" hide-details class="mt-2" label="Concurso / certificação" :disabled="!!progress.atual"
          :hint="progress.atual ? 'Termine ou descarte o simulado em andamento para trocar' : ''" :persistent-hint="!!progress.atual"
          @update:model-value="trocarConcurso" />
        <div v-else class="text-caption text-medium-emphasis">{{ data.concurso?.nome ?? 'Carregando…' }}</div>
      </div>
      <v-list nav density="comfortable" color="primary">
        <v-list-item v-for="i in itensLivres" :key="i.to" :to="i.to" :prepend-icon="i.icon" :title="i.t" rounded="lg" />
        <v-list-subheader class="mt-2">{{ bloqueado ? 'Precisa de conta (grátis)' : 'Meu histórico' }}</v-list-subheader>
        <v-list-item v-for="i in itensConta" :key="i.to" :to="destino(i.to)" :prepend-icon="i.icon" :title="i.t" rounded="lg"
          :append-icon="bloqueado ? 'mdi-lock-outline' : undefined" :active="bloqueado ? false : undefined" :class="{ bloqueado }" />
        <v-divider class="my-2" />
        <v-list-item v-for="i in itensFim" :key="i.to" :to="i.to" :prepend-icon="i.icon" :title="i.t" rounded="lg" />
      </v-list>
      <template #append>
        <div class="pa-3">
          <v-card v-if="bloqueado" variant="tonal" color="primary" class="pa-3 mb-2">
            <div class="text-body-2 mb-2">Entre na sua conta (é grátis) para <strong>guardar seu histórico</strong> e liberar os itens com cadeado.</div>
            <v-btn block color="primary" size="small" to="/entrar">Entrar ou criar conta</v-btn>
          </v-card>
          <div v-if="conta.local" class="text-caption mb-2 d-flex align-center ga-1" :class="progress.erroSync ? 'text-error' : 'text-medium-emphasis'">
            <v-icon :icon="progress.erroSync ? 'mdi-alert-circle-outline' : 'mdi-content-save-check-outline'" size="16" />
            {{ progress.erroSync ? 'Histórico não gravado' : 'Histórico salvo neste computador' }}
          </div>
          <v-btn v-if="progress.atual" block color="primary" variant="tonal" prepend-icon="mdi-play" to="/sessao">
            Continuar simulado
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <v-app-bar flat border="b" density="comfortable">
      <v-app-bar-nav-icon v-if="!mdAndUp" @click="drawer = !drawer" />
      <v-app-bar-title class="text-body-1 font-weight-medium">
        {{ titulo }}
      </v-app-bar-title>
      <v-btn v-if="!conta.local && !conta.logado" variant="tonal" color="primary" class="mr-1" to="/entrar">Entrar</v-btn>
      <v-menu v-else-if="!conta.local">
        <template #activator="{ props }">
          <v-btn v-bind="props" icon="mdi-account-circle-outline" variant="text" aria-label="Minha conta" />
        </template>
        <v-list min-width="240">
          <v-list-item :title="conta.email" subtitle="Histórico salvo na sua conta" />
          <v-divider />
          <v-list-item to="/desempenho" prepend-icon="mdi-chart-bar" title="Meu desempenho" />
          <v-list-item prepend-icon="mdi-logout" title="Sair" @click="sair" />
        </v-list>
      </v-menu>
      <v-btn icon="mdi-theme-light-dark" variant="text" @click="toggleTema" aria-label="Alternar tema" />
    </v-app-bar>

    <v-main>
      <v-container class="py-6" style="max-width: 1100px">
        <v-progress-linear v-if="!data.pronto || !conta.pronto" indeterminate />
        <router-view v-else />
        <p class="text-caption text-medium-emphasis text-center mt-10">
          Gabba é um material de estudo independente, sem vínculo com as bancas ou os órgãos citados.
          Banca, órgão e ano identificam a origem de cada questão; comentários e teoria são próprios.
        </p>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.bloqueado { opacity: 0.65; }
</style>
