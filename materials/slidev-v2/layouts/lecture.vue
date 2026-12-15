<script setup>
defineProps({ frontmatter: { type: Object, required: true } })
</script>

<template>
  <article class="lecture" :aria-label="frontmatter.title">
    <header v-if="frontmatter.folio" class="lecture-head">
      <span>{{ frontmatter.section || '第一章　Dify 平台认知' }}</span>
      <span class="lecture-no">{{ frontmatter.folio }}</span>
      <h1>{{ frontmatter.title }}</h1>
    </header>
    <slot />
  </article>
</template>
