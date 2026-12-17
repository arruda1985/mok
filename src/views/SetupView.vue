<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import type { Modo, Questao } from '../types'

import { sortearProporcional } from '../utils/proporcao'

const data = useData()
const progress = useProgress()
const route = useRoute()
const router = useRouter()

const key = (m: string, t: string) => `${m}/${t}`
const sel = reactive(new Set<string>())
const modo = ref<Modo>('estudo')
const filtro = ref<'todas' | 'novas' | 'erradas' | 'marcadas'>('todas')
const incluirAnuladas = ref(false)
const banca = ref('FGV') // '' = todas
const bancas = computed(() => [
  ...[...new Set(data.provas.map((p) => p.banca))].sort((a) => (a === 'FGV' ? -1 : 1)).map((b) => ({ title: b === 'FGV' ? 'FGV (próxima banca)' : b, value: b })),
  { title: 'Todas as bancas', value: '' },
])
const daBanca = (q: Questao) => !banca.value || data.bancaDe(q) === banca.value
const embaralhar = ref(true)
const quantidade = ref(10)

// Pré-seleção via URL: ?materia=x&topico=y&filtro=erradas
function preselecionar() {
  const qm = route.query.materia as string | undefined
  const qt = route.query.topico as string | undefined
  if (route.query.filtro) filtro.value = route.query.filtro as any
  // erros podem ser de qualquer banca
  banca.value = (route.query.banca as string | undefined) ?? (route.query.filtro ? '' : 'FGV')
  if (!qm && !route.query.filtro) return
  sel.clear()
  for (const m of data.materias) for (const t of m.topicos) {
    if ((qm && m.id === qm && (!qt || t.id === qt)) || (route.query.filtro && !qm)) sel.add(key(m.id, t.id))
  }
}
preselecionar()
watch(() => route.query, preselecionar)

const candidatas = computed(() =>
  data.listaQuestoes.filter((q) => {
    if (!daBanca(q)) return false
    if (!incluirAnuladas.value && q.status !== 'ativa') return false
    if (!q.topicos.some((t) => sel.has(key(q.materiaId, t.id)))) return false
    const u = progress.ultima[q.id]
    if (filtro.value === 'novas') return !u
    if (filtro.value === 'erradas') return u?.correta === false
    if (filtro.value === 'marcadas') return progress.marcadas.includes(q.id)
    return true
  }))

const contagem = (m: string, t?: string) => data.questoesDo(m, t).filter((q) => q.status === 'ativa' && daBanca(q)).length
const tocou = ref(false)
watch(candidatas, (c) => {
  quantidade.value = tocou.value ? Math.max(1, Math.min(quantidade.value, c.length)) : Math.max(1, Math.min(10, c.length))
}, { immediate: true })

function materiaState(mid: string) {
  const ts = data.materia(mid)!.topicos.filter((t) => contagem(mid, t.id))
  const n = ts.filter((t) => sel.has(key(mid, t.id))).length
  return { all: ts.length > 0 && n === ts.length, some: n > 0 && n < ts.length }
}
function toggleMateria(mid: string, on: boolean | null) {
  for (const t of data.materia(mid)!.topicos) if (contagem(mid, t.id)) on ? sel.add(key(mid, t.id)) : sel.delete(key(mid, t.id))
}
function toggleTopico(mid: string, tid: string, on: boolean | null) { on ? sel.add(key(mid, tid)) : sel.delete(key(mid, tid)) }
function todos(on: boolean) { for (const m of data.materias) toggleMateria(m.id, on) }

