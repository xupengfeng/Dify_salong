<script setup>
import { computed } from 'vue'
import { findCapture } from './captureMedia.js'

const props = defineProps({
  cards: { type: Array, required: true },
  summaryLabel: { type: String, default: '' },
  summaryText: { type: String, default: '' },
  captureStem: { type: String, default: '' },
  captureTitle: { type: String, default: '' },
  captureTag: { type: String, default: '' },
  captureFrame: { type: String, default: '实测运行图位' },
})

const captureUrl = computed(() => findCapture(props.captureStem))
</script>

<template>
  <div class="stage-stack cmp-stage" :class="{ 'has-capture': !!captureStem }">
    <section
      class="cmp-card-grid"
      :style="{ gridTemplateColumns: `repeat(${cards.length}, 1fr)` }"
    >
      <article
        v-for="card in cards"
        :key="card.title"
        class="cmp-col-card"
        :class="{ accent: card.accent }"
      >
        <div class="cmp-col-head">
          <div class="cmp-col-title">
            <b v-if="card.num" class="stage-num sm">{{ card.num }}</b>
            <strong>{{ card.title }}</strong>
          </div>
          <span v-if="card.tag" class="stage-tag" :class="{ solid: card.tagAccent }">{{ card.tag }}</span>
        </div>

        <dl class="cmp-col-rows">
          <div v-for="row in card.rows" :key="row.label">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>
      </article>
    </section>

    <section v-if="captureStem" class="slot-panel cmp-capture-band">
      <div class="slot-head">
        <strong>{{ captureTitle }}</strong>
        <span v-if="captureTag" class="stage-tag">{{ captureTag }}</span>
      </div>
      <div class="slot-body" :class="{ filled: !!captureUrl }">
        <a
          v-if="captureUrl"
          class="slot-img-link"
          :href="captureUrl"
          target="_blank"
          rel="noopener"
          :aria-label="'查看原图：' + captureTitle"
        >
          <img :src="captureUrl" :alt="captureTitle">
        </a>
        <div v-else class="slot-frame horizontal" :aria-label="captureFrame">
          <svg class="slot-icon sm" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="4" y="6" width="28" height="24" rx="2.5" stroke="currentColor" stroke-width="1.6" />
            <path d="M9 14h18M9 20h13M9 25h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <span class="slot-frame-label">{{ captureFrame }}</span>
        </div>
      </div>
    </section>

    <div v-else-if="summaryText" class="stage-summary-bar">
      <span v-if="summaryLabel" class="stage-pill">{{ summaryLabel }}</span>
      <span>{{ summaryText }}</span>
    </div>
  </div>
</template>
