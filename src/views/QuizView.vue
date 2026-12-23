<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { shuffle } from '../utils/score'

interface Cartao { id: string; q: string; p: string; o: string[]; porque: string }

const data = useData()
const progress = useProgress()

const cartoes = ref<Cartao[]>([])
fetch(`${import.meta.env.BASE_URL}data/${data.concursoId}/quiz.json`).then((r) => r.json()).then((d) => (cartoes.value = d)).catch(() => (cartoes.value = []))

// nível de cada cartão neste aparelho: errou volta a 0, acertou sobe
const CHAVE = 'mok.quiz'
const nivel = ref<Record<string, number>>(JSON.parse(localStorage.getItem(CHAVE) ?? '{}'))

const erradas = computed(() => data.listaQuestoes.filter((q) => progress.ultima[q.id]?.correta === false))
const meus = computed(() => {
  const ids = new Set(erradas.value.map((q) => q.id))
  return cartoes.value.filter((c) => ids.has(c.q))
})
const semCartao = computed(() => {
  const com = new Set(cartoes.value.map((c) => c.q))
  return erradas.value.filter((q) => !com.has(q.id)).length
})
const materias = computed(() => {
  const g = new Map<string, Cartao[]>()
  for (const c of meus.value) {
    const m = data.questoes[c.q].materiaId
    g.set(m, [...(g.get(m) ?? []), c])
  }
  return [...g].map(([id, cs]) => ({ id, nome: data.materia(id)?.nome, cs })).sort((a, b) => b.cs.length - a.cs.length)
})

const aba = ref<'erros' | 'todos'>('erros')
const todasMaterias = computed(() => {
  const g = new Map<string, Cartao[]>()
  for (const c of cartoes.value) {
    const m = data.questoes[c.q]?.materiaId
    if (m) g.set(m, [...(g.get(m) ?? []), c])
  }
  return [...g].map(([id, cs]) => ({ id, nome: data.materia(id)?.nome, cs })).sort((a, b) => b.cs.length - a.cs.length)
})
const lista = computed(() => (aba.value === 'erros' ? materias.value : todasMaterias.value))
const tudo = computed(() => (aba.value === 'erros' ? meus.value : cartoes.value))

const fila = ref<Cartao[]>([])
const total = ref(0)
const acertos = ref(0)
const escolha = ref<string | null>(null)
const opcoes = ref<string[]>([])
const jogando = ref(false)

const atual = computed(() => fila.value[0])

function mostrar() {
  escolha.value = null
  if (atual.value) opcoes.value = shuffle(atual.value.o)
}
function comecar(cs: Cartao[]) {
  // os que você menos sabe primeiro
  fila.value = shuffle(cs).sort((a, b) => (nivel.value[a.id] ?? 0) - (nivel.value[b.id] ?? 0)).slice(0, 10)
  total.value = fila.value.length
  acertos.value = 0
  jogando.value = true
  mostrar()
}
function responder(o: string) {
  if (escolha.value !== null || !atual.value) return
  escolha.value = o
  const id = atual.value.id
  nivel.value[id] = o === atual.value.o[0] ? (nivel.value[id] ?? 0) + 1 : 0
  localStorage.setItem(CHAVE, JSON.stringify(nivel.value))
}
function proximo() {
  const c = fila.value.shift()!
  if (escolha.value === c.o[0]) acertos.value++
  else fila.value.push(c) // errou: volta no fim da rodada
  mostrar()
}
const cor = (o: string) => {
  if (escolha.value === null) return undefined
  if (o === atual.value?.o[0]) return 'success'
  return o === escolha.value ? 'error' : undefined
}
</script>

<template>
  <div class="quiz">
    <template v-if="!jogando">
      <h1 class="text-h5 font-weight-bold mb-1">Quiz dos meus erros</h1>
      <p class="text-medium-emphasis mb-5">Pergunta direta, resposta curta. Rodadas de até 10. O que você errar volta no fim.</p>
      <v-btn-toggle v-model="aba" mandatory divided variant="outlined" color="primary" class="w-100 mb-4">
        <v-btn value="erros" class="flex-grow-1">Meus erros</v-btn>
        <v-btn value="todos" class="flex-grow-1">Todas as matérias</v-btn>
      </v-btn-toggle>
      <v-card v-if="!tudo.length" class="pa-6 text-center text-medium-emphasis">Nenhum cartão aqui ainda.</v-card>
      <template v-else>
        <v-btn block size="x-large" color="primary" class="mb-4" @click="comecar(tudo)">Misturar tudo ({{ tudo.length }})</v-btn>
        <v-btn v-for="m in lista" :key="m.id" block size="large" variant="tonal" class="mb-2" @click="comecar(m.cs)">
          {{ m.nome }} ({{ m.cs.length }})
        </v-btn>
      </template>
      <p v-if="semCartao" class="text-body-2 text-medium-emphasis mt-4">
        {{ semCartao }} erros ainda sem cartão. Peça ao Claude para criar.
      </p>
    </template>

    <template v-else-if="atual">
      <div class="d-flex align-center ga-3 mb-3">
        <v-progress-linear :model-value="(acertos / total) * 100" rounded height="8" color="success" />
        <span class="text-body-2">{{ acertos }}/{{ total }}</span>
        <v-btn icon="mdi-close" variant="text" size="small" aria-label="Sair" @click="jogando = false" />
      </div>
      <div class="pergunta mb-5">{{ atual.p }}</div>
      <v-btn v-for="o in opcoes" :key="o" block class="opcao mb-3" :color="cor(o)"
        :variant="cor(o) ? 'flat' : 'outlined'" @click="responder(o)">{{ o }}</v-btn>
      <template v-if="escolha !== null">
        <v-sheet rounded="lg" border class="pa-4 mb-3">{{ atual.porque }}</v-sheet>
        <v-btn block size="x-large" color="primary" @click="proximo">Próxima</v-btn>
      </template>
    </template>

    <v-card v-else class="pa-6 text-center">
      <div class="text-h5 mb-2">Rodada concluída</div>
      <p class="text-medium-emphasis mb-4">{{ total }} cartões dominados.</p>
      <v-btn block color="primary" size="large" @click="jogando = false">Voltar</v-btn>
    </v-card>
  </div>
</template>

<style scoped>
.quiz { max-width: 560px; margin: 0 auto; }
.pergunta { font-size: 1.35rem; font-weight: 600; line-height: 1.35; }
.opcao { height: auto !important; min-height: 56px; padding-block: 12px; text-transform: none; letter-spacing: 0; }
.opcao :deep(.v-btn__content) { white-space: normal; }
</style>
