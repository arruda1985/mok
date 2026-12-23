<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { pct } from '../utils/score'
import SoNestaSessao from '../components/SoNestaSessao.vue'
import type { Questao } from '../types'

const data = useData()
const progress = useProgress()
const router = useRouter()

// o histórico guarda todos os concursos; aqui conta só o do concurso ativo
const doConcurso = (qid: string) => qid in data.questoes
const total = computed(() => data.listaQuestoes.filter((q) => q.status === 'ativa').length)
const feitas = computed(() => Object.keys(progress.ultima).filter(doConcurso).length)
const acertos = computed(() => progress.tentativas.filter((t) => t.correta === true && doConcurso(t.qid)).length)
const validas = computed(() => progress.tentativas.filter((t) => t.correta !== null && doConcurso(t.qid)).length)
const nErros = computed(() => Object.values(progress.ultima).filter((t) => t.correta === false && doConcurso(t.qid)).length)
const banca = computed(() => data.concurso?.banca ?? '')
const temBasicos = computed(() => !!data.edital?.conhecimentos.some((c) => c.id === 'basicos'))

const porMateria = computed(() =>
  data.materias.map((m) => {
    const qs = data.questoesDo(m.id).filter((q) => q.status === 'ativa')
    const ts = qs.map((q) => progress.ultima[q.id]).filter(Boolean)
    const ok = ts.filter((t) => t.correta).length
    return { m, banco: qs.length, feitas: ts.length, acerto: pct(ok, ts.length) }
  }))

// incidência: conta também as anuladas (o tema caiu do mesmo jeito)
const area = ref<'ti' | 'basicos'>('ti')
const fgv = computed(() => data.listaQuestoes.filter((q) => data.bancaDe(q) === banca.value &&
  (!temBasicos.value || (data.materia(q.materiaId)?.conhecimentoId === 'basicos') === (area.value === 'basicos'))))
const nProvasFgv = computed(() => new Set(fgv.value.map((q) => q.prova)).size)
const agrupar = ref<'topico' | 'materia'>('topico')
const verTodos = ref(false)
const incidencia = computed(() => {
  const grupos = new Map<string, Questao[]>()
  for (const q of fgv.value) {
    const k = agrupar.value === 'materia' ? q.materiaId : `${q.materiaId}/${q.topicos[0]?.id}`
    grupos.set(k, [...(grupos.get(k) ?? []), q])
  }
  return [...grupos].map(([k, qs]) => {
    const [materia, topico] = k.split('/')
    const nomeMateria = data.materia(materia)?.nome ?? materia
    const ts = qs.map((q) => progress.ultima[q.id]).filter((t) => t && t.correta !== null)
    return {
      k, total: qs.length, provas: new Set(qs.map((q) => q.prova)).size,
      nome: topico ? data.topicoNome(materia, topico) : nomeMateria,
      materia: topico ? nomeMateria : '',
      parte: Math.round((qs.length / fgv.value.length) * 1000) / 10,
      acerto: ts.length ? pct(ts.filter((t) => t.correta).length, ts.length) : null,
      link: { path: '/simulado', query: { materia, ...(topico ? { topico } : {}), banca: banca.value } },
    }
  }).sort((a, b) => b.total - a.total || b.provas - a.provas)
})
const visiveis = computed(() => (verTodos.value ? incidencia.value : incidencia.value.slice(0, 10)))

function rapido() {
  const ativas = data.listaQuestoes.filter((q) => q.status === 'ativa')
  const daBanca = ativas.filter((q) => data.bancaDe(q) === banca.value)
  progress.iniciar(daBanca.length ? `Simulado rápido ${banca.value}` : 'Simulado rápido', 'estudo', daBanca.length ? daBanca : ativas, 10)
  router.push('/sessao')
}
</script>

