<script setup lang="ts">
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import { pct } from '../utils/score'

const data = useData()
const progress = useProgress()

function stat(mid: string, tid?: string) {
  const qs = data.questoesDo(mid, tid).filter((q) => q.status === 'ativa')
  const ts = qs.map((q) => progress.ultima[q.id]).filter(Boolean)
  return { n: qs.length, feitas: ts.length, acerto: pct(ts.filter((t) => t.correta).length, ts.length) }
}
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-1">Edital e teoria</h1>
  <p class="text-medium-emphasis mb-6">Todos os tópicos cobrados, com o seu desempenho em cada um.</p>

  <template v-for="c in data.edital?.conhecimentos" :key="c.id">
    <div class="text-overline text-medium-emphasis mb-2">{{ c.nome }}</div>
    <v-expansion-panels variant="accordion" class="mb-6">
      <v-expansion-panel v-for="m in c.materias" :key="m.id">
        <v-expansion-panel-title>
          <span class="font-weight-medium">{{ m.nome }}</span>
          <v-chip v-if="m.itensNaProva" class="ml-3" size="x-small" label variant="tonal">{{ m.itensNaProva }} itens na prova</v-chip>
          <v-chip class="ml-2" size="x-small" label>{{ stat(m.id).n }} questões</v-chip>
        </v-expansion-panel-title>
        <v-expansion-panel-text>
          <v-list density="comfortable">
            <v-list-item v-for="t in m.topicos" :key="t.id" :title="t.nome" :to="`/teoria/${m.id}/${t.id}`">
              <template #append>
                <v-icon v-if="data.teoria[m.id]?.[t.id]" icon="mdi-book-check-outline" size="small" class="mr-3 text-medium-emphasis" title="Tem teoria" />
                <v-chip v-if="stat(m.id, t.id).n" size="x-small" label class="mr-2">
                  {{ stat(m.id, t.id).feitas ? stat(m.id, t.id).acerto + '% acerto' : stat(m.id, t.id).n + ' questões' }}
                </v-chip>
                <v-btn size="small" variant="tonal" :disabled="!stat(m.id, t.id).n" :to="`/simulado?materia=${m.id}&topico=${t.id}`" @click.stop>Praticar</v-btn>
              </template>
            </v-list-item>
          </v-list>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </template>
</template>
