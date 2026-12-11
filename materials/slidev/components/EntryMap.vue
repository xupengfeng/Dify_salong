<script setup>
import { computed } from 'vue'
import docs from '../official/figures.json'
import { findCapture, findOfficial } from './captureMedia.js'

const props = defineProps({
  page: { type: Number, required: true },
  testInput: { type: String, default: '' },
  testLabel: { type: String, default: '测试输入' },
  testNote: { type: String, default: '' },
  summaryLabel: { type: String, default: '' },
  summaryText: { type: String, default: '' },
  downloads: { type: Array, default: () => [] },
  captureStem: { type: String, default: '' },
  captureLabel: { type: String, default: '' },
  wideLeft: { type: Boolean, default: false },
})

const reference = computed(() => docs.figures[String(props.page)])
const officialUrl = computed(() => findOfficial(reference.value?.asset))
const localCapture = computed(() => findCapture(props.captureStem))

const imgW = computed(() => reference.value?.size[0] || 400)
const imgH = computed(() => reference.value?.size[1] || 300)
const badgeR = computed(() => Math.max(imgW.value, imgH.value) * 0.025)
const pad = computed(() => badgeR.value * 1.45)

const isTallImage = computed(() => imgW.value / imgH.value < 1.25)

const regions = computed(() => {
  if (!reference.value) return []
  const width = imgW.value
  const height = imgH.value
  const r = badgeR.value
  return reference.value.regions.map((region, idx) => {
    const [x, y, w, h] = region.rect
    const padX = Math.min(w * 0.12, 16)
    const padY = Math.min(h * 0.28, 12)
    const left = Math.max(0, x - padX)
    const top = Math.max(0, y - padY)
    const cropWidth = Math.min(width, x + w + padX) - left
    const cropHeight = Math.min(height, y + h + padY) - top
    const pinAbove = (y + h / 2) / height > 0.55
    const cx = x + w / 2
    const cy = pinAbove ? y - r * 1.15 : y + h + r * 1.15
    return {
      ...region,
      num: idx + 1,
      x,
      y,
      w,
      h,
      left,
      top,
      cropWidth,
      cropHeight,
      cx,
      cy,
    }
  })
})
</script>

<template>
  <div class="stage-stack entry-stage">
    <div v-if="testInput" class="stage-query-bar">
      <div class="stage-query-main">
        <span class="stage-pill">{{ testLabel }}</span>
        <strong>{{ testInput }}</strong>
      </div>
      <span v-if="testNote" class="stage-query-ref">{{ testNote }}</span>
    </div>

    <div class="entry-main" :class="{ 'entry-tall': isTallImage, 'entry-wide-left': wideLeft }">
      <section class="entry-overview-panel">
        <div class="entry-panel-head">
          <span class="stage-kicker">{{ reference.location }}</span>
          <span class="entry-zoom-hint">点击看原图</span>
        </div>

        <div class="entry-overview-body">
          <a
            v-if="localCapture"
            class="slot-img-link"
            :href="localCapture"
            target="_blank"
            rel="noopener"
            :aria-label="'查看实测截图：' + (captureLabel || reference.label)"
          >
            <img :src="localCapture" :alt="captureLabel || reference.label">
          </a>
          <a
            v-else
            class="annotated-link"
            :href="officialUrl"
            target="_blank"
            rel="noopener"
            :aria-label="'打开完整截图：' + reference.label"
          >
            <svg
              class="annotated-svg"
              :viewBox="`${-pad} ${-pad} ${imgW + pad * 2} ${imgH + pad * 2}`"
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
      </section>

      <section class="entry-details">
        <article
          v-for="r in regions"
          :key="r.title"
          class="entry-card"
          :class="{ compact: regions.length >= 3 }"
        >
          <div class="entry-crop">
            <svg :viewBox="`0 0 ${r.cropWidth} ${r.cropHeight}`" role="img" :aria-label="r.title">
              <svg :width="r.cropWidth" :height="r.cropHeight" overflow="hidden">
                <image
                  :href="officialUrl"
                  :x="-r.left"
                  :y="-r.top"
                  :width="imgW"
                  :height="imgH"
                />
                <rect
                  :x="r.x - r.left"
                  :y="r.y - r.top"
                  :width="r.w"
                  :height="r.h"
                  rx="2"
                  fill="none"
                  stroke="var(--accent)"
                  stroke-width="2"
                  vector-effect="non-scaling-stroke"
                />
              </svg>
            </svg>
          </div>
          <div class="entry-card-copy">
            <div class="entry-card-title">
              <b class="stage-num sm">{{ r.num }}</b>
              <strong>{{ r.title }}</strong>
            </div>
            <p>{{ r.description }}</p>
          </div>
        </article>
      </section>
    </div>

    <div v-if="downloads.length" class="download-bar">
      <span class="stage-pill">下载教学文件</span>
      <div class="download-links">
        <a
          v-for="file in downloads"
          :key="file.href"
          class="download-chip"
          :href="file.href"
          download
        >
          <strong>{{ file.label }}</strong>
          <span v-if="file.meta">{{ file.meta }}</span>
        </a>
      </div>
    </div>

    <div v-else-if="summaryText" class="stage-summary-bar">
      <span v-if="summaryLabel" class="stage-pill">{{ summaryLabel }}</span>
      <span>{{ summaryText }}</span>
    </div>
  </div>
</template>
