<script setup>
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import docs from '../official/figures.json'

const props = defineProps({
  frontmatter: Object, page: Number, section: String, capture: String, detail: String,
  mode: { type: String, default: 'split' },
})
const number = computed(() => String(props.page).padStart(2, '0'))
const { total } = useNav()
const figures = import.meta.glob('../captures/*.png', { eager: true, query: '?url', import: 'default' })
const localCapture = computed(() => figures['../captures/' + number.value + '.png'])
const originals = import.meta.glob('../official/*.png', { eager: true, query: '?url', import: 'default' })
const reference = computed(() => !localCapture.value && docs.figures[props.page])
const original = computed(() => reference.value && originals['../official/' + reference.value.asset.split('/').pop()])
const figure = computed(() => localCapture.value || original.value)
</script>

<template>
  <article class="salon" :class="['mode-' + mode, { populated: figure, documented: reference }]">
    <header><span>{{ section }}</span><span>AI 共性技术微沙龙</span></header>
    <img v-if="mode === 'cover'" class="cover-mark" src="/salon/beihang-white.png" alt="北京航空航天大学">
    <div v-if="mode === 'cover'" class="cover-product"><img src="/salon/dify.svg" alt="Dify"></div>
    <h1 v-if="frontmatter.coverLines"><span v-for="line in frontmatter.coverLines" :key="line">{{ line }}</span></h1>
    <h1 v-else>{{ frontmatter.title }}</h1>
    <main>
      <div class="lesson">
        <template v-if="mode === 'focus'">
          <FocusFields v-if="reference" :reference="reference" :image="original" />
          <img v-else-if="localCapture" :src="localCapture" class="local-focus" :alt="capture">
        </template>
        <slot />
        <div v-if="mode === 'focus' && reference?.pending" class="pending">待补实测　{{ reference.pending }}</div>
      </div>
      <figure v-if="capture && mode !== 'focus'" :class="{ ready: figure }">
        <template v-if="reference">
          <a class="image-link" :href="original" target="_blank" rel="noopener" :aria-label="'查看原图：' + reference.label">
            <img :src="original" :alt="reference.label">
          </a>
          <div v-if="reference.pending" class="pending">待补实测　{{ reference.pending }}</div>
        </template>
        <img v-else-if="figure" :src="figure" :alt="capture">
        <template v-else>
          <small>待补素材</small>
          <strong>{{ capture }}</strong>
          <span>{{ detail }}</span>
        </template>
      </figure>
    </main>
    <footer><span>{{ section === '认识 Dify 平台' ? "Dify 与 AI 应用开发" : "图书馆借阅问答" }}</span><span>{{ number }} / {{ total }}</span></footer>
  </article>
</template>
