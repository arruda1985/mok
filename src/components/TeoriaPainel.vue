<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { useData } from '../stores/data'

const props = defineProps<{ materia: string; topico: string }>()
const data = useData()
const teoria = computed(() => data.teoria[props.materia]?.[props.topico])
const limpo = (h: string) => DOMPurify.sanitize(h, { ADD_ATTR: ['target'] })
const inline = (s: string) => limpo(marked.parseInline(s) as string)
const html = computed(() => (teoria.value?.conteudo ? limpo(marked.parse(teoria.value.conteudo) as string) : ''))
</script>

<template>
  <template v-if="teoria">
    <v-alert v-if="teoria.status !== 'revisado'" type="warning" variant="tonal" density="compact" class="mb-4"
      text="Rascunho gerado por IA, ainda não revisado. Confira nas fontes ao final antes de confiar em detalhes." />
    <p v-if="teoria.resumo" class="text-body-1 mb-4">{{ teoria.resumo }}</p>
    <div class="theory" v-html="html" />
    <template v-if="teoria.pontosCobrados?.length">
      <div class="text-h6 mt-6 mb-1">O que a banca cobra</div>
      <ul class="pl-5"><li v-for="p in teoria.pontosCobrados" :key="p" v-html="inline(p)" /></ul>
    </template>
    <template v-if="teoria.pegadinhas?.length">
      <div class="text-h6 mt-6 mb-1">Pegadinhas</div>
      <ul class="pl-5"><li v-for="p in teoria.pegadinhas" :key="p" v-html="inline(p)" /></ul>
    </template>
    <template v-if="teoria.fontes?.length">
      <v-divider class="my-4" />
      <div class="text-h6 mb-1">Fontes</div>
      <ul class="pl-5 text-body-2">
        <li v-for="f in teoria.fontes" :key="f.url"><a :href="f.url" target="_blank" rel="noopener">{{ f.titulo }}</a></li>
      </ul>
    </template>
  </template>
  <div v-else class="text-center py-8">
    <v-icon icon="mdi-book-edit-outline" size="40" class="mb-2 text-medium-emphasis" />
    <div class="text-medium-emphasis">A teoria deste tópico ainda não foi escrita.</div>
    <div class="text-caption text-medium-emphasis">Enquanto isso, use as questões do tópico como guia do que a banca cobra.</div>
  </div>
</template>
