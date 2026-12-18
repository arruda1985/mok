<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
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
/** E-mail que aguarda confirmação (conta criada, ou login de conta ainda não confirmada). */
const pendente = ref('')
const espera = ref(0) // segundos até poder reenviar
let relogio: ReturnType<typeof setInterval> | undefined
function esperar(s = 60) {
  espera.value = s
  clearInterval(relogio)
  relogio = setInterval(() => { if (--espera.value <= 0) clearInterval(relogio) }, 1000)
}
onBeforeUnmount(() => clearInterval(relogio))

const mensagem = (e: any) => {
  const c = e?.code as string | undefined
  if (c === 'weak_password') return 'Senha fraca demais. Use pelo menos 8 caracteres, misturando letras e números.'
  if (c === 'over_request_rate_limit' || c === 'over_email_send_rate_limit' || e?.status === 429) return 'Muitas tentativas. Aguarde alguns minutos e tente de novo.'
  if (c === 'user_already_exists') return 'Este e-mail já tem conta. Use "Já tenho conta".'
  return criar.value ? 'Não foi possível criar a conta.' : 'E-mail ou senha incorretos.'
}

async function enviar() {
  erro.value = aviso.value = ''
  if (!/\S+@\S+\.\S+/.test(email.value) || senha.value.length < 8) { erro.value = 'Informe um e-mail válido e uma senha com pelo menos 8 caracteres.'; return }
  enviando.value = true
  try {
    if (await conta.entrar(email.value.trim(), senha.value, criar.value)) router.replace((route.query.voltar as string) || '/')
    else { pendente.value = email.value.trim(); esperar() }
  } catch (e: any) {
    if (e?.code === 'email_not_confirmed') { pendente.value = email.value.trim(); esperar(10) }
    else erro.value = mensagem(e)
  }
  enviando.value = false
}

async function reenviar() {
  erro.value = aviso.value = ''
  try { await conta.reenviar(pendente.value); aviso.value = 'Enviamos de novo. Veja também a caixa de spam.'; esperar() } catch (e: any) { erro.value = mensagem(e) }
}
function outroEmail() { pendente.value = ''; erro.value = aviso.value = ''; senha.value = '' }
</script>

<template>
  <v-card v-if="pendente" class="pa-7 mx-auto text-center" max-width="440">
    <v-icon icon="mdi-email-check-outline" size="48" color="primary" class="mb-3" />
    <h1 class="text-h5 font-weight-bold mb-3">Confirme seu e-mail</h1>
    <p class="mb-2">Enviamos um link de confirmação para <strong>{{ pendente }}</strong>.</p>
    <p class="text-medium-emphasis mb-5">Abra o e-mail e clique no link; você volta para cá já com a conta ativa. Se não chegar em alguns minutos, veja o spam.</p>
    <v-alert v-if="erro" type="error" variant="tonal" density="compact" class="mb-3" :text="erro" />
    <v-alert v-if="aviso" type="info" variant="tonal" density="compact" class="mb-3" :text="aviso" />
    <v-btn block color="primary" :disabled="espera > 0" @click="reenviar">{{ espera > 0 ? `Reenviar em ${espera}s` : 'Reenviar e-mail' }}</v-btn>
    <v-btn variant="text" block class="mt-2" @click="outroEmail">Usar outro e-mail</v-btn>
  </v-card>
  <v-card v-else class="pa-7 mx-auto" max-width="440">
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
      <v-btn type="submit" block size="large" color="primary" :loading="enviando" :disabled="!configurado && !demo">{{ criar ? 'Criar conta' : 'Entrar' }}</v-btn>
    </form>
    <v-btn variant="text" block class="mt-3" @click="criar = !criar">{{ criar ? 'Já tenho conta' : 'Criar uma conta grátis' }}</v-btn>
  </v-card>
</template>
