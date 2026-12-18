<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConta } from '../stores/conta'
import { configurado, demo } from '../lib/supabase'

const conta = useConta()
const route = useRoute()
const router = useRouter()
const criar = ref(false)
const email = ref('')
const senha = ref('')
const erro = ref('')
const aviso = ref('')
const enviando = ref(false)

async function enviar() {
  erro.value = aviso.value = ''
  if (!/\S+@\S+\.\S+/.test(email.value) || senha.value.length < 8) { erro.value = 'Informe um e-mail válido e uma senha com pelo menos 8 caracteres.'; return }
  enviando.value = true
  try {
    if (await conta.entrar(email.value.trim(), senha.value, criar.value)) router.replace((route.query.voltar as string) || '/')
    else aviso.value = 'Enviamos um link para o seu e-mail. Confirme para entrar.'
  } catch { erro.value = criar.value ? 'Não foi possível criar a conta.' : 'E-mail ou senha incorretos.' }
  enviando.value = false
}
</script>

<template>
  <v-card class="pa-7 mx-auto" max-width="440">
    <h1 class="text-h5 font-weight-bold mb-3">{{ criar ? 'Criar conta' : 'Entrar' }}</h1>
    <v-alert v-if="route.query.voltar" type="info" variant="tonal" density="compact" class="mb-4" text="Esta área usa o seu histórico de estudo, por isso precisa de conta. A conta é grátis." />
    <p class="text-medium-emphasis mb-2">Com a conta você:</p>
    <ul class="text-medium-emphasis mb-5 ps-5">
      <li>guarda o histórico de simulados e respostas, de qualquer aparelho;</li>
      <li>vê o seu desempenho por matéria e tópico;</li>
      <li>usa o Caderno de erros, o Quiz, o Guia e a lista Para revisar com tudo o que já resolveu.</li>
    </ul>
    <v-alert v-if="demo" type="warning" variant="tonal" density="compact" class="mb-4" text="Demonstração: qualquer e-mail e senha servem; nada é enviado." />
    <v-alert v-else-if="!configurado" type="warning" variant="tonal" density="compact" class="mb-4" text="Contas ainda não configuradas neste site." />
    <form @submit.prevent="enviar">
      <v-text-field v-model="email" label="E-mail" type="email" autocomplete="email" />
      <v-text-field v-model="senha" label="Senha" type="password" :autocomplete="criar ? 'new-password' : 'current-password'" />
      <v-alert v-if="erro" type="error" variant="tonal" density="compact" class="mb-3" :text="erro" />
      <v-alert v-if="aviso" type="info" variant="tonal" density="compact" class="mb-3" :text="aviso" />
      <v-btn type="submit" block size="large" color="primary" :loading="enviando" :disabled="!configurado && !demo">{{ criar ? 'Criar conta' : 'Entrar' }}</v-btn>
    </form>
    <v-btn variant="text" block class="mt-3" @click="criar = !criar">{{ criar ? 'Já tenho conta' : 'Criar uma conta grátis' }}</v-btn>
  </v-card>
</template>
