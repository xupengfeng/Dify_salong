<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const mask = 'p17-venn-mask-' + useId()

// Fixed teaching candidate sets (non-lab, unsorted, no scores)
const vector = ['甲', '乙']
const fullText = ['乙', '丙']
const union = ['甲', '乙', '丙']
const common = ['乙']

// Exact circular Venn geometry centered around local (0, 0)
const radius = 134
const offset = 76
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
        <!-- STEP 0: Two Separate Candidate Sets ({甲, 乙} and {乙, 丙}) -->
        <g v-if="step === 0">
          <g v-for="(route, i) in [
                { title: '向量检索集合', items: vector, cx: -160 },
                { title: '全文检索集合', items: fullText, cx: 160 },
              ]" :key="route.title" :transform="`translate(${route.cx} 0)`">
            <text y="-146" class="hint heavy" style="font-size:19px">{{ route.title }}</text>
            <circle :r="128" fill="#F8FAFC" stroke="#66758A" stroke-width="2.2"/>
            <g v-for="(id, j) in route.items" :key="id" :transform="`translate(${j ? 54 : -54} -8)`">
              <text class="heavy" style="font-size:34px">{{ id }}</text>
              <text y="32" style="font-size:18px">{{ rules[id].brief }}</text>
              <text y="55" class="source" style="font-size:16px">表一第 {{ rules[id].row }} 行</text>
            </g>
          </g>
          <text y="198" class="accent heavy" style="font-size:21px">这 4 项候选来自几段独立原文？</text>
        </g>

        <!-- Keep both source sets visible when the overlap is deduplicated. -->
        <g v-else>
          <text x="-126" y="-148" class="hint heavy" style="font-size:18.5px">向量检索</text>
          <text x="126" y="-148" class="hint heavy" style="font-size:18.5px">全文检索</text>

          <defs>
            <clipPath :id="mask">
              <circle :cx="-offset" :r="radius"/>
            </clipPath>
          </defs>
          <circle :cx="offset" :r="radius" :clip-path="`url(#${mask})`" fill="var(--tint)"/>
          <circle v-for="cx in [-offset, offset]" :key="cx" :cx="cx" :r="radius" fill="none"
                  :stroke="step === 2 ? 'var(--blue)' : '#66758A'" stroke-width="2"/>

          <g v-for="(id, i) in union" :key="'s1-' + id" :transform="`translate(${(i - 1) * 134} -8)`">
            <text class="heavy" :class="{ accent: common.includes(id) }" style="font-size:34px">{{ id }}</text>
            <text y="32" :class="{ 'accent heavy': common.includes(id) }" style="font-size:17.5px">{{ rules[id].brief }}</text>
            <text y="55" :class="common.includes(id) ? 'accent' : 'source'" style="font-size:16px">表一第 {{ rules[id].row }} 行</text>
          </g>

          <text y="196" class="accent heavy" style="font-size:20px">
            {{ step === 1 ? '两路都命中表一第 3 行，即片段乙。' : '乙只保留一份，甲、乙、丙一起进入后续排序。' }}
          </text>
        </g>
      </g>
    </g>
  </svg>
</template>
