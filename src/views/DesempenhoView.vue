<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { pct } from '../utils/score'
import QuestaoCard from '../components/QuestaoCard.vue'
import SoNestaSessao from '../components/SoNestaSessao.vue'
import type { Tentativa } from '../types'

const data = useData()
const progress = useProgress()

// anuladas não têm certo/errado: ficam fora das contas
const validas = computed(() => progress.tentativas.filter((t) => t.correta !== null && data.questoes[t.qid]))
const resolvidas = computed(() => Object.values(progress.ultima).filter((t) => data.questoes[t.qid]))
const acertos = computed(() => validas.value.filter((t) => t.correta).length)

const agrupar = ref<'materia' | 'topico'>('materia')
const grupos = computed(() => {
  const g = new Map<string, Tentativa[]>()
  for (const t of validas.value) {
    const q = data.questoes[t.qid]
    const k = agrupar.value === 'materia' ? q.materiaId : `${q.materiaId}/${q.topicos[0]?.id}`
    g.set(k, [...(g.get(k) ?? []), t])
  }
  return [...g].map(([k, ts]) => {
    const [materia, topico] = k.split('/')
    const ok = ts.filter((t) => t.correta).length
    return {
      k, ok, erros: ts.length - ok, taxa: pct(ok, ts.length),
      nome: topico ? data.topicoNome(materia, topico) : data.materia(materia)?.nome,
      materia: topico ? data.materia(materia)?.nome : '',
      link: { path: '/simulado', query: { materia, ...(topico ? { topico } : {}), banca: '' } },
    }
  }).sort((a, b) => a.taxa - b.taxa || b.erros - a.erros)
})

const filtro = ref<'todas' | 'certas' | 'erradas'>('todas')
const pagina = ref(1)
const POR_PAGINA = 15
const lista = computed(() => resolvidas.value
  .filter((t) => filtro.value === 'todas' || t.correta === (filtro.value === 'certas'))
  .sort((a, b) => b.ts - a.ts))
const visiveis = computed(() => lista.value.slice((pagina.value - 1) * POR_PAGINA, pagina.value * POR_PAGINA))
watch(filtro, () => (pagina.value = 1))
const vezes = (qid: string) => {
  const ts = validas.value.filter((t) => t.qid === qid)
  return ts.length ? `${ts.filter((t) => t.correta).length}/${ts.length} acertos` : 'anulada'
}
const cor = (taxa: number) => (taxa >= 70 ? 'success' : taxa >= 50 ? 'warning' : 'error')
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-1">Meu desempenho</h1>
  <p class="text-medium-emphasis mb-6">Onde você acerta, onde erra e tudo o que já resolveu.</p>

  <SoNestaSessao />

    <v-alert v-if="progress.erroSync" type="warning" variant="tonal" class="mb-4" :text="progress.erroSync" />
    <v-row>
      <v-col v-for="[rotulo, valor] in [['Questões resolvidas', resolvidas.length], ['Respostas dadas', validas.length], ['Taxa de acerto', pct(acertos, validas.length) + '%'], ['Simulados', progress.sessoes.length]]"
        :key="rotulo" cols="6" md="3">
        <v-card class="pa-4"><div class="text-caption text-medium-emphasis">{{ rotulo }}</div><div class="numero">{{ valor }}</div></v-card>
      </v-col>
    </v-row>

    <v-card v-if="!resolvidas.length" class="pa-8 text-center text-medium-emphasis mt-4">
      Responda algumas questões para ver suas estatísticas.
      <div class="mt-4"><v-btn color="primary" to="/simulado">Fazer simulado</v-btn></div>
    </v-card>
    <template v-else>
      <div class="d-flex flex-wrap align-center ga-3 mt-8 mb-3">
        <h2 class="text-h6">Pontos fracos primeiro</h2>
        <v-spacer />
        <v-btn-toggle v-model="agrupar" mandatory density="compact" color="primary" variant="outlined" divided>
          <v-btn value="materia">Por matéria</v-btn>
          <v-btn value="topico">Por tópico</v-btn>
        </v-btn-toggle>
      </div>
      <v-card>
        <v-list lines="two">
          <v-list-item v-for="g in grupos" :key="g.k" :to="g.link">
            <v-list-item-title class="font-weight-medium text-wrap">{{ g.nome }}</v-list-item-title>
            <v-list-item-subtitle>{{ g.materia ? g.materia + ' · ' : '' }}{{ g.ok }} certas · {{ g.erros }} erradas</v-list-item-subtitle>
            <v-progress-linear class="mt-2" :model-value="g.taxa" :color="cor(g.taxa)" rounded height="6" />
            <template #append><b class="ml-4 text-right" style="width: 48px">{{ g.taxa }}%</b></template>
          </v-list-item>
        </v-list>
      </v-card>

      <div class="d-flex flex-wrap align-center ga-3 mt-8 mb-3">
        <h2 class="text-h6">Questões que você já resolveu</h2>
        <v-spacer />
        <v-btn-toggle v-model="filtro" mandatory density="compact" color="primary" variant="outlined" divided>
          <v-btn value="todas">Todas</v-btn>
          <v-btn value="certas">Acertei</v-btn>
          <v-btn value="erradas">Errei</v-btn>
        </v-btn-toggle>
      </div>
      <p class="text-caption text-medium-emphasis mb-2">{{ lista.length }} questões · vale a sua última resposta.</p>
      <v-expansion-panels variant="accordion">
        <v-expansion-panel v-for="t in visiveis" :key="t.qid">
          <v-expansion-panel-title>
            <v-icon :icon="t.correta === null ? 'mdi-minus-circle-outline' : t.correta ? 'mdi-check-circle' : 'mdi-close-circle'"
              :color="t.correta === null ? 'warning' : t.correta ? 'success' : 'error'" class="mr-3" />
            <span class="text-truncate">{{ data.questoes[t.qid].enunciado.slice(0, 100) }}…</span>
            <span class="text-caption text-medium-emphasis ml-auto pl-3 text-no-wrap">{{ vezes(t.qid) }}</span>
          </v-expansion-panel-title>
          <v-expansion-panel-text><QuestaoCard :q="data.questoes[t.qid]" :resposta="t.resp" revelar travada /></v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
      <v-pagination v-if="lista.length > POR_PAGINA" v-model="pagina" :length="Math.ceil(lista.length / POR_PAGINA)" :total-visible="5" class="mt-4" />
    </template>
</template>

<style scoped>
.numero { font-size: 2rem; font-weight: 700; }
</style>
