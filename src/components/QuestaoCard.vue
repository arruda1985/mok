<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from '../stores/data'
import { useProgress } from '../stores/progress'
import type { Questao, Resposta } from '../types'
import TeoriaPainel from './TeoriaPainel.vue'
import RichText from './RichText.vue'
import RespostaComposta from './RespostaComposta.vue'
import { composta, rotulo, rotuloTipo, tamanhoResposta } from '../utils/formato'

const props = defineProps<{
  q: Questao
  resposta: Resposta | undefined
  revelar: boolean // mostra gabarito/feedback
  travada?: boolean
  /** modo estudo: questões de várias partes só contam ao confirmar */
  confirmar?: boolean
}>()
const emit = defineEmits<{ (e: 'responder', r: string): void }>()
const data = useData()
const progress = useProgress()
const marcada = computed(() => progress.marcadas.includes(props.q.id))
const teoriaAberta = ref(false)
const topicoTeoria = ref(props.q.topicos[0]?.id)

const opcoes = computed(() =>
  props.q.tipo === 'certo-errado'
    ? [{ letra: 'C', texto: 'Certo', icon: 'mdi-check' }, { letra: 'E', texto: 'Errado', icon: 'mdi-close' }]
    : (props.q.alternativas ?? []).map((a) => ({ ...a, icon: '' })))
const acertou = computed(() => props.resposta && props.resposta === props.q.gabarito)
const gabarito = computed(() => rotulo(props.q, props.q.gabarito))
const tipoTexto = computed(() =>
  props.q.tipo === 'multipla-resposta' ? `Escolha ${tamanhoResposta(props.q)}` : rotuloTipo[props.q.tipo])
const topicos = computed(() => props.q.topicos.map((t) => data.topicoNome(props.q.materiaId, t.id)))

function cor(letra: string) {
  const sel = props.resposta === letra
  if (!props.revelar) return sel ? 'primary' : undefined
  if (props.q.status === 'anulada') return sel ? 'warning' : undefined
  if (letra === props.q.gabarito) return 'success'
  if (sel) return 'error'
  return undefined
}
const explicacao = computed(() => data.explicacoes[props.q.id])
const provaInfo = computed(() => data.provas.find((p) => p.id === props.q.prova))
</script>