<template>
  <div class="mb-6">
    <h1 class="text-h4 font-weight-bold">Rumo à aprovação</h1>
    <p class="text-medium-emphasis mt-1">{{ data.concurso?.nome }} · edital {{ data.edital?.edital.status === 'provisorio' ? 'provisório' : data.edital?.edital.status }}</p>
  </div>

  <v-alert v-if="data.edital?.edital.status === 'provisorio'" type="info" variant="tonal" class="mb-6" density="compact"
    text="O edital novo ainda não saiu. O estudo se baseia nas provas que a FGV já aplicou; quando o edital for publicado, cruzamos os tópicos com essa base." />

  <SoNestaSessao />

  <v-row>
    <v-col cols="12" md="8">
      <v-card class="pa-6 h-100">
        <div class="text-h6 mb-1">Praticar</div>
        <div class="text-medium-emphasis mb-4">Monte um simulado por matéria ou tópico, ou comece agora com 10 questões.</div>
        <div class="d-flex flex-wrap ga-3">
          <v-btn color="primary" size="large" prepend-icon="mdi-play-circle-outline" to="/simulado">Fazer simulado</v-btn>
          <v-btn size="large" variant="tonal" prepend-icon="mdi-lightning-bolt-outline" @click="rapido">Rápido (10)</v-btn>
          <v-btn size="large" variant="tonal" prepend-icon="mdi-notebook-edit-outline" to="/erros" :disabled="!nErros">
            Revisar erros ({{ nErros }})
          </v-btn>
        </div>
      </v-card>
    </v-col>
    <v-col cols="12" md="4">
      <v-card class="pa-6 h-100">
        <div class="d-flex justify-space-between mb-3"><span class="text-medium-emphasis">Questões feitas</span><b>{{ feitas }} / {{ total }}</b></div>
        <v-progress-linear :model-value="pct(feitas, total)" rounded height="8" class="mb-5" />
        <div class="d-flex justify-space-between"><span class="text-medium-emphasis">Taxa de acerto</span><b>{{ pct(acertos, validas) }}%</b></div>
      </v-card>
    </v-col>
  </v-row>

  <template v-if="nProvasFgv > 1">
  <div class="d-flex flex-wrap align-center ga-3 mt-8 mb-1">
    <h2 class="text-h6">O que a {{ banca }} mais cobra</h2>
    <v-spacer />
    <v-btn-toggle v-if="temBasicos" v-model="area" mandatory density="compact" color="primary" variant="outlined" divided>
      <v-btn value="ti">TI</v-btn>
      <v-btn value="basicos">Básicas</v-btn>
    </v-btn-toggle>
    <v-btn-toggle v-model="agrupar" mandatory density="compact" color="primary" variant="outlined" divided>
      <v-btn value="topico">Por tópico</v-btn>
      <v-btn value="materia">Por matéria</v-btn>
    </v-btn-toggle>
  </div>
  <p class="text-body-2 text-medium-emphasis mb-3">
    {{ fgv.length }} questões{{ temBasicos ? (area === 'ti' ? ' de TI' : ' das matérias básicas') : '' }} em {{ nProvasFgv }} provas {{ banca }}. Clique para treinar o tema.
  </p>
  <v-card>
    <v-list lines="two">
      <v-list-item v-for="(r, i) in visiveis" :key="r.k" :to="r.link">
        <template #prepend><span class="text-medium-emphasis mr-4" style="width: 24px">{{ i + 1 }}</span></template>
        <v-list-item-title class="font-weight-medium text-wrap">{{ r.nome }}</v-list-item-title>
        <v-list-item-subtitle>
          {{ r.materia ? r.materia + ' · ' : '' }}em {{ r.provas }} de {{ nProvasFgv }} provas
          <span v-if="r.acerto !== null"> · você acerta {{ r.acerto }}%</span>
        </v-list-item-subtitle>
        <v-progress-linear class="mt-2" :model-value="(r.total / incidencia[0].total) * 100" color="primary" rounded height="6" />
        <template #append>
          <div class="text-right ml-4" style="width: 64px"><b>{{ r.total }}</b><div class="text-caption text-medium-emphasis">{{ r.parte.toLocaleString('pt-BR') }}%</div></div>
        </template>
      </v-list-item>
    </v-list>
    <v-card-actions v-if="incidencia.length > 10">
      <v-btn block variant="text" @click="verTodos = !verTodos">{{ verTodos ? 'Mostrar só os 10 primeiros' : `Ver todos (${incidencia.length})` }}</v-btn>
    </v-card-actions>
  </v-card>
  </template>

  <h2 class="text-h6 mt-8 mb-3">Desempenho por matéria</h2>
  <v-card>
    <v-list lines="two">
      <v-list-item v-for="r in porMateria" :key="r.m.id" :to="`/simulado?materia=${r.m.id}`">
        <v-list-item-title class="font-weight-medium">{{ r.m.nome }}</v-list-item-title>
        <v-list-item-subtitle>
          {{ r.banco ? `${r.feitas}/${r.banco} questões feitas` : 'Sem questões ainda' }}
        </v-list-item-subtitle>
        <template #append>
          <div style="width: 160px" class="d-flex align-center ga-3">
            <v-progress-linear :model-value="r.acerto" :color="r.acerto >= 70 ? 'success' : r.acerto >= 50 ? 'warning' : 'error'" rounded height="6" />
            <span class="text-caption" style="width: 36px">{{ r.feitas ? r.acerto + '%' : '—' }}</span>
          </div>
        </template>
      </v-list-item>
    </v-list>
  </v-card>
</template>
