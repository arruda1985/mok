<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import QuestaoCard from '../components/QuestaoCard.vue'
import SoNestaSessao from '../components/SoNestaSessao.vue'
import { baixar, docErros } from '../utils/docErros'

const data = useData()
const progress = useProgress()
const router = useRouter()
const erradas = computed(() => data.listaQuestoes.filter((q) => progress.ultima[q.id]?.correta === false)
  .sort((a, b) => progress.ultima[b.id].ts - progress.ultima[a.id].ts))

function refazer() {
  progress.iniciar('Caderno de erros', 'estudo', erradas.value, erradas.value.length)
  router.push('/sessao')
}
function baixarDoc() {
  baixar(`meus-erros-${new Date().toLocaleDateString('sv')}.md`, docErros(data, progress, erradas.value))
}
</script>

<template>
  <div class="d-flex align-center mb-6">
    <div>
      <h1 class="text-h4 font-weight-bold">Caderno de erros</h1>
      <p class="text-medium-emphasis">Questões em que sua última resposta estava errada. Acertando de novo, saem daqui.</p>
    </div>
    <v-spacer />
    <v-btn variant="tonal" class="mr-2" prepend-icon="mdi-download" :disabled="!erradas.length" @click="baixarDoc">Baixar doc</v-btn>
    <v-btn color="primary" prepend-icon="mdi-replay" :disabled="!erradas.length" @click="refazer">Refazer ({{ erradas.length }})</v-btn>
  </div>

  <SoNestaSessao />
  <v-card v-if="!erradas.length" class="pa-8 text-center text-medium-emphasis">
    <v-icon icon="mdi-check-all" size="40" class="mb-2" /><div>Nenhum erro pendente. Faça um simulado para começar.</div>
  </v-card>
  <v-expansion-panels v-else variant="accordion">
    <v-expansion-panel v-for="q in erradas" :key="q.id">
      <v-expansion-panel-title>
        <v-chip size="x-small" label class="mr-3">{{ data.materia(q.materiaId)?.nome }}</v-chip>
        <span class="text-truncate">{{ q.enunciado.slice(0, 110) }}…</span>
      </v-expansion-panel-title>
      <v-expansion-panel-text><QuestaoCard :q="q" :resposta="progress.ultima[q.id].resp" revelar travada /></v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>
