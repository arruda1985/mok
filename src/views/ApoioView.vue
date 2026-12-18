<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import apoio from '../apoio.json'
import { payloadPix } from '../utils/pix'

// Os dados ficam em src/apoio.json. Método sem dados preenchidos não aparece.
const pix = computed(() => (apoio.pix.chave && apoio.pix.nome && apoio.pix.cidade ? payloadPix(apoio.pix.chave, apoio.pix.nome, apoio.pix.cidade) : ''))
const btc = computed(() => apoio.bitcoin.endereco.trim())
const qr = ref<{ pix?: string; btc?: string }>({})
const copiado = ref('')

onMounted(async () => {
  if (!pix.value && !btc.value) return
  const m = await import('qrcode')
  const QR = m.default ?? m
  const svg = (t: string) => QR.toString(t, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' })
  if (pix.value) qr.value.pix = await svg(pix.value)
  if (btc.value) qr.value.btc = await svg('bitcoin:' + btc.value)
})

async function copiar(k: string, texto: string) {
  try { await navigator.clipboard.writeText(texto); copiado.value = k; setTimeout(() => (copiado.value = ''), 2500) } catch { /* sem permissão: o texto está visível para copiar à mão */ }
}
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-1">Apoie o Mok</h1>
  <p class="text-medium-emphasis mb-6" style="max-width: 640px">
    O Mok é gratuito e não tem anúncios. Se ele está te ajudando a estudar, você pode apoiar o projeto com o valor que quiser,
    para ajudar a manter o servidor no ar e o conteúdo atualizado. O apoio é voluntário e não libera nada a mais: o app é o mesmo para todo mundo.
  </p>

  <v-alert v-if="!pix && !btc" type="info" variant="tonal" text="Os meios de apoio serão divulgados em breve." />

  <v-row>
    <v-col v-if="pix" cols="12" md="6">
      <v-card class="pa-6 h-100">
        <div class="text-h6 mb-3">Pix</div>
        <div v-if="qr.pix" class="qr mx-auto mb-4" v-html="qr.pix" aria-label="QR Code do Pix" />
        <div class="text-caption text-medium-emphasis mb-1">Pix copia e cola</div>
        <v-textarea :model-value="pix" readonly rows="3" auto-grow hide-details variant="outlined" density="compact" class="mb-3" />
        <v-btn color="primary" block :prepend-icon="copiado === 'pix' ? 'mdi-check' : 'mdi-content-copy'" @click="copiar('pix', pix)">
          {{ copiado === 'pix' ? 'Copiado' : 'Copiar código Pix' }}
        </v-btn>
        <div class="text-caption text-medium-emphasis mt-3">Recebedor: {{ apoio.pix.nome }}. Confira o nome no app do seu banco antes de confirmar.</div>
      </v-card>
    </v-col>

    <v-col v-if="btc" cols="12" md="6">
      <v-card class="pa-6 h-100">
        <div class="text-h6 mb-3">Bitcoin</div>
        <div v-if="qr.btc" class="qr mx-auto mb-4" v-html="qr.btc" aria-label="QR Code do endereço Bitcoin" />
        <div class="text-caption text-medium-emphasis mb-1">Endereço</div>
        <v-textarea :model-value="btc" readonly rows="2" auto-grow hide-details variant="outlined" density="compact" class="mb-3" />
        <v-btn color="primary" block :prepend-icon="copiado === 'btc' ? 'mdi-check' : 'mdi-content-copy'" @click="copiar('btc', btc)">
          {{ copiado === 'btc' ? 'Copiado' : 'Copiar endereço' }}
        </v-btn>
        <div class="text-caption text-medium-emphasis mt-3">Rede Bitcoin (on-chain). Confira o endereço antes de enviar: transações em Bitcoin não podem ser desfeitas.</div>
      </v-card>
    </v-col>
  </v-row>
</template>

<style scoped>
/* QR sempre escuro sobre branco, também no tema escuro */
.qr { background: #fff; padding: 12px; border-radius: 8px; width: 232px; height: 232px; }
.qr :deep(svg) { width: 100%; height: 100%; display: block; }
</style>
