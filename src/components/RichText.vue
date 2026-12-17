<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ text: string }>()
// Texto simples com blocos de código entre ``` ```.
const partes = computed(() =>
  props.text.split(/```\n?/).map((t, i) => ({ code: i % 2 === 1, t: t.replace(/\n$/, '') })).filter((p) => p.t.trim()))
</script>
<template>
  <div class="rich">
    <template v-for="(p, i) in partes" :key="i">
      <pre v-if="p.code" class="rich-code"><code>{{ p.t }}</code></pre>
      <template v-else>
        <p v-for="(par, j) in p.t.split('\n\n')" :key="j" style="white-space: pre-line">{{ par }}</p>
      </template>
    </template>
  </div>
</template>
