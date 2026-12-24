<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const lensClip = 'p17-venn-lens-' + useId()

// Fixed teaching candidate sets (non-lab, unsorted, no scores)
const vector = ['甲', '乙']
const fullText = ['乙', '丙']
const union = ['甲', '乙', '丙']

// Exact circular Venn geometry centered around local (0, 0)
const radius = 134
const offset = 76

// Subtle, deterministic pen-ink closed contours matching exact r=128 (step 0) and r=134 (steps 1–2)
// ±1.1 px gentle organic deviation preserves mathematical circle geometry while lending fountain-pen warmth.
const sepCircleA = 'M0 -128.4C71.2 -128.8 128.6 -71.0 128.2 0.3C127.7 71.4 70.6 128.5 -0.4 128.1C-71.4 127.7 -128.5 70.6 -128.1 -0.4C-127.7 -71.2 -70.6 -127.9 0.8 -128.4'
const sepCircleB = 'M0 -127.8C71.0 -128.2 128.2 -70.5 128.4 0.5C128.6 71.3 71.0 128.4 0.2 128.2C-70.9 128.0 -128.4 71.0 -128.2 -0.2C-128.0 -71.1 -70.9 -127.5 -0.6 -127.8'
const vennLeft = 'M-76 -134.5C-1.4 -134.9 58.6 -74.3 58.2 0.4C57.8 74.8 -2.1 134.6 -76.5 134.1C-150.7 133.6 -210.5 73.8 -210.1 -0.5C-209.7 -74.6 -149.8 -134.0 -75.0 -134.5'
const vennRight = 'M76 -133.8C150.4 -134.2 210.3 -73.8 210.5 0.6C210.7 74.7 150.2 134.5 75.8 134.2C1.5 133.9 -58.5 74.2 -58.2 -0.2C-57.9 -74.4 1.8 -133.4 75.2 -133.8'

// Deterministic 45° sparse hand-drawn diagonal hatch lines (Δc=13 -> ~9.2 px perpendicular spacing)
// clipped to the exact Venn lens. Each stroke carries a subtle pen bow so it reads like ink hatching.
const hatchStrokes = Array.from({ length: 26 }, (_, idx) => {
  const c = -162 + idx * 13
  const x1 = -72
  const y1 = c + 72
  const x2 = 72
  const y2 = c - 72
  const midX = idx % 2 === 0 ? 1.5 : -1.3
  const midY = c + (idx % 3 === 0 ? -1.4 : 1.2)
  return `M${x1} ${y1}Q${midX} ${midY} ${x2} ${y2}`
})
</script>

