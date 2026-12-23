<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { fmtTempo } from '../utils/score'
import QuestaoCard from '../components/QuestaoCard.vue'
import { composta } from '../utils/formato'

const data = useData()
const progress = useProgress()
const router = useRouter()
const confirmar = ref(false)
const agora = ref(Date.now())
let timer: number
onMounted(() => {
  if (!progress.atual) router.replace('/simulado')
  timer = window.setInterval(() => (agora.value = Date.now()), 1000)
  window.addEventListener('keydown', tecla)
})
onBeforeUnmount(() => { clearInterval(timer); window.removeEventListener('keydown', tecla) })

const s = computed(() => progress.atual!)
const q = computed(() => data.questoes[s.value.questoes[s.value.indice]])
const resposta = computed(() => s.value.respostas[q.value.id])
const estudo = computed(() => s.value.modo === 'estudo')
const respondidas = computed(() => s.value.questoes.filter((id) => s.value.respostas[id]).length)
const travada = computed(() => estudo.value && q.value.id in s.value.respostas)
const ultima = computed(() => s.value.indice === s.value.questoes.length - 1)

function responder(r: string) { progress.responder(q.value.id, r) }
function prox() { ultima.value ? (confirmar.value = true) : progress.ir(s.value.indice + 1) }
function finalizar() {
  const id = progress.encerrar()
  confirmar.value = false
  if (id) router.replace(`/resultado/${id}`)
}
function sair() { progress.descartar(); router.replace('/') }

function tecla(e: KeyboardEvent) {
  if (confirmar.value || !progress.atual) return
  if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select, .v-field')) return
  const letras = !composta(q.value.tipo)
  if (letras && (e.key === 'c' || e.key === 'C')) responder('C')
  else if (letras && (e.key === 'e' || e.key === 'E')) responder('E')
  else if (e.key === 'ArrowRight' || e.key === 'Enter') prox()
  else if (e.key === 'ArrowLeft') progress.ir(s.value.indice - 1)
}
</script>

<template>
  <div v-if="progress.atual && q">
    <div class="d-flex align-center mb-3 ga-3">
      <div class="text-subtitle-1 font-weight-medium">{{ s.titulo }}</div>
      <v-chip size="small" label :color="estudo ? 'primary' : 'warning'" variant="tonal">{{ estudo ? 'Estudo' : 'Prova' }}</v-chip>
      <v-spacer />
      <span class="text-body-2 text-medium-emphasis"><v-icon icon="mdi-timer-outline" size="small" /> {{ fmtTempo(agora - s.inicio) }}</span>
      <v-btn size="small" variant="text" color="error" @click="sair">Sair</v-btn>
    </div>

    <v-progress-linear :model-value="(respondidas / s.questoes.length) * 100" rounded height="6" class="mb-1" />
    <div class="text-caption text-medium-emphasis mb-4">Questão {{ s.indice + 1 }} de {{ s.questoes.length }} · {{ respondidas }} respondidas</div>

    <QuestaoCard :q="q" :resposta="resposta" :revelar="estudo && !!travada" :travada="travada" :confirmar="estudo" @responder="responder" />

    <div class="d-flex align-center mt-5 ga-2">
      <v-btn variant="text" prepend-icon="mdi-chevron-left" :disabled="s.indice === 0" @click="progress.ir(s.indice - 1)">Anterior</v-btn>
      <v-spacer />
      <span class="text-caption text-medium-emphasis d-none d-sm-inline">{{ composta(q.tipo) ? 'Atalhos: ← →' : 'Atalhos: C · E · ← →' }}</span>
      <v-btn v-if="!estudo && !ultima" variant="text" @click="confirmar = true">Finalizar</v-btn>
      <v-btn color="primary" :append-icon="ultima ? 'mdi-flag-checkered' : 'mdi-chevron-right'"
        :variant="estudo && !travada ? 'tonal' : 'flat'" @click="prox">
        {{ ultima ? 'Finalizar' : estudo && !travada ? 'Pular' : 'Próxima' }}
      </v-btn>
    </div>

    <div v-if="!estudo" class="d-flex flex-wrap ga-2 mt-6">
      <v-btn v-for="(id, i) in s.questoes" :key="id" size="small" icon :variant="i === s.indice ? 'flat' : 'tonal'"
        :color="s.respostas[id] ? 'primary' : undefined" @click="progress.ir(i)">{{ i + 1 }}</v-btn>
    </div>

    <v-dialog v-model="confirmar" max-width="420">
      <v-card class="pa-5">
        <div class="text-h6 mb-2">Finalizar simulado?</div>
        <p class="text-medium-emphasis mb-4">
          {{ respondidas }} de {{ s.questoes.length }} respondidas.
          <span v-if="respondidas < s.questoes.length">As demais contam como em branco (0 pontos).</span>
        </p>
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" @click="confirmar = false">Voltar</v-btn>
          <v-btn color="primary" @click="finalizar">Finalizar</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>
