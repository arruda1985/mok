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

const itensBase = [
  { to: '/', icon: 'mdi-view-dashboard-outline', t: 'Painel' },
  { to: '/simulado', icon: 'mdi-play-circle-outline', t: 'Fazer simulado' },
  { to: '/estudar', icon: 'mdi-book-open-page-variant-outline', t: 'Edital e teoria' },
  { to: '/erros', icon: 'mdi-notebook-edit-outline', t: 'Caderno de erros' },
  { to: '/revisar', icon: 'mdi-bookmark-outline', t: 'Para revisar' },
  { to: '/quiz', icon: 'mdi-cards-outline', t: 'Quiz dos meus erros' },
  { to: '/guia', icon: 'mdi-lightbulb-on-outline', t: 'Guia dos meus erros' },
  { to: '/historico', icon: 'mdi-history', t: 'Histórico' },
  { to: '/desempenho', icon: 'mdi-chart-bar', t: 'Meu desempenho' },
  { to: '/config', icon: 'mdi-cog-outline', t: 'Configurações' },
]
const itens = computed(() => (conta.local ? itensBase : [...itensBase.slice(0, -1), { to: '/planos', icon: 'mdi-star-outline', t: 'Planos' }, itensBase[itensBase.length - 1]]))
</script>

<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" :permanent="mdAndUp" border="e" elevation="0">
      <div class="pa-5 pb-3">
        <div class="text-h6 font-weight-bold">Mok</div>
        <div class="text-caption text-medium-emphasis">{{ data.concurso?.nome ?? 'Carregando…' }}</div>
      </div>
      <v-list nav density="comfortable" color="primary">
        <v-list-item v-for="i in itens" :key="i.to" :to="i.to" :prepend-icon="i.icon" :title="i.t" rounded="lg" />
      </v-list>
      <template #append>
        <div class="pa-3">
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
        {{ data.concurso ? `Próxima banca: ${data.concurso.banca} · base de questões: ${data.concurso.bancaReferencia ?? ''}` : '' }}
      </v-app-bar-title>
      <v-btn v-if="!conta.local && !conta.logado" variant="tonal" color="primary" class="mr-1" to="/entrar">Entrar</v-btn>
      <v-menu v-else-if="!conta.local">
        <template #activator="{ props }">
          <v-btn v-bind="props" icon="mdi-account-circle-outline" variant="text" aria-label="Minha conta" />
        </template>
        <v-list min-width="240">
          <v-list-item :title="conta.email" :subtitle="conta.pago ? 'Plano até ' + new Date(conta.validoAte!).toLocaleDateString('pt-BR') : 'Plano grátis'" />
          <v-divider />
          <v-list-item to="/desempenho" prepend-icon="mdi-chart-bar" title="Meu desempenho" />
          <v-list-item to="/planos" prepend-icon="mdi-star-outline" title="Planos" />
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
          Mok é um material de estudo independente, sem vínculo com as bancas ou os órgãos citados.
          Banca, órgão e ano identificam a origem de cada questão; comentários e teoria são próprios.
        </p>
      </v-container>
    </v-main>
  </v-app>
</template>
