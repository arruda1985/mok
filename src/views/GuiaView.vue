<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { pct } from '../utils/score'
import { rotulo } from '../utils/formato'
import QuestaoCard from '../components/QuestaoCard.vue'
import TeoriaPainel from '../components/TeoriaPainel.vue'
import SoNestaSessao from '../components/SoNestaSessao.vue'

const data = useData()
const progress = useProgress()

const erradas = computed(() => data.listaQuestoes.filter((q) => progress.ultima[q.id]?.correta === false))
// comando que pede a alternativa FALSA ("incorreta", "exceto", "não é"): erro comum de leitura
const NEGATIVO = /(incorret|\bexceto\b|exceção|não figura|\bnão (é|são|correspond|constitui|faz parte)\b|menos correta)/i
const negativa = (q: { enunciado: string }) => NEGATIVO.test(q.enunciado.slice(-420))
const respondidas = computed(() => data.listaQuestoes.filter((q) => progress.ultima[q.id] && progress.ultima[q.id].correta !== null))
const padraoNegativo = computed(() => {
  const neg = respondidas.value.filter(negativa)
  return { total: neg.length, erros: neg.filter((q) => progress.ultima[q.id].correta === false).length }
})
const taxaGeral = computed(() => pct(respondidas.value.filter((q) => progress.ultima[q.id].correta).length, respondidas.value.length))

