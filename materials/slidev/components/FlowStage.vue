<script setup>
import { computed } from 'vue'
import { findCapture } from './captureMedia.js'

const props = defineProps({
  kind: { type: String, required: true },
  lead: { type: String, default: '' },
  summaryLabel: { type: String, default: '' },
  summaryText: { type: String, default: '' },
  columns: { type: Array, default: () => [] },
  ioPair: { type: Object, default: null },
  captureStem: { type: String, default: '' },
  captureTitle: { type: String, default: '' },
  captureTag: { type: String, default: '' },
  captureFrame: { type: String, default: '实测画面图位' },
  sideLabel: { type: String, default: '' },
  sideItems: { type: Array, default: () => [] },
  dense: { type: Boolean, default: false },
})

const captureUrl = computed(() => findCapture(props.captureStem))
const hasSplit = computed(() => Boolean(props.captureStem))
</script>

<template>
  <div class="stage-stack flow-stage" :class="{ 'flow-split-mode': hasSplit, 'flow-dense': dense }">
    <p v-if="lead" class="flow-lead">{{ lead }}</p>

    <div class="flow-hero" :class="'flow-hero-' + kind">
      <TeachingFlow :kind="kind" />
    </div>

    <div v-if="hasSplit" class="flow-bottom-split">
      <section class="flow-side-box">
        <div v-if="sideLabel" class="slot-head flow-side-head">
          <strong>{{ sideLabel }}</strong>
        </div>
        <div class="flow-side-list">
          <div v-for="(item, idx) in sideItems" :key="item.title || idx" class="flow-side-item">
            <div class="flow-side-item-head">
              <b v-if="item.num" class="stage-num xs">{{ item.num }}</b>
              <strong>{{ item.title }}</strong>
              <span v-if="item.tag" class="stage-tag">{{ item.tag }}</span>
            </div>
            <p>{{ item.text }}</p>
          </div>
        </div>
      </section>

      <section class="slot-panel flow-capture-panel">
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
          <div v-else class="slot-frame" :aria-label="captureFrame">
            <svg class="slot-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect x="4" y="6" width="28" height="24" rx="2.5" stroke="currentColor" stroke-width="1.6" />
              <path d="M9 14h18M9 20h12M9 25h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            <span class="slot-frame-label">{{ captureFrame }}</span>
          </div>
        </div>
      </section>
    </div>

    <div v-else-if="ioPair" class="flow-io-grid">
      <div class="flow-io-card">
        <span class="stage-pill">{{ ioPair.inputLabel }}</span>
        <strong>{{ ioPair.inputText }}</strong>
      </div>
      <div class="flow-io-arrow" aria-hidden="true">→</div>
      <div class="flow-io-card output">
        <span class="stage-pill soft">{{ ioPair.outputLabel }}</span>
        <strong>{{ ioPair.outputText }}</strong>
      </div>
    </div>

    <div
      v-else-if="columns.length"
      class="flow-cols"
      :style="{ gridTemplateColumns: `repeat(${columns.length}, 1fr)` }"
    >
      <div v-for="col in columns" :key="col.title" class="flow-col-card">
        <div class="flow-col-head">
          <strong>{{ col.title }}</strong>
          <span v-if="col.tag" class="stage-tag">{{ col.tag }}</span>
        </div>
        <span>{{ col.text }}</span>
      </div>
    </div>

    <div v-if="summaryText && !hasSplit" class="stage-summary-bar">
      <span v-if="summaryLabel" class="stage-pill">{{ summaryLabel }}</span>
      <span>{{ summaryText }}</span>
    </div>
  </div>
</template>
