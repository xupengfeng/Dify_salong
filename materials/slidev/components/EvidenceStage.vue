<script setup>
import { computed } from 'vue'
import { findCapture } from './captureMedia.js'

const props = defineProps({
  topLabel: { type: String, default: '' },
  topText: { type: String, default: '' },
  topNote: { type: String, default: '' },
  specs: { type: Array, default: () => [] },
  cases: { type: Array, default: () => [] },
  casesTitle: { type: String, default: '测试输入与预期依据' },
  slots: { type: Array, required: true },
  fallbackStem: { type: String, default: '' },
})

const singleFallbackUrl = computed(() => findCapture(props.fallbackStem))
const resolvedSlots = computed(() => {
  const mapped = props.slots.map(s => ({
    ...s,
    url: findCapture(s.stem),
  }))
  const anySpecific = mapped.some(s => s.url)
  if (!anySpecific && singleFallbackUrl.value) {
    return [{
      ...mapped[0],
      title: mapped.map(s => s.title).join(' / '),
      url: singleFallbackUrl.value,
    }]
  }
  return mapped
})
</script>

<template>
  <div class="stage-stack evidence-stage">
    <div v-if="topText" class="stage-query-bar">
      <div class="stage-query-main">
        <span class="stage-pill">{{ topLabel }}</span>
        <strong>{{ topText }}</strong>
      </div>
      <span v-if="topNote" class="stage-query-ref">{{ topNote }}</span>
    </div>

    <div class="evidence-main">
      <section class="evidence-left">
        <div v-if="specs.length" class="evidence-spec-list">
          <article v-for="(item, idx) in specs" :key="item.label" class="evidence-spec-card">
            <div class="evidence-spec-head">
              <b class="stage-num sm">{{ idx + 1 }}</b>
              <strong>{{ item.label }}</strong>
              <span v-if="item.tag" class="stage-tag">{{ item.tag }}</span>
            </div>
            <p>{{ item.text }}</p>
          </article>
        </div>

        <div v-else class="evidence-cases-panel">
          <div class="slot-head">
            <strong>{{ casesTitle }}</strong>
            <span class="stage-tag">{{ cases.length }} 项验收基准</span>
          </div>
          <div class="evidence-cases-list">
            <article v-for="(c, idx) in cases" :key="c.query" class="evidence-case-card">
              <div class="evidence-case-q">
                <b class="stage-num sm">{{ idx + 1 }}</b>
                <strong>{{ c.query }}</strong>
              </div>
              <div class="evidence-case-exp">
                <span class="evidence-exp-label">{{ c.expLabel || '预期依据' }}</span>
                <span>{{ c.expected }}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="evidence-right" :class="{ dual: resolvedSlots.length > 1 }">
        <article v-for="slot in resolvedSlots" :key="slot.stem" class="slot-panel evidence-slot">
          <div class="slot-head">
            <strong>{{ slot.title }}</strong>
            <span v-if="slot.tag" class="stage-tag">{{ slot.tag }}</span>
          </div>
          <div class="slot-body" :class="{ filled: !!slot.url }">
            <a
              v-if="slot.url"
              class="slot-img-link"
              :href="slot.url"
              target="_blank"
              rel="noopener"
              :aria-label="'查看原图：' + slot.title"
            >
              <img :src="slot.url" :alt="slot.title">
            </a>
            <div v-else class="slot-frame" :class="{ horizontal: resolvedSlots.length > 1 }" :aria-label="slot.frame || '实测结果图位'">
              <svg class="slot-icon" :class="{ sm: resolvedSlots.length > 1 }" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect x="4" y="6" width="28" height="24" rx="2.5" stroke="currentColor" stroke-width="1.6" />
                <path d="M9 13h18M9 18.5h13M9 24h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
              <span class="slot-frame-label">{{ slot.frame || '实测结果图位' }}</span>
            </div>
          </div>
        </article>
      </section>
    </div>
  </div>
</template>