<template>
  <v-card class="pa-5 pa-sm-7">
    <div class="d-flex flex-wrap ga-2 mb-4 align-center">
      <v-chip size="small" label>{{ data.materia(q.materiaId)?.nome }}</v-chip>
      <v-chip v-for="t in topicos" :key="t" size="small" label variant="tonal">{{ t }}</v-chip>
      <v-chip v-if="composta(q.tipo)" size="small" label color="primary" variant="tonal">{{ tipoTexto }}</v-chip>
      <v-spacer />
      <v-btn :icon="marcada ? 'mdi-bookmark' : 'mdi-bookmark-outline'" :color="marcada ? 'warning' : undefined" variant="text"
        :aria-label="marcada ? 'Tirar de Para revisar' : 'Marcar para revisar'" :aria-pressed="marcada"
        :title="marcada ? 'Marcada para revisar. Toque para tirar.' : 'Marcar para revisar depois'" @click="progress.alternarMarca(q.id)" />
    </div>
    <div v-if="provaInfo" class="d-flex align-center ga-2 mb-4 text-body-2">
      <v-icon size="small" color="primary">mdi-file-document-outline</v-icon>
      <span><b>{{ provaInfo.banca }} {{ provaInfo.ano }}</b> · {{ provaInfo.orgao }} · {{ provaInfo.cargo }} · questão {{ q.numero }}</span>
    </div>

    <v-sheet v-if="q.textoBase" rounded="lg" border class="pa-4 mb-4 text-body-2"><RichText :text="q.textoBase" /></v-sheet>
    <div v-if="q.comando" class="cmd mb-4"><RichText :text="q.comando" /></div>
    <div class="stmt mb-6"><RichText :text="q.enunciado" /></div>

    <v-alert v-if="q.status === 'anulada'" type="warning" variant="tonal" density="compact" class="mb-4"
      :text="'Item anulado pela banca — não conta na pontuação.' + (q.justificativaAnulacao ? ' ' + q.justificativaAnulacao : '')" />

    <RespostaComposta v-if="composta(q.tipo)" :q="q" :resposta="resposta" :revelar="revelar" :travada="travada"
      :confirmar="confirmar" @responder="(r) => emit('responder', r)" />
    <div v-else class="d-flex flex-column ga-3">
      <v-btn v-for="o in opcoes" :key="o.letra" size="large" block :disabled="travada && resposta !== o.letra && !revelar"
        :color="cor(o.letra)" :variant="cor(o.letra) ? 'flat' : 'outlined'" class="alt-btn justify-start text-left" height="auto" style="min-height:52px;padding:12px 16px"
        @click="emit('responder', o.letra)">
        <v-icon v-if="o.icon" :icon="o.icon" start />
        <span v-else class="font-weight-bold mr-3">{{ o.letra }}</span>
        {{ o.texto }}
      </v-btn>
    </div>

    <v-expand-transition>
      <div v-if="revelar" class="mt-6">
        <v-alert v-if="q.status !== 'anulada'" :type="acertou ? 'success' : resposta ? 'error' : 'info'" variant="tonal">
          <template v-if="!resposta">Sem resposta. Gabarito: <b>{{ gabarito }}</b></template>
          <template v-else-if="acertou && composta(q.tipo)">Correto!</template>
          <template v-else-if="acertou">Correto! Gabarito: <b>{{ gabarito }}</b></template>
          <template v-else-if="q.tipo === 'multipla-resposta'">Incorreto. Gabarito: <b>{{ gabarito }}</b> · Você: {{ rotulo(q, resposta) }}</template>
          <template v-else-if="composta(q.tipo)">Incorreto. Veja acima a correção item a item.</template>
          <template v-else>Incorreto. Gabarito: <b>{{ gabarito }}</b></template>
        </v-alert>
        <div v-if="q.comentario" class="mt-3 text-body-2"><b>Comentário:</b> {{ q.comentario }}</div>
        <ul v-if="q.referencias?.length" class="mt-2 ml-5 text-body-2">
          <li v-for="r in q.referencias" :key="r"><a :href="r" target="_blank" rel="noopener noreferrer">{{ r.replace(/^https?:\/\//, '') }}</a></li>
        </ul>
        <v-sheet v-if="explicacao && q.status !== 'anulada'" rounded="lg" border class="mt-4 pa-4 text-body-2 explicacao">
          <div class="d-flex align-center ga-2 mb-2 text-primary font-weight-medium">
            <v-icon icon="mdi-lightbulb-on-outline" size="20" /> O ponto desta questão
          </div>
          <div class="font-weight-medium mb-3">{{ explicacao.regra }}</div>
          <div class="mb-3"><b>Por que a {{ q.gabarito }} está certa:</b> {{ explicacao.certa }}</div>
          <div v-if="resposta && !acertou && explicacao.alternativas[resposta]">
            <b>Por que a {{ resposta }} enganou:</b> {{ explicacao.alternativas[resposta] }}
          </div>
          <details v-if="Object.keys(explicacao.alternativas).length" class="mt-3">
            <summary class="text-medium-emphasis" style="cursor: pointer">As outras alternativas</summary>
            <div v-for="(txt, letra) in explicacao.alternativas" :key="letra" class="mt-2"><b>{{ letra }}:</b> {{ txt }}</div>
          </details>
          <v-alert v-if="explicacao.confianca === 'media'" type="warning" variant="tonal" density="compact" class="mt-3"
            text="Questão discutível: o gabarito ou a convenção usada pela banca pode ser contestado. Vale o gabarito oficial para a prova." />
        </v-sheet>
        <v-btn class="mt-3" size="small" variant="text" prepend-icon="mdi-book-open-variant"
          @click="topicoTeoria = q.topicos[0]?.id; teoriaAberta = true">Ver teoria do tópico</v-btn>
      </div>
    </v-expand-transition>
  </v-card>

  <v-dialog v-model="teoriaAberta" max-width="820" scrollable>
    <v-card>
      <v-card-title class="d-flex align-center pa-4">
        <div>
          <div class="text-caption text-medium-emphasis">{{ data.materia(q.materiaId)?.nome }}</div>
          <div class="text-h6">{{ data.topicoNome(q.materiaId, topicoTeoria ?? '') }}</div>
        </div>
        <v-spacer />
        <v-btn icon="mdi-close" variant="text" @click="teoriaAberta = false" aria-label="Fechar" />
      </v-card-title>
      <v-divider />
      <v-card-text class="pa-6">
        <v-chip-group v-if="q.topicos.length > 1" v-model="topicoTeoria" mandatory class="mb-3">
          <v-chip v-for="t in q.topicos" :key="t.id" :value="t.id" size="small" filter>{{ data.topicoNome(q.materiaId, t.id) }}</v-chip>
        </v-chip-group>
        <TeoriaPainel v-if="topicoTeoria" :materia="q.materiaId" :topico="topicoTeoria" />
      </v-card-text>
      <v-divider />
      <v-card-actions class="pa-3">
        <v-spacer /><v-btn color="primary" variant="flat" @click="teoriaAberta = false">Voltar à questão</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
