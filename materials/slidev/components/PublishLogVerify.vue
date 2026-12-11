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

const appImage = computed(() => findCapture('27-app'))
const logImage = computed(() => findCapture('27-log'))

const panels = computed(() => [
  {
    key: 'app',
    title: '发布端回答与引用',
    image: appImage.value,
    frameLabel: '发布端画面图位',
    anchors: [
      { num: 1, text: '用户提问' },
      { num: 2, text: '展开引用' },
      { num: 3, text: '最终回复' },
    ],
  },
  {
    key: 'log',
    title: '同次运行日志',
    image: logImage.value,
    frameLabel: '运行日志画面图位',
    anchors: [
      { num: 1, text: '会话输入' },
      { num: 2, text: '召回片段' },
      { num: 3, text: '节点路径' },
    ],
  },
])

const links = [
  {
    num: 1,
    title: '问题',
    pair: '发布端用户提问 ↔ 日志同次会话输入',
  },
  {
    num: 2,
    title: '出处',
    pair: '发布端展开引用 ↔ 日志召回片段与上下文',
  },
  {
    num: 3,
    title: '节点路径',
    pair: '回复 ↔ 分类→改写→检索→分支→回答',
  },
]
</script>

<template>
  <div class="stage-stack stage-p27">
    <div class="stage-query-bar">
      <div class="stage-query-main">
        <span class="stage-pill">验收输入</span>
        <strong>“普通图书已经被预约，还能续借吗？”</strong>
      </div>
      <span class="stage-query-ref">核对表一第 3 行 · 同次会话交叉核对</span>
    </div>

    <section class="slot-grid verify-grid">
      <article v-for="panel in panels" :key="panel.key" class="slot-panel">
        <div class="slot-head verify-head">
          <strong>{{ panel.title }}</strong>
          <div class="verify-chips">
            <span v-for="anchor in panel.anchors" :key="anchor.num" class="verify-chip">
              <b class="stage-num xs">{{ anchor.num }}</b>{{ anchor.text }}
            </span>
          </div>
        </div>

        <div class="slot-body" :class="{ filled: !!panel.image }">
          <a
            v-if="panel.image"
            class="slot-img-link"
            :href="panel.image"
            target="_blank"
            rel="noopener"
            :aria-label="'查看原图：' + panel.title"
          >
            <img :src="panel.image" :alt="panel.title">
          </a>
          <div v-else class="slot-frame verify-frame" :aria-label="panel.frameLabel">
            <svg class="slot-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect x="4" y="6" width="28" height="24" rx="2.5" stroke="currentColor" stroke-width="1.6" />
              <path v-if="panel.key === 'app'" d="M9 13h14M9 19h18M9 24.5h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              <path v-else d="M10 13h5m6 0h5M10 19h16M10 24.5h8m4 0h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            <span class="slot-frame-label">{{ panel.frameLabel }}</span>
          </div>
        </div>
      </article>
    </section>

    <section class="verify-map" aria-label="交叉验收对应关系">
      <div v-for="item in links" :key="item.num" class="verify-map-item">
        <div class="verify-map-title">
          <b class="stage-num sm">{{ item.num }}</b>
          <strong>{{ item.title }}</strong>
        </div>
        <span>{{ item.pair }}</span>
      </div>
    </section>
  </div>
</template>
