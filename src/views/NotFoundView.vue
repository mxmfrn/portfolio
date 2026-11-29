<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import { site } from '@/content/site'

useHead({
  title: `Page not found | ${site.title}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <section class="not-found">
    <h1>Page not found</h1>
    <p class="muted">This page doesn’t exist, or it has moved.</p>
    <p><RouterLink to="/">Back to the home page</RouterLink></p>
  </section>
</template>

<style scoped>
.not-found h1 {
  font-size: var(--text-xl);
}
</style>
