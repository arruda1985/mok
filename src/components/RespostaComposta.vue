<script setup lang="ts">
// Questões cuja resposta tem várias partes: escolha várias, sim/não, sequência e associação.
// A resposta vira uma string (ver types.ts) para caber no histórico como as demais.
import { computed, ref, watch } from 'vue'
import type { Questao, Resposta } from '../types'
import { tamanhoResposta } from '../utils/formato'

const props = defineProps<{
  q: Questao
  resposta: Resposta | undefined
  revelar: boolean
  travada?: boolean
  /** modo estudo: só envia ao clicar em Confirmar (depois trava) */
  confirmar?: boolean
}>()
const emit = defineEmits<{ (e: 'responder', r: string): void }>()

const n = computed(() => tamanhoResposta(props.q))
const alternativas = computed(() => props.q.alternativas ?? [])
const itens = computed(() => props.q.itens ?? [])
const gab = computed(() => props.q.gabarito ?? '')
const editavel = computed(() => !props.revelar && !props.travada)

// rascunho: uma letra por posição ('' = vazio)
const rasc = ref<string[]>([])
function carregar() {
  const r = props.resposta ?? ''
  if (props.q.tipo === 'sim-nao' || props.q.tipo === 'associacao')
    rasc.value = itens.value.map((_, i) => (r[i] && r[i] !== '-' ? r[i] : ''))
  else rasc.value = [...r]
}
watch(() => props.q.id, carregar, { immediate: true })
// só recarrega se a resposta mudou por fora (não pelo próprio rascunho incompleto)
watch(() => props.resposta, (r) => { if ((r ?? '') !== montada.value) carregar() })

const montada = computed(() => {
  const v = rasc.value
  switch (props.q.tipo) {
    case 'multipla-resposta': return v.length === n.value ? [...v].sort().join('') : ''
    case 'sequencia': return v.length === n.value ? v.join('') : ''
    default: return v.length && v.every(Boolean) ? v.join('') : ''
  }
})

function mudou() {
  if (props.confirmar) return
  if (montada.value !== (props.resposta ?? '')) emit('responder', montada.value)
}
function set(v: string[]) { rasc.value = v; mudou() }

// escolha várias
function alternar(letra: string) {
  if (!editavel.value) return
  const v = rasc.value
  if (v.includes(letra)) set(v.filter((x) => x !== letra))
  else if (v.length < n.value) set([...v, letra])
}
function corMR(letra: string) {
  const sel = rasc.value.includes(letra)
  if (!props.revelar) return sel ? 'primary' : undefined
  if (gab.value.includes(letra)) return 'success'
  return sel ? 'error' : undefined
}

// sim/não e associação
function marcar(i: number, letra: string) {
  if (!editavel.value) return
  const v = [...rasc.value]; v[i] = letra; set(v)
}
const certoNa = (i: number) => rasc.value[i] === gab.value[i]

// sequência
const textoDe = (letra: string) => alternativas.value.find((a) => a.letra === letra)?.texto ?? letra
const disponiveis = computed(() => alternativas.value.filter((a) => !rasc.value.includes(a.letra)))
function adicionar(letra: string) {
  if (editavel.value && !rasc.value.includes(letra) && rasc.value.length < n.value) set([...rasc.value, letra])
}
function mover(i: number, d: number) {
  const j = i + d; if (j < 0 || j >= rasc.value.length) return
  const v = [...rasc.value];[v[i], v[j]] = [v[j], v[i]]; set(v)
}

const parcial = computed(() => {
  if (!props.revelar || !(props.q.tipo === 'sim-nao' || props.q.tipo === 'associacao') || !props.resposta) return null
  return { ok: itens.value.filter((_, i) => certoNa(i)).length, total: itens.value.length }
})
</script>

