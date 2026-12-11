<script setup>
import { computed } from 'vue'
import docs from '../official/figures.json'
import { findCapture, findOfficial } from './captureMedia.js'

const props = defineProps({
  page: { type: Number, required: true },
  topLabel: { type: String, default: '' },
  topText: { type: String, default: '' },
  topCode: { type: Boolean, default: false },
  topNote: { type: String, default: '' },
  contrastPair: { type: Array, default: () => [] },
  captureStem: { type: String, default: '' },
  captureTitle: { type: String, default: '' },
  captureTag: { type: String, default: '' },
  captureFrame: { type: String, default: '实测结果图位' },
  miniNotes: { type: Array, default: () => [] },
  routes: { type: Array, default: () => [] },
})

const reference = computed(() => docs.figures[String(props.page)])
const officialUrl = computed(() => findOfficial(reference.value?.asset))
const captureUrl = computed(() => findCapture(props.captureStem))

const imgW = computed(() => reference.value?.size[0] || 400)
const imgH = computed(() => reference.value?.size[1] || 300)
const badgeR = computed(() => Math.max(imgW.value, imgH.value) * 0.032)
const pad = computed(() => badgeR.value * 1.4)

const regions = computed(() => {
  if (!reference.value) return []
  const width = imgW.value
  const height = imgH.value
  const r = badgeR.value
  return reference.value.regions.map((region, idx) => {
    const [x, y, w, h] = region.rect
    const nearLeft = x < r * 2.2
    const cx = nearLeft ? x + w + r * 1.15 : x - r * 1.15
    const cy = y + h / 2
    const safeCx = Math.max(r * 0.6, Math.min(width + pad.value - r * 0.8, cx))
    const safeCy = Math.max(r * 0.6, Math.min(height - r * 0.6, cy))
    return {
      ...region,
      num: idx + 1,
      x,
      y,
      w,
      h,
      cx: safeCx,
      cy: safeCy,
    }
  })
})
</script>

<template>
  <div class="stage-stack action-stage" :class="{ 'no-top': !topText && !contrastPair.length }">
    <div v-if="contrastPair.length" class="action-contrast-bar">
      <div v-for="(item, idx) in contrastPair" :key="item.label" class="action-contrast-item" :class="{ alt: idx === 1 }">
        <span class="stage-pill" :class="{ soft: idx === 1 }">{{ item.label }}</span>
        <span>{{ item.text }}</span>
      </div>
    </div>

    <div v-else-if="topText" class="stage-query-bar">
      <div class="stage-query-main">
        <span class="stage-pill">{{ topLabel }}</span>
        <code v-if="topCode" class="stage-query-code">{{ topText }}</code>
        <strong v-else>{{ topText }}</strong>
      </div>
      <span v-if="topNote" class="stage-query-ref">{{ topNote }}</span>
    </div>

    <div class="action-main">
      <section class="action-control-panel">
        <div class="entry-panel-head">
          <span class="stage-kicker">{{ reference.location }}</span>
          <span class="entry-zoom-hint">点击看原图</span>
        </div>

        <div class="action-control-visual">
          <a
            class="annotated-link"
            :href="officialUrl"
            target="_blank"
            rel="noopener"
            :aria-label="'打开完整截图：' + reference.label"
          >
            <svg
              class="annotated-svg"
              :viewBox="`${-pad} ${-pad * 0.5} ${imgW + pad * 2} ${imgH + pad}`"
              role="img"
              :aria-label="reference.label"
            >
              <image :href="officialUrl" x="0" y="0" :width="imgW" :height="imgH" />
              <rect
                x="0"
                y="0"
                :width="imgW"
                :height="imgH"
                fill="none"
                stroke="#d9dce4"
                stroke-width="1"
                vector-effect="non-scaling-stroke"
              />
              <g v-for="r in regions" :key="r.title">
                <rect
                  :x="r.x"
                  :y="r.y"
                  :width="r.w"
                  :height="r.h"
                  rx="2"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="4"
                  vector-effect="non-scaling-stroke"
                />
                <rect
                  :x="r.x"
                  :y="r.y"
                  :width="r.w"
                  :height="r.h"
                  rx="2"
                  fill="none"
                  stroke="#0033ff"
                  stroke-width="2.2"
                  vector-effect="non-scaling-stroke"
                />
                <circle
                  :cx="r.cx"
                  :cy="r.cy"
                  :r="badgeR"
                  fill="#0033ff"
                  stroke="#ffffff"
                  stroke-width="1.6"
                  vector-effect="non-scaling-stroke"
                />
                <text
                  :x="r.cx"
                  :y="r.cy"
                  fill="#ffffff"
                  :font-size="badgeR * 1.25"
                  font-weight="700"
                  font-family="Arial, sans-serif"
                  text-anchor="middle"
                  dominant-baseline="central"
                >{{ r.num }}</text>
              </g>
            </svg>
          </a>
        </div>

        <div class="action-steps">
          <div v-for="r in regions" :key="r.title" class="action-step-row">
            <b class="stage-num sm">{{ r.num }}</b>
            <div>
              <strong>{{ r.title }}</strong>
              <span>{{ r.description }}</span>
            </div>
          </div>
        </div>
      </section>

      <section v-if="routes.length" class="action-routes-panel">
        <div class="slot-head">
          <strong>测试输入与预期出口</strong>
          <span class="stage-tag">3 条分支映射</span>
        </div>
        <div class="action-routes-list">
          <article v-for="(rt, idx) in routes" :key="rt.query" class="action-route-card">
            <div class="action-route-top">
              <span class="action-route-q">
                <b class="stage-num sm">{{ idx + 1 }}</b>
                <strong>{{ rt.query }}</strong>
              </span>
              <span class="action-route-dest">→ {{ rt.branch }}</span>
            </div>
            <p>{{ rt.desc }}</p>
          </article>
        </div>
      </section>

      <section v-else class="action-right-stack">
        <div v-if="miniNotes.length" class="action-mini-grid">
          <div v-for="note in miniNotes" :key="note.label" class="action-mini-card">
            <strong>{{ note.label }}</strong>
            <span>{{ note.text }}</span>
          </div>
        </div>

        <div class="slot-panel action-live-slot">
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
                <path d="M9 13h18M9 18.5h13M9 24h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
              <span class="slot-frame-label">{{ captureFrame }}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
