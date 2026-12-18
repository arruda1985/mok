<script setup lang="ts">
import { useConta } from '../stores/conta'
const conta = useConta()
</script>

<template>
  <v-alert v-if="!conta.guarda" type="info" variant="tonal" density="compact" class="mb-5">
    Sem conta, isto vale só enquanto a aba está aberta. Entre (é grátis) para somar todos os seus dias de estudo.
    <router-link to="/entrar" class="text-primary font-weight-medium">Guardar meu histórico</router-link>
  </v-alert>
</template>
