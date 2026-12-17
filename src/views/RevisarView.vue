<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import QuestaoCard from '../components/QuestaoCard.vue'

const data = useData()
const progress = useProgress()
const router = useRouter()

const marcadas = computed(() => progress.marcadas.map((id) => data.questoes[id]).filter(Boolean).reverse())

function refazer() {
  progress.iniciar('Para revisar', 'estudo', marcadas.value, marcadas.value.length)
  router.push('/sessao')
}
const status = (id: string) => {
  const u = progress.ultima[id]
  return u ? (u.correta === false ? { t: 'Errou', c: 'error' } : u.correta ? { t: 'Acertou', c: 'success' } : { t: 'Em branco', c: undefined }) : { t: 'Não feita', c: undefined }
}
</script>

<template>
  <div class="d-flex align-center mb-6">
    <div>
      <h1 class="text-h4 font-weight-bold">Para revisar</h1>
      <p class="text-medium-emphasis">Questões que você marcou com o marcador, acertando ou errando. Ficam aqui até você tirar a marca.</p>
    </div>
    <v-spacer />
    <v-btn color="primary" prepend-icon="mdi-replay" :disabled="!marcadas.length" @click="refazer">Refazer ({{ marcadas.length }})</v-btn>
  </div>

  <v-card v-if="!marcadas.length" class="pa-8 text-center text-medium-emphasis">
    <v-icon icon="mdi-bookmark-outline" size="40" class="mb-2" />
    <div>Nada marcado. Use o marcador no canto de qualquer questão.</div>
  </v-card>
  <v-expansion-panels v-else variant="accordion">
    <v-expansion-panel v-for="q in marcadas" :key="q.id">
      <v-expansion-panel-title>
        <v-chip size="x-small" label class="mr-2">{{ data.materia(q.materiaId)?.nome }}</v-chip>
        <v-chip size="x-small" label variant="tonal" :color="status(q.id).c" class="mr-3">{{ status(q.id).t }}</v-chip>
        <span class="text-truncate">{{ q.enunciado.replace(/```\w*/g, '').replace(/\s+/g, ' ').slice(0, 110) }}…</span>
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <QuestaoCard :q="q" :resposta="progress.ultima[q.id]?.resp" revelar travada />
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>