<template>
  <!-- escolha várias -->
  <div v-if="q.tipo === 'multipla-resposta'" class="d-flex flex-column ga-3">
    <div class="text-body-2 text-medium-emphasis">Marque {{ n }} alternativas · {{ rasc.length }}/{{ n }}</div>
    <v-btn v-for="a in alternativas" :key="a.letra" size="large" block :color="corMR(a.letra)"
      :variant="corMR(a.letra) ? 'flat' : 'outlined'" class="alt-btn justify-start text-left" height="auto" style="min-height:52px;padding:12px 16px"
      :disabled="editavel && !rasc.includes(a.letra) && rasc.length >= n" @click="alternar(a.letra)">
      <v-icon :icon="rasc.includes(a.letra) ? 'mdi-checkbox-marked' : 'mdi-checkbox-blank-outline'" start />
      <span class="font-weight-bold mr-3">{{ a.letra }}</span>{{ a.texto }}
    </v-btn>
  </div>

  <!-- sim / não -->
  <v-table v-else-if="q.tipo === 'sim-nao'" class="composta">
    <thead><tr><th>Afirmação</th><th class="text-center" style="width:150px">Resposta</th></tr></thead>
    <tbody>
      <tr v-for="(it, i) in itens" :key="it.letra" :class="revelar ? (certoNa(i) ? 'certo' : 'errado') : ''">
        <td class="py-3">
          <b class="mr-2">{{ it.letra }}.</b>{{ it.texto }}
          <div v-if="revelar && !certoNa(i)" class="text-success text-body-2 font-weight-medium">Certo: {{ gab[i] === 'S' ? 'Sim' : 'Não' }}</div>
        </td>
        <td class="text-center">
          <v-btn-toggle v-if="editavel" :model-value="rasc[i] || undefined" density="compact" variant="outlined" divided color="primary"
            @update:model-value="(v: string) => marcar(i, v)">
            <v-btn value="S" size="small">Sim</v-btn><v-btn value="N" size="small">Não</v-btn>
          </v-btn-toggle>
          <v-chip v-else size="small" label :color="revelar ? (certoNa(i) ? 'success' : 'error') : 'primary'">
            {{ rasc[i] === 'S' ? 'Sim' : rasc[i] === 'N' ? 'Não' : '—' }}
          </v-chip>
        </td>
      </tr>
    </tbody>
  </v-table>

  <!-- associação -->
  <v-table v-else-if="q.tipo === 'associacao'" class="composta">
    <tbody>
      <tr v-for="(it, i) in itens" :key="it.letra" :class="revelar ? (certoNa(i) ? 'certo' : 'errado') : ''">
        <td class="py-3" style="width:55%"><b class="mr-2">{{ it.letra }}.</b>{{ it.texto }}</td>
        <td class="py-2">
          <v-select :model-value="rasc[i] || null" :items="alternativas" item-title="texto" item-value="letra"
            placeholder="Selecione" density="compact" hide-details :disabled="!editavel"
            @update:model-value="(v: string) => marcar(i, v)" />
          <div v-if="revelar && !certoNa(i)" class="text-success text-body-2 font-weight-medium mt-1">Certo: {{ textoDe(gab[i]) }}</div>
        </td>
      </tr>
    </tbody>
  </v-table>

  <!-- sequência -->
  <v-row v-else-if="q.tipo === 'sequencia'">
    <v-col cols="12" md="6">
      <div class="text-body-2 text-medium-emphasis mb-2">Ações disponíveis (clique para adicionar)</div>
      <v-btn v-for="a in disponiveis" :key="a.letra" block variant="outlined" class="alt-btn justify-start text-left mb-2" height="auto"
        style="min-height:44px;padding:8px 12px;border-style:dashed" :disabled="!editavel || rasc.length >= n"
        @click="adicionar(a.letra)">
        <v-icon icon="mdi-plus" start />{{ a.texto }}
      </v-btn>
      <div v-if="!disponiveis.length" class="text-medium-emphasis">—</div>
    </v-col>
    <v-col cols="12" md="6">
      <div class="text-body-2 text-medium-emphasis mb-2">Sua sequência ({{ rasc.length }}/{{ n }})</div>
      <v-sheet v-for="(l, i) in rasc" :key="l" border rounded="lg" class="d-flex align-center pa-2 mb-2 ga-1"
        :color="revelar ? (gab[i] === l ? 'success' : 'error') : undefined" :variant="revelar ? 'tonal' : undefined">
        <b class="mr-2">{{ i + 1 }}.</b><span class="flex-grow-1">{{ textoDe(l) }}</span>
        <template v-if="editavel">
          <v-btn icon="mdi-arrow-up" size="x-small" variant="text" aria-label="Subir" @click="mover(i, -1)" />
          <v-btn icon="mdi-arrow-down" size="x-small" variant="text" aria-label="Descer" @click="mover(i, 1)" />
          <v-btn icon="mdi-close" size="x-small" variant="text" aria-label="Remover" @click="set(rasc.filter((x) => x !== l))" />
        </template>
      </v-sheet>
      <div v-if="revelar && resposta !== gab" class="mt-3 text-body-2">
        <b>Ordem correta:</b>
        <ol class="ml-5 mt-1"><li v-for="l in gab" :key="l">{{ textoDe(l) }}</li></ol>
      </div>
    </v-col>
  </v-row>

  <div v-if="confirmar && editavel" class="mt-4">
    <v-btn color="primary" :disabled="!montada" prepend-icon="mdi-check" @click="emit('responder', montada)">Confirmar resposta</v-btn>
  </div>
  <div v-if="parcial" class="text-body-2 text-medium-emphasis mt-2">{{ parcial.ok }} de {{ parcial.total }} itens certos (a questão só conta como acerto com todos).</div>
</template>

<style scoped>
.composta tr.certo td { background: rgba(var(--v-theme-success), 0.08); }
.composta tr.errado td { background: rgba(var(--v-theme-error), 0.08); }
</style>
