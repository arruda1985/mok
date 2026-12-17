<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import TeoriaPainel from '../components/TeoriaPainel.vue'
import QuestaoCard from '../components/QuestaoCard.vue'

const route = useRoute()
const data = useData()
const progress = useProgress()

const mid = computed(() => route.params.materia as string)
const tid = computed(() => route.params.topico as string)
const materia = computed(() => data.materia(mid.value))
const nome = computed(() => data.topicoNome(mid.value, tid.value))
const questoes = computed(() => data.questoesDo(mid.value, tid.value))
</script>

<template>
  <v-btn variant="text" prepend-icon="mdi-arrow-left" to="/estudar" class="mb-2 ml-n3">Edital</v-btn>
  <div class="text-overline text-medium-emphasis">{{ materia?.nome }}</div>
  <h1 class="text-h4 font-weight-bold mb-6">{{ nome }}</h1>

  <v-tabs color="primary" class="mb-6">
    <v-tab href="#teoria" value="teoria">Teoria</v-tab>
  </v-tabs>

  <v-card class="pa-6 mb-8">
    <TeoriaPainel :materia="mid" :topico="tid" />
  </v-card>

  <div class="d-flex align-center mb-3">
    <h2 class="text-h6">Questões deste tópico ({{ questoes.length }})</h2>
    <v-spacer />
    <v-btn color="primary" prepend-icon="mdi-play" :disabled="!questoes.length" :to="`/simulado?materia=${mid}&topico=${tid}`">Praticar</v-btn>
  </div>
  <v-expansion-panels variant="accordion">
    <v-expansion-panel v-for="q in questoes" :key="q.id">
      <v-expansion-panel-title>
        <v-icon v-if="progress.ultima[q.id]" :icon="progress.ultima[q.id].correta ? 'mdi-check-circle' : 'mdi-close-circle'"
          :color="progress.ultima[q.id].correta ? 'success' : 'error'" class="mr-3" />
        <span class="text-truncate">{{ q.enunciado.slice(0, 120) }}…</span>
      </v-expansion-panel-title>
      <v-expansion-panel-text><QuestaoCard :q="q" :resposta="progress.ultima[q.id]?.resp" revelar travada /></v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>