<template>
  <!-- T02 persistent scope qualifier across ALL 3 reading states -->
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="向量检索与全文检索两路召回候选集合、交集乙归并以及按片段标识去重并集的演进图">
    <title>向量检索、全文检索与混合召回</title>
    <desc v-if="step === 0">候选集合教学示例（非实测分路日志）：向量检索返回甲、乙，全文检索返回乙、丙，共四项候选，未排序且无分数。</desc>
    <desc v-else-if="step === 1">突出两路交集乙（均源自表一第 3 行），说明按片段标识识别同一片段，两路命中不保证排名或适用性。</desc>
    <desc v-else>按片段标识去重合并为甲、乙、丙三个独立候选片段，等待后续排序与筛选。</desc>
    <DialogueAvatar speaker="user" x="64" y="144"/>
    <text x="116" y="174" class="heavy" style="font-size:25px">{{ question }}</text>

    <!-- ==================== LEFT COLUMN: TWO RETRIEVAL CHANNELS & CLAUSE IDENTITY LEGEND ==================== -->
    <g>
      <text x="64" y="258" class="heavy" style="font-size:25px">向量检索</text>
      <text x="504" y="258" text-anchor="end" class="hint heavy" style="font-size:20px">甲、乙</text>
      <path d="M64 276H504" class="fine"/>
      <text x="64" y="317" style="font-size:21px">比较查询和片段的语义向量。</text>
      <text x="64" y="353" style="font-size:20px">“排队等书”和“已预约”意思相近，</text>
      <text x="64" y="389" style="font-size:20px">但“无人预约”也可能被召回。</text>

      <text x="64" y="468" class="heavy" style="font-size:25px">全文检索</text>
      <text x="504" y="468" text-anchor="end" class="hint heavy" style="font-size:20px">乙、丙</text>
      <path d="M64 486H504" class="fine"/>
      <text x="64" y="527" style="font-size:21px">按分词后的词项匹配并排序。</text>
      <text x="64" y="563" style="font-size:20px">“普通图书”和“预约”都是检索线索。</text>
      <text x="64" y="599" style="font-size:20px">逾期条款也含“普通图书”，可能入选。</text>
    </g>

    <g>
      <text x="874" y="240" text-anchor="middle" class="heavy" style="font-size:23px">
        {{ step === 0 ? '两路各返回两项候选' : step === 1 ? '哪一段同时被两路命中？' : '按片段标识合并，4 项候选留下 3 段' }}
      </text>

      <!-- Set graphic center (cx=874, cy=420) -->
      <g transform="translate(874 420)" text-anchor="middle">
        <!-- STEP 0: Two Separate Candidate Sets ({甲, 乙} and {乙, 丙}), strictly equal visual weight -->
        <g v-if="step === 0">
          <g v-for="(route, i) in [
                { title: '向量检索集合', items: vector, cx: -160, contour: sepCircleA },
                { title: '全文检索集合', items: fullText, cx: 160, contour: sepCircleB },
              ]" :key="route.title" :transform="`translate(${route.cx} 0)`">
            <text y="-146" class="hint heavy" style="font-size:19px">{{ route.title }}</text>
            <circle :r="128" fill="#F8FAFC" stroke="none"/>
            <path :d="route.contour" fill="none" stroke="#66758A" stroke-width="2.3" stroke-linecap="round"/>
            <g v-for="(id, j) in route.items" :key="id" :transform="`translate(${j ? 54 : -54} -8)`">
              <text class="heavy" style="font-size:34px">{{ id }}</text>
              <text y="32" style="font-size:18px">{{ rules[id].brief }}</text>
              <text y="55" class="source" style="font-size:16px">表一第 {{ rules[id].row }} 行</text>
            </g>
          </g>
          <text y="198" class="accent heavy" style="font-size:21px">这 4 项候选来自几段独立原文？</text>
        </g>

        <!-- STEPS 1–2: Intersecting Venn sets with 45° hand-drawn hatch in intersection & clean text knockout -->
        <g v-else>
          <text x="-126" y="-148" class="hint heavy" style="font-size:18.5px">向量检索</text>
          <text x="126" y="-148" class="hint heavy" style="font-size:18.5px">全文检索</text>

          <defs>
            <!-- Exact intersection lens clip: left circle AND right circle -->
            <clipPath :id="lensClip">
              <circle :cx="-offset" :r="radius"/>
            </clipPath>
            <clipPath :id="lensClip + '-r'">
              <circle :cx="offset" :r="radius"/>
            </clipPath>
          </defs>

          <!-- Intersection fill + 45° sparse hand-drawn hatch strictly inside left ∩ right lens -->
          <g :clip-path="`url(#${lensClip})`">
            <g :clip-path="`url(#${lensClip}-r)`">
              <rect x="-80" y="-140" width="160" height="280" :fill="step === 1 ? '#EDF2FF' : '#F6F8FC'"/>
              <g fill="none" stroke-linecap="round"
                 :stroke="step === 1 ? '#0033FF' : '#66758A'"
                 :stroke-width="step === 1 ? 1.8 : 1.4"
                 :stroke-opacity="step === 1 ? 0.30 : 0.14">
                <path v-for="(d, idx) in hatchStrokes" :key="idx" :d="d"/>
              </g>
              <!-- Seamless same-tint squircle keeps all three lines of "乙" text completely clear of hatch strokes -->
              <rect x="-49" y="-39" width="98" height="94" rx="34" ry="34" :fill="step === 1 ? '#EDF2FF' : '#F6F8FC'"/>
            </g>
          </g>

          <!-- Outer circle subtle fountain-pen contours -->
          <path :d="vennLeft" fill="none" :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
                :stroke-width="step === 2 ? 2.4 : 2.1" stroke-linecap="round"/>
          <path :d="vennRight" fill="none" :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
                :stroke-width="step === 2 ? 2.4 : 2.1" stroke-linecap="round"/>

          <!-- Step 1: subtle blue emphasis specifically along the intersection lens rim -->
          <g v-if="step === 1" :clip-path="`url(#${lensClip})`">
            <path :d="vennRight" fill="none" stroke="var(--blue)" stroke-width="2.7" stroke-linecap="round"/>
          </g>
          <g v-if="step === 1" :clip-path="`url(#${lensClip}-r)`">
            <path :d="vennLeft" fill="none" stroke="var(--blue)" stroke-width="2.7" stroke-linecap="round"/>
          </g>

          <!-- Candidate items: Step 1 highlights intersection 乙; Step 2 shifts equal focus to all three merged items -->
          <g v-for="(id, i) in union" :key="'s1-' + id" :transform="`translate(${(i - 1) * 134} -8)`">
            <text class="heavy" :class="{ accent: step === 1 && id === '乙' }" style="font-size:34px">{{ id }}</text>
            <text y="32" :class="{ 'accent heavy': step === 1 && id === '乙', heavy: step === 2 }" style="font-size:17.5px">{{ rules[id].brief }}</text>
            <text y="55" :class="step === 1 && id === '乙' ? 'accent' : 'source'" style="font-size:16px">表一第 {{ rules[id].row }} 行</text>
          </g>

          <text y="196" class="accent heavy" style="font-size:20px">
            {{ step === 1 ? '两路都命中表一第 3 行，即片段乙。' : '乙只保留一份，甲、乙、丙一起进入后续排序。' }}
          </text>
        </g>
      </g>
    </g>
  </svg>
</template>
