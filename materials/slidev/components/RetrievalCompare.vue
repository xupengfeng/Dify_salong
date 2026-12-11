<script setup>
import { computed } from 'vue'

const captures = import.meta.glob('../captures/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function findCapture(stem) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const url = captures[`../captures/${stem}.${ext}`]
    if (url) return url
  }
  return ''
}

const slots = computed(() => [
  {
    key: 'A',
    title: '知识库 A 的召回片段',
    tag: '原表 · 默认分段',
    image: findCapture('17-a'),
  },
  {
    key: 'B',
    title: '知识库 B 的召回片段',
    tag: '清洗稿 · 自定义分段',
    image: findCapture('17-b'),
  },
])

const metrics = [
  { label: '目标表行', desc: '是否命中表一第 2 行' },
  { label: '命中名次', desc: '目标片段在结果中的排位' },
  { label: '预约条件', desc: '是否保留“未到期且无人预约”' },
  { label: '服务对象', desc: '保留“普通图书”而非“同上”' },
]
</script>

<template>
  <div class="stage-stack stage-p17">
    <div class="stage-query-bar">
      <div class="stage-query-main">
        <span class="stage-pill">测试输入</span>
        <strong>“普通图书没到期、没人预约，在哪续借？”</strong>
      </div>
      <span class="stage-query-ref">同题检索对照 · 基准：表一第 2 行</span>
    </div>

    <section class="slot-grid">
      <article v-for="slot in slots" :key="slot.key" class="slot-panel">
        <div class="slot-head">
          <strong>{{ slot.title }}</strong>
          <span class="stage-tag">{{ slot.tag }}</span>
        </div>

        <div class="slot-body" :class="{ filled: !!slot.image }">
          <a
            v-if="slot.image"
            class="slot-img-link"
            :href="slot.image"
            target="_blank"
            rel="noopener"
            :aria-label="'查看原图：' + slot.title"
          >
            <img :src="slot.image" :alt="slot.title">
          </a>
          <div v-else class="slot-frame" aria-label="可替换的结果图位">
            <svg class="slot-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect x="4" y="6" width="28" height="24" rx="2.5" stroke="currentColor" stroke-width="1.6" />
              <path d="M9 13h18M9 18.5h13M9 24h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            <span class="slot-frame-label">检索结果图位</span>
          </div>
        </div>
      </article>
    </section>

    <section class="compare-strip" aria-label="对比维度">
      <div v-for="item in metrics" :key="item.label" class="compare-cell">
        <strong>{{ item.label }}</strong>
        <span>{{ item.desc }}</span>
      </div>
    </section>
  </div>
</template>
