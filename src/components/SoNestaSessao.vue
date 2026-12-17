<script setup lang="ts">
import { useConta } from '../stores/conta'
const conta = useConta()
</script>

<template>
  <v-alert v-if="!conta.pago" type="info" variant="tonal" density="compact" class="mb-5">
    No plano grátis isto vale só enquanto a aba está aberta; o plano pago soma todos os seus dias de estudo.
    <router-link to="/planos" class="text-primary font-weight-medium">Guardar meu histórico</router-link>
  </v-alert>
</template>
