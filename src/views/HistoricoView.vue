<script setup lang="ts">
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { fmtTempo, pontuar } from '../utils/score'

const data = useData()
const progress = useProgress()
const resumo = (id: string) => {
  const s = progress.sessao(id)!
  const qs = s.questoes.map((q) => data.questoes[q]).filter(Boolean)
  return pontuar(qs, s.respostas, data.concurso)
}
import SoNestaSessao from '../components/SoNestaSessao.vue'
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-6">Histórico</h1>
  <SoNestaSessao />
  <v-card v-if="!progress.sessoes.length" class="pa-8 text-center text-medium-emphasis">Nenhum simulado concluído ainda.</v-card>
  <v-card v-else>
    <v-list lines="two">
      <v-list-item v-for="s in progress.sessoes" :key="s.id" :to="`/resultado/${s.id}`" :title="s.titulo"
        :subtitle="`${new Date(s.inicio).toLocaleString('pt-BR')} · ${s.questoes.length} questões · ${fmtTempo((s.fim ?? s.inicio) - s.inicio)} · ${s.modo}`">
        <template #append>
          <v-chip label color="primary" variant="tonal">{{ resumo(s.id).nota.toLocaleString('pt-BR') }} pts</v-chip>
        </template>
      </v-list-item>
    </v-list>
  </v-card>
</template>
