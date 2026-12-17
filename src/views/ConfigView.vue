<script setup lang="ts">
import { ref } from 'vue'
import { useProgress } from '../stores/progress'
import { useConta } from '../stores/conta'

const progress = useProgress()
const conta = useConta()
const msg = ref('')
const limpar = ref(false)

function exportar() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([progress.exportar()], { type: 'application/json' }))
  a.download = `mok-progresso-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
}
async function importar(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return
  try { progress.importar(await f.text()); msg.value = 'Progresso importado.' } catch { msg.value = 'Arquivo inválido.' }
}
</script>

<template>
  <h1 class="text-h4 font-weight-bold mb-6">Configurações</h1>
  <v-card v-if="!conta.pago" class="pa-6 mb-4">
    <div class="text-h6 mb-1">Seu progresso</div>
    <p class="text-medium-emphasis mb-4">No plano grátis ele vale só enquanto esta aba está aberta. No plano pago fica salvo na sua conta e pode ser exportado.</p>
    <v-btn color="primary" to="/planos">Ver planos</v-btn>
  </v-card>
  <v-card v-else class="pa-6 mb-4">
    <div class="text-h6 mb-1">Backup do progresso</div>
    <p class="text-medium-emphasis mb-4">{{ conta.local ? 'Seu histórico fica salvo neste computador, no arquivo dados/mok.db. Para uma cópia de segurança rode npm run backup; aqui você exporta um JSON.' : 'Seu histórico fica salvo na sua conta. Exporte se quiser uma cópia.' }}</p>
    <div class="d-flex flex-wrap ga-3 align-center">
      <v-btn color="primary" prepend-icon="mdi-download" @click="exportar">Exportar</v-btn>
      <v-btn variant="tonal" prepend-icon="mdi-upload" tag="label">Importar<input type="file" accept="application/json" hidden @change="importar" /></v-btn>
      <span class="text-body-2">{{ msg }}</span>
    </div>
  </v-card>
  <v-card class="pa-6">
    <div class="text-h6 mb-1">Zerar progresso</div>
    <p class="text-medium-emphasis mb-4">{{ progress.tentativas.length }} respostas e {{ progress.sessoes.length }} simulados salvos.</p>
    <v-btn color="error" variant="tonal" prepend-icon="mdi-delete-outline" @click="limpar = true">Apagar tudo</v-btn>
  </v-card>
  <v-dialog v-model="limpar" max-width="400">
    <v-card class="pa-5">
      <div class="text-h6 mb-2">Apagar todo o progresso?</div>
      <p class="text-medium-emphasis mb-4">Isso não pode ser desfeito. Exporte um backup antes se quiser.</p>
      <div class="d-flex justify-end ga-2"><v-btn variant="text" @click="limpar = false">Cancelar</v-btn>
        <v-btn color="error" @click="progress.limpar(); limpar = false">Apagar</v-btn></div>
    </v-card>
  </v-dialog>
</template>