const temas = computed(() => {
  const g = new Map<string, typeof erradas.value>()
  for (const q of erradas.value) {
    const k = `${q.materiaId}/${q.topicos[0]?.id}`
    g.set(k, [...(g.get(k) ?? []), q])
  }
  return [...g].map(([k, qs]) => {
    const [materia, topico] = k.split('/')
    const feitas = respondidas.value.filter((q) => q.materiaId === materia && q.topicos[0]?.id === topico)
    return {
      k, materia, topico, qs,
      nome: data.topicoNome(materia, topico), nomeMateria: data.materia(materia)?.nome,
      feitas: feitas.length,
      regras: [...new Set(qs.map((q) => data.explicacoes[q.id]?.regra).filter(Boolean))] as string[],
      semExplicacao: qs.filter((q) => !data.explicacoes[q.id]).length,
      temTeoria: !!data.teoria[materia]?.[topico],
    }
  }).sort((a, b) => b.qs.length - a.qs.length)
})
const porMateria = computed(() => {
  const g = new Map<string, { id: string; nome: string; temas: typeof temas.value; erros: number }>()
  for (const t of temas.value) {
    const m = g.get(t.materia) ?? { id: t.materia, nome: t.nomeMateria ?? t.materia, temas: [], erros: 0 }
    m.temas.push(t); m.erros += t.qs.length
    g.set(t.materia, m)
  }
  return [...g.values()].sort((a, b) => b.erros - a.erros)
})
const aba = ref<string | null>(null)
const abaAtual = computed(() => aba.value ?? porMateria.value[0]?.id)
const meuErro = (q: { id: string }) => {
  const e = data.explicacoes[q.id]; const r = progress.ultima[q.id]?.resp
  return { e, enganou: e && r ? e.alternativas[r] : undefined, resp: r }
}
const semExplicacao = computed(() => erradas.value.filter((q) => !data.explicacoes[q.id]).length)
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-1">Guia dos meus erros</h1>
  <p class="text-medium-emphasis mb-6">O que você errou, explicado, para não errar de novo.</p>
  <SoNestaSessao />

  <v-card v-if="!erradas.length" class="pa-8 text-center text-medium-emphasis">
    Nenhum erro pendente. Faça um simulado e volte aqui.
    <div class="mt-4"><v-btn color="primary" to="/simulado">Fazer simulado</v-btn></div>
  </v-card>

  <template v-else>
    <v-row>
      <v-col cols="6" md="3"><v-card class="pa-4"><div class="text-caption text-medium-emphasis">Erros pendentes</div><div class="numero text-error">{{ erradas.length }}</div></v-card></v-col>
      <v-col cols="6" md="3"><v-card class="pa-4"><div class="text-caption text-medium-emphasis">Taxa de acerto</div><div class="numero">{{ taxaGeral }}%</div></v-card></v-col>
      <v-col cols="12" md="6">
        <v-card v-if="padraoNegativo.total >= 3" class="pa-4 h-100" :color="padraoNegativo.erros / padraoNegativo.total >= 0.5 ? 'warning' : undefined" variant="tonal">
          <div class="font-weight-medium mb-1"><v-icon icon="mdi-alert-outline" size="18" /> Perguntas que pedem a alternativa FALSA</div>
          <div class="text-body-2">
            Você errou <b>{{ padraoNegativo.erros }} de {{ padraoNegativo.total }}</b> ("incorreto", "exceto", "não é").
            Antes de ler as alternativas, circule a palavra do comando e, a cada alternativa, pergunte: "isto é falso?".
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-alert v-if="semExplicacao" type="info" variant="tonal" density="compact" class="mt-4">
      {{ semExplicacao }} {{ semExplicacao === 1 ? 'erro ainda não tem' : 'erros ainda não têm' }} explicação.
      Peça ao Claude para explicar os erros novos (ele lê o seu banco).
    </v-alert>

    <h2 class="text-h6 mt-8 mb-3">Seus erros por matéria</h2>
    <v-tabs v-model="aba" show-arrows color="primary" class="mb-4">
      <v-tab v-for="m in porMateria" :key="m.id" :value="m.id">
        {{ m.nome }} <v-chip size="x-small" color="error" variant="tonal" class="ml-2">{{ m.erros }}</v-chip>
      </v-tab>
    </v-tabs>

    <template v-for="m in porMateria" :key="m.id">
      <div v-if="abaAtual === m.id">
        <v-card v-for="t in m.temas" :key="t.k" class="mb-5">
          <div class="pa-5 pb-3">
            <div class="d-flex flex-wrap align-center ga-3">
              <div class="text-h6">{{ t.nome }}</div>
              <v-chip color="error" variant="tonal" size="small">{{ t.qs.length }} {{ t.qs.length === 1 ? 'erro' : 'erros' }} em {{ t.feitas }}</v-chip>
              <v-spacer />
              <v-btn size="small" color="primary" variant="tonal" prepend-icon="mdi-replay"
                :to="{ path: '/simulado', query: { materia: t.materia, topico: t.topico, filtro: 'erradas', banca: '' } }">Refazer</v-btn>
            </div>

            <div class="text-overline text-medium-emphasis mt-4">O que você errou</div>
            <div v-for="q in t.qs" :key="q.id" class="erro mb-3 pa-3">
              <div class="text-body-2 text-medium-emphasis mb-1">
                <v-icon v-if="negativa(q)" icon="mdi-alert-outline" color="warning" size="16" title="Pede a alternativa falsa" />
                {{ q.enunciado.replace(/```\w*/g, '').replace(/\s+/g, ' ').slice(0, 130) }}…
              </div>
              <template v-if="meuErro(q).e">
                <div class="font-weight-medium">{{ meuErro(q).e!.regra }}</div>
                <div class="text-body-2 mt-1">Certa: <b>{{ rotulo(q, q.gabarito) }}</b>. {{ meuErro(q).e!.certa }}</div>
                <div v-if="meuErro(q).enganou" class="text-body-2 mt-1 text-error">
                  Você marcou <b>{{ meuErro(q).resp }}</b>: {{ meuErro(q).enganou }}
                </div>
              </template>
              <div v-else class="text-body-2 text-medium-emphasis">Sem explicação ainda. Gabarito: <b>{{ rotulo(q, q.gabarito) }}</b>.</div>
            </div>
          </div>

          <v-expansion-panels variant="accordion">
            <v-expansion-panel v-if="t.temTeoria">
              <v-expansion-panel-title><v-icon icon="mdi-book-open-variant" class="mr-2" /> Teoria de {{ t.nome }}</v-expansion-panel-title>
              <v-expansion-panel-text><TeoriaPainel :materia="t.materia" :topico="t.topico" /></v-expansion-panel-text>
            </v-expansion-panel>
            <v-expansion-panel>
              <v-expansion-panel-title><v-icon icon="mdi-format-list-bulleted" class="mr-2" /> Ver as questões completas</v-expansion-panel-title>
              <v-expansion-panel-text>
                <div v-for="q in t.qs" :key="q.id" class="mb-4">
                  <QuestaoCard :q="q" :resposta="progress.ultima[q.id].resp" revelar travada />
                </div>
              </v-expansion-panel-text>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-card>
      </div>
    </template>
  </template>
</template>

<style scoped>
.erro { border-left: 3px solid rgb(var(--v-theme-error)); background: rgba(var(--v-theme-error), 0.05); border-radius: 4px; }
.numero { font-size: 2rem; font-weight: 700; }
</style>
