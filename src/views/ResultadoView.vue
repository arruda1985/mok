<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { fmtTempo, pct, pontuar } from '../utils/score'
import QuestaoCard from '../components/QuestaoCard.vue'

const route = useRoute()
const router = useRouter()
const data = useData()
const progress = useProgress()

const s = computed(() => progress.sessao(route.params.id as string))
const qs = computed(() => (s.value?.questoes ?? []).map((id) => data.questoes[id]).filter(Boolean))
const placar = computed(() => pontuar(qs.value, s.value?.respostas ?? {}, data.concurso))
const maximo = computed(() => qs.value.filter((q) => q.status === 'ativa').length)
// concursos com escala própria (ex.: Microsoft 0–1000, aprovação 700)
const escala = computed(() => {
  const e = data.concurso?.escala; if (!e || !maximo.value) return null
  const nota = Math.max(0, Math.round((placar.value.nota / maximo.value) * e.maximo))
  return { ...e, nota, passou: nota >= e.aprovacao }
})

const porMateria = computed(() => {
  const g: Record<string, typeof qs.value> = {}
  for (const q of qs.value) (g[q.materiaId] ??= []).push(q)
  return Object.entries(g).map(([id, lista]) => {
    const p = pontuar(lista, s.value!.respostas, data.concurso)
    return { id, nome: data.materia(id)!.nome, ...p, aproveitamento: pct(p.acertos, p.acertos + p.erros + p.brancos) }
  })
})
const erradas = computed(() => qs.value.filter((q) => q.status === 'ativa' && s.value!.respostas[q.id] !== q.gabarito))

function refazerErros() {
  progress.iniciar('Revisão dos erros', 'estudo', erradas.value, erradas.value.length)
  router.push('/sessao')
}
</script>

<template>
  <div v-if="s">
    <h1 class="text-h4 font-weight-bold mb-1">Resultado</h1>
    <p class="text-medium-emphasis mb-6">{{ s.titulo }} · {{ fmtTempo((s.fim ?? s.inicio) - s.inicio) }}</p>

    <v-row>
      <v-col cols="6" md="3"><v-card class="pa-4"><div class="text-caption text-medium-emphasis">Nota</div>
        <div class="text-h4 font-weight-bold">{{ placar.nota.toLocaleString('pt-BR') }}<span class="text-body-1 text-medium-emphasis"> / {{ maximo }}</span></div></v-card></v-col>
      <v-col cols="6" md="3"><v-card class="pa-4"><div class="text-caption text-medium-emphasis">Acertos</div><div class="text-h4 font-weight-bold text-success">{{ placar.acertos }}</div></v-card></v-col>
      <v-col cols="6" md="3"><v-card class="pa-4"><div class="text-caption text-medium-emphasis">Erros</div><div class="text-h4 font-weight-bold text-error">{{ placar.erros }}</div></v-card></v-col>
      <v-col cols="6" md="3"><v-card class="pa-4"><div class="text-caption text-medium-emphasis">Em branco</div><div class="text-h4 font-weight-bold">{{ placar.brancos }}</div></v-card></v-col>
    </v-row>
    <v-alert v-if="escala" :type="escala.passou ? 'success' : 'error'" variant="tonal" class="mt-4">
      <b>{{ escala.nota }} / {{ escala.maximo }}</b> · {{ escala.passou ? 'Aprovado' : 'Reprovado' }} (mínimo {{ escala.aprovacao }})
      <div v-if="escala.aviso" class="text-caption mt-1">{{ escala.aviso }}</div>
    </v-alert>
    <p v-if="data.concurso?.pontuacao['certo-errado']" class="text-caption text-medium-emphasis mt-2">
      Regra Cebraspe (Certo/Errado): cada erro anula meio acerto (+1 / −0,5 / 0). Itens anulados não contam.
    </p>

    <div class="d-flex ga-3 my-6">
      <v-btn color="primary" prepend-icon="mdi-notebook-edit-outline" :disabled="!erradas.length" @click="refazerErros">Refazer erros ({{ erradas.length }})</v-btn>
      <v-btn variant="tonal" to="/simulado">Novo simulado</v-btn>
    </div>

    <h2 class="text-h6 mb-3">Por matéria</h2>
    <v-card class="mb-8">
      <v-table>
        <thead><tr><th>Matéria</th><th class="text-center">Acertos</th><th class="text-center">Erros</th><th class="text-center">Branco</th><th style="width:30%">Aproveitamento</th></tr></thead>
        <tbody>
          <tr v-for="m in porMateria" :key="m.id">
            <td>{{ m.nome }}</td><td class="text-center">{{ m.acertos }}</td><td class="text-center">{{ m.erros }}</td><td class="text-center">{{ m.brancos }}</td>
            <td><v-progress-linear :model-value="m.aproveitamento" :color="m.aproveitamento >= 70 ? 'success' : m.aproveitamento >= 50 ? 'warning' : 'error'" rounded height="6" /></td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <h2 class="text-h6 mb-3">Revisão das questões</h2>
    <v-expansion-panels variant="accordion">
      <v-expansion-panel v-for="(q, i) in qs" :key="q.id">
        <v-expansion-panel-title>
          <v-icon :icon="q.status === 'anulada' ? 'mdi-minus-circle-outline' : s.respostas[q.id] === q.gabarito ? 'mdi-check-circle' : s.respostas[q.id] ? 'mdi-close-circle' : 'mdi-circle-outline'"
            :color="q.status === 'anulada' ? 'warning' : s.respostas[q.id] === q.gabarito ? 'success' : s.respostas[q.id] ? 'error' : undefined" class="mr-3" />
          <span class="text-truncate">{{ i + 1 }}. {{ q.enunciado.slice(0, 110) }}…</span>
        </v-expansion-panel-title>
        <v-expansion-panel-text>
          <QuestaoCard :q="q" :resposta="s.respostas[q.id]" revelar travada />
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </div>
  <v-alert v-else type="warning" variant="tonal" text="Simulado não encontrado." />
</template>
