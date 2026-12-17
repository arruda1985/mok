<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { destaque, planos, useConta } from '../stores/conta'
import { demo, configurado } from '../lib/supabase'

const conta = useConta()
const route = useRoute()
const router = useRouter()
const carregando = ref('')
const erro = ref('')

const reais = (centavos: number) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const mensal = planos.find((p) => p.meses === 1)
const cards = computed(() => planos.map((p) => ({
  ...p,
  porMes: Math.round(p.precoCentavos / p.meses),
  economia: mensal && p.meses > 1 ? Math.round((1 - p.precoCentavos / (mensal.precoCentavos * p.meses)) * 100) : 0,
  destaque: p.id === destaque,
})))

const beneficios = [
  ['mdi-history', 'Histórico completo', 'Toda questão que você resolveu, com a sua resposta e o gabarito.'],
  ['mdi-chart-bar', 'Estatísticas de todo o seu estudo', 'Acertos e erros por matéria e por tópico, somando todos os dias de estudo.'],
  ['mdi-notebook-edit-outline', 'Caderno de erros permanente', 'Refaça o que errou quando quiser.'],
  ['mdi-devices', 'Em qualquer aparelho', 'Comece no computador e continue no celular.'],
]
const comparacao = [
  ['Questões, teoria e simulados', true],
  ['Resultado de cada simulado', true],
  ['Histórico salvo depois de fechar a aba', false],
  ['Estatísticas da sessão atual', true],
  ['Estatísticas de todo o seu estudo', false],
  ['Exportar o progresso', false],
] as const

async function assinar(id: string) {
  erro.value = ''
  if (!conta.logado) return router.push({ path: '/entrar', query: { voltar: '/planos' } })
  carregando.value = id
  try {
    if (await conta.comprar(id)) router.push('/desempenho')
  } catch (e) { erro.value = (e as Error).message }
  carregando.value = ''
}

// na volta do Stripe o webhook pode levar alguns segundos
onMounted(async () => {
  if (route.query.status !== 'ok') return
  for (let i = 0; i < 10 && !conta.pago; i++) {
    await new Promise((r) => setTimeout(r, 2000))
    if (conta.pronto) await conta.atualizarPlano()
  }
})
</script>

<template>
  <v-alert v-if="route.query.status === 'ok'" :type="conta.pago ? 'success' : 'info'" variant="tonal" class="mb-6"
    :text="conta.pago ? 'Pagamento confirmado. Seu histórico já está sendo salvo.' : 'Pagamento recebido. Aguardando a confirmação; se demorar, recarregue a página.'" />
  <v-alert v-if="route.query.status === 'cancelado'" type="warning" variant="tonal" class="mb-6" text="Pagamento cancelado. Nada foi cobrado." />
  <v-alert v-if="demo" type="warning" variant="tonal" density="compact" class="mb-6"
    text="Modo demonstração: o botão libera o plano sem cobrar. Configure o Supabase e o Stripe para vender de verdade." />

  <div class="text-center mb-8">
    <h1 class="text-h4 text-md-h3 font-weight-bold mb-3">Guarde todo o seu estudo</h1>
    <p class="text-h6 font-weight-regular text-medium-emphasis mx-auto" style="max-width: 620px">
      Seu histórico e suas estatísticas completas, salvos na conta e em qualquer aparelho.
    </p>
    <v-chip v-if="conta.pago" color="success" variant="tonal" prepend-icon="mdi-check-decagram" class="mt-4">
      Plano ativo até {{ new Date(conta.validoAte!).toLocaleDateString('pt-BR') }} · comprar de novo soma o tempo
    </v-chip>
  </div>

  <v-alert v-if="erro" type="error" variant="tonal" class="mb-4" :text="erro" />

  <v-row justify="center" align="stretch">
    <v-col v-for="p in cards" :key="p.id" cols="12" sm="4">
      <v-card class="pa-6 h-100 d-flex flex-column text-center plano" :class="{ 'plano--destaque': p.destaque }">
        <div style="height: 28px">
          <v-chip v-if="p.destaque" color="primary" size="small" variant="flat">Recomendado</v-chip>
        </div>
        <div class="text-h6 mt-2">{{ p.nome }}</div>
        <div class="preco my-3">{{ reais(p.precoCentavos) }}</div>
        <div class="text-body-2 text-medium-emphasis">{{ reais(p.porMes) }} por mês</div>
        <div class="my-3" style="height: 24px">
          <v-chip v-if="p.economia > 0" color="success" size="small" variant="tonal">economize {{ p.economia }}%</v-chip>
        </div>
        <v-spacer />
        <v-btn block size="large" color="primary" :variant="p.destaque ? 'flat' : 'tonal'" :loading="carregando === p.id"
          :disabled="!!carregando || (!configurado && !demo)" @click="assinar(p.id)">
          {{ conta.pago ? 'Adicionar tempo' : 'Quero este' }}
        </v-btn>
      </v-card>
    </v-col>
  </v-row>
  <p class="text-center text-body-2 text-medium-emphasis mt-4">
    <v-icon icon="mdi-lock-outline" size="16" /> Pagamento único, sem renovação automática, processado pelo Stripe.
  </p>

  <v-row class="mt-8">
    <v-col v-for="[icone, titulo, texto] in beneficios" :key="titulo" cols="12" sm="6">
      <div class="d-flex ga-4">
        <v-avatar color="primary" variant="tonal" size="44"><v-icon :icon="icone" /></v-avatar>
        <div><div class="font-weight-medium">{{ titulo }}</div><div class="text-body-2 text-medium-emphasis">{{ texto }}</div></div>
      </div>
    </v-col>
  </v-row>

  <v-card class="mt-10">
    <v-table>
      <thead><tr><th>O que você tem</th><th class="text-center">Grátis</th><th class="text-center">Pago</th></tr></thead>
      <tbody>
        <tr v-for="[nome, gratis] in comparacao" :key="nome">
          <td>{{ nome }}</td>
          <td class="text-center"><v-icon :icon="gratis ? 'mdi-check' : 'mdi-minus'" :color="gratis ? 'success' : undefined" /></td>
          <td class="text-center"><v-icon icon="mdi-check" color="success" /></td>
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>

<style scoped>
.preco { font-size: 2.6rem; font-weight: 700; line-height: 1.1; }
.plano--destaque { border: 2px solid rgb(var(--v-theme-primary)) !important; box-shadow: 0 12px 32px rgba(var(--v-theme-primary), .18) !important; }
</style>