const tamanho = ref(20)
function iniciarBacen() {
  const pool = data.listaQuestoes.filter((q) => q.status === 'ativa' && data.bancaDe(q) === 'FGV')
  const qs = sortearProporcional(pool, tamanho.value, (q) => !!progress.ultima[q.id])
  progress.iniciar('Simulado — proporção BACEN 2024', modo.value, qs, qs.length, false)
  router.push('/sessao')
}
function iniciar() {
  const nomes = [...new Set(candidatas.value.map((q) => data.materia(q.materiaId)!.nome))]
  const titulo = nomes.length === 1 ? nomes[0] : `${nomes.length} matérias`
  progress.iniciar(`Simulado — ${titulo}`, modo.value, candidatas.value, quantidade.value, embaralhar.value)
  router.push('/sessao')
}
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-1">Fazer simulado</h1>
  <p class="text-medium-emphasis mb-6">De que tema você quer treinar?</p>

  <v-card class="pa-5 mb-6" variant="tonal" color="primary">
    <div class="d-flex flex-wrap align-center ga-4">
      <div class="flex-grow-1">
        <div class="text-subtitle-1 font-weight-medium">Proporção BACEN 2024</div>
        <div class="text-body-2">Questões FGV de TI: Eng. Software 34%, Infra e redes 24%, Ciência de Dados 20%, Segurança 10%, Banco de Dados 6%, Gestão 6%. Não inclui básicas. Usa o modo (Estudo/Prova) escolhido abaixo.</div>
      </div>
      <v-btn-toggle v-model="tamanho" mandatory density="compact" variant="outlined" divided>
        <v-btn :value="20">20</v-btn><v-btn :value="35">35</v-btn><v-btn :value="70">70</v-btn>
      </v-btn-toggle>
      <v-btn color="primary" variant="flat" prepend-icon="mdi-play" @click="iniciarBacen">Começar</v-btn>
    </div>
  </v-card>

  <v-row>
    <v-col cols="12" md="7">
      <div class="d-flex align-center mb-2">
        <div class="text-subtitle-1 font-weight-medium">Temas</div>
        <v-spacer />
        <v-btn size="small" variant="text" @click="todos(true)">Todos</v-btn>
        <v-btn size="small" variant="text" @click="todos(false)">Nenhum</v-btn>
      </div>

      <v-expansion-panels variant="accordion" multiple>
        <template v-for="c in data.edital?.conhecimentos" :key="c.id">
          <div class="text-overline text-medium-emphasis mt-4 mb-1 w-100">{{ c.nome }}</div>
          <v-expansion-panel v-for="m in c.materias" :key="m.id" :disabled="!contagem(m.id)">
            <v-expansion-panel-title>
              <v-checkbox-btn :model-value="materiaState(m.id).all" :indeterminate="materiaState(m.id).some"
                :disabled="!contagem(m.id)" class="flex-grow-0 mr-2" @click.stop @update:model-value="toggleMateria(m.id, $event)" />
              <span class="font-weight-medium">{{ m.nome }}</span>
              <v-chip class="ml-3" size="x-small" label>{{ contagem(m.id) }} questões</v-chip>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <v-checkbox v-for="t in m.topicos" :key="t.id" :model-value="sel.has(key(m.id, t.id))"
                :disabled="!contagem(m.id, t.id)" density="compact" hide-details
                @update:model-value="toggleTopico(m.id, t.id, $event)">
                <template #label>{{ t.nome }} <span class="text-caption text-medium-emphasis ml-2">{{ contagem(m.id, t.id) }}</span></template>
              </v-checkbox>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </template>
      </v-expansion-panels>
      <p class="text-caption text-medium-emphasis mt-3">Temas sem questões na banca escolhida aparecem desabilitados.</p>
    </v-col>

    <v-col cols="12" md="5">
      <v-card class="pa-5 position-sticky" style="top: 80px">
        <div class="text-subtitle-1 font-weight-medium mb-3">Configuração</div>
        <v-btn-toggle v-model="modo" mandatory color="primary" variant="outlined" divided class="mb-1 w-100">
          <v-btn value="estudo" class="flex-grow-1">Estudo</v-btn>
          <v-btn value="prova" class="flex-grow-1">Prova</v-btn>
        </v-btn-toggle>
        <div class="text-caption text-medium-emphasis mb-5">
          {{ modo === 'estudo' ? 'Gabarito e comentário logo após cada resposta.' : 'Gabarito só no final, como na prova real (com nota C/E).' }}
        </div>

        <v-select v-model="banca" label="Banca" :items="bancas" />
        <v-select v-model="filtro" label="Quais questões" :items="[
          { title: 'Todas', value: 'todas' }, { title: 'Ainda não respondidas', value: 'novas' }, { title: 'As que errei', value: 'erradas' }, { title: 'Marcadas para revisar', value: 'marcadas' }]" />

        <div class="d-flex justify-space-between text-body-2 mb-1">
          <span>Quantidade</span><b>{{ candidatas.length ? quantidade : 0 }} <span class="text-medium-emphasis">de {{ candidatas.length }}</span></b>
        </div>
        <v-slider v-model="quantidade" @update:model-value="tocou = true" :min="1" :max="Math.max(1, candidatas.length)" :step="1" :disabled="!candidatas.length" hide-details class="mb-2" />

        <v-switch v-model="embaralhar" label="Embaralhar" density="compact" hide-details color="primary" />
        <v-switch v-model="incluirAnuladas" label="Incluir itens anulados" density="compact" hide-details color="primary" class="mb-4" />

        <v-btn block size="large" color="primary" :disabled="!candidatas.length" prepend-icon="mdi-play" @click="iniciar">
          Começar ({{ candidatas.length ? quantidade : 0 }})
        </v-btn>
      </v-card>
    </v-col>
  </v-row>
</template>
