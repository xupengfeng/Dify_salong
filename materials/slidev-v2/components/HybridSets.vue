<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const mask = 'p17-venn-mask-' + useId()
const tip = 'p17-arrow-' + useId()
const blueTip = 'p17-blue-' + useId()

// Fixed teaching candidate sets (non-lab, unsorted, no scores)
const vector = ['甲', '乙']
const fullText = ['乙', '丙']
const union = ['甲', '乙', '丙']
const common = ['乙']

// Exact circular Venn geometry centered around local (0, 0)
const radius = 134
const offset = 76
const h = Math.sqrt(radius ** 2 - offset ** 2)
const unionOutline = `M0 ${-h.toFixed(2)} A${radius} ${radius} 0 1 0 0 ${h.toFixed(2)} A${radius} ${radius} 0 1 0 0 ${-h.toFixed(2)}Z`
</script>

<template>
  <!-- T02 persistent scope qualifier across ALL 3 reading states -->
  <p class="scope">候选集合教学示例 · 非实测分路日志</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="向量检索与全文检索两路召回候选集合、交集乙归并以及按片段标识去重并集的演进图">
    <title>向量检索、全文检索与混合召回</title>
    <desc v-if="step === 0">候选集合教学示例（非实测分路日志）：向量检索返回甲、乙，全文检索返回乙、丙，共四项候选，未排序且无分数。</desc>
    <desc v-else-if="step === 1">突出两路交集乙（均源自表一第 3 行），说明按片段标识识别同一片段，两路命中不保证排名或适用性。</desc>
    <desc v-else>按片段标识去重合并为甲、乙、丙三个独立候选片段，等待后续排序与筛选。</desc>
    <defs>
      <marker :id="tip" markerWidth="11" markerHeight="10" refX="10" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="blueTip" markerWidth="11" markerHeight="10" refX="10" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== SHARED PROBLEM BANNER ==================== -->
    <g>
      <rect x="64" y="155" width="90" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="109" y="175" text-anchor="middle" class="accent heavy" style="font-size:16.5px">本课问题</text>
      <text x="168" y="178" class="heavy" style="font-size:25px">{{ question }}</text>
    </g>

    <!-- ==================== LEFT COLUMN: TWO RETRIEVAL CHANNELS & CLAUSE IDENTITY LEGEND ==================== -->
    <g>
      <!-- Channel 1: Vector Retrieval -->
      <rect x="64" y="206" width="446" height="148" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
      <rect x="82" y="222" width="112" height="28" rx="14" fill="#F8FAFC" stroke="#66758A" stroke-width="1.2"/>
      <text x="138" y="242" text-anchor="middle" class="heavy" style="font-size:17px">向量检索</text>
      <text x="492" y="242" text-anchor="end" class="hint heavy" style="font-size:17.5px">候选：{ 甲, 乙 }</text>
      <text x="82" y="284" style="font-size:19.5px">比较查询与片段的语义向量相似度。</text>
      <text x="82" y="317" class="hint" style="font-size:17.5px">捕捉近义表达（如“排队等书”↔“已预约”）。</text>
      <text x="82" y="344" class="source" style="font-size:15.5px">语义相近仍可能同时召回反义条件条款甲。</text>

      <!-- Channel 2: Full-Text Retrieval (explicitly concept of term matching + ranking, NOT strict exact match) -->
      <rect x="64" y="370" width="446" height="148" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
      <rect x="82" y="386" width="112" height="28" rx="14" fill="#F8FAFC" stroke="#66758A" stroke-width="1.2"/>
      <text x="138" y="406" text-anchor="middle" class="heavy" style="font-size:17px">全文检索</text>
      <text x="492" y="406" text-anchor="end" class="hint heavy" style="font-size:17.5px">候选：{ 乙, 丙 }</text>
      <text x="82" y="448" style="font-size:19.5px">基于分词词项匹配与词项相关排序机制。</text>
      <text x="82" y="481" class="hint" style="font-size:17.5px">匹配“普通图书”“预约”等词（非严格等值）。</text>
      <text x="82" y="508" class="source" style="font-size:15.5px">逾期条款丙因含“普通图书”也可能被词项召回。</text>

      <!-- Shared Clause Identity Legend (L1 table 1 rows 1–3, tracking 丙 newly introduced here) -->
      <rect x="64" y="534" width="446" height="84" rx="9" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
      <text x="82" y="560" class="hint heavy" style="font-size:16.5px">本课 L1 片段标识对照（片段身份 ≠ 名次）</text>
      <text x="82" y="596" style="font-size:16px">
        <tspan class="heavy">甲</tspan><tspan style="fill:#485568; font-size:15.5px"> 行2·无人预约　</tspan>
        <tspan class="heavy" :class="{ accent: step === 1 }">乙</tspan><tspan :class="step === 1 ? 'accent heavy' : ''" :style="step === 1 ? 'font-size:15.5px' : 'fill:#485568; font-size:15.5px'"> 行3·已被预约　</tspan>
        <tspan class="heavy">丙</tspan><tspan style="fill:#485568; font-size:15.5px"> 行1·已逾期</tspan>
      </text>
    </g>

    <!-- ==================== RIGHT PANEL: SET EVOLUTION (SEPARATE -> INTERSECTION -> DEDUPED UNION) ==================== -->
    <g>
      <rect x="532" y="206" width="684" height="412" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>

      <!-- Panel top bar: explicit state + no-ranking/no-score guardrail -->
      <text x="554" y="239" class="heavy" :class="{ accent: step === 2 }" style="font-size:20.5px">
        {{ step === 0 ? '① 分路返回候选集合（共 4 项）' : step === 1 ? '② 识别两路交集（同一片段标识）' : '③ 按片段标识去重并集（3 个独立片段）' }}
      </text>
      <rect x="1030" y="218" width="166" height="27" rx="13.5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="1113" y="237" text-anchor="middle" class="hint" style="font-size:15.5px">集合合并 · 未排序无分</text>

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
              <text y="55" class="source" style="font-size:15px">表一第 {{ rules[id].row }} 行</text>
            </g>
          </g>
          <text y="170" class="hint heavy" style="font-size:17.5px">
            两路合计返回 4 项候选 —— 请先辨认重复项，判断实际对应几段独立原文？
          </text>
        </g>

        <!-- STEP 1: Intersecting Venn Diagram highlighting Intersection 乙 -->
        <g v-else-if="step === 1">
          <text x="-126" y="-148" class="hint heavy" style="font-size:18.5px">向量检索</text>
          <text x="126" y="-148" class="hint heavy" style="font-size:18.5px">全文检索</text>

          <defs>
            <clipPath :id="mask">
              <circle :cx="-offset" :r="radius"/>
            </clipPath>
          </defs>
          <circle :cx="offset" :r="radius" :clip-path="`url(#${mask})`" fill="var(--tint)"/>
          <circle :cx="-offset" :r="radius" fill="none" stroke="#66758A" stroke-width="2.2"/>
          <circle :cx="offset" :r="radius" fill="none" stroke="#66758A" stroke-width="2.2"/>

          <g v-for="(id, i) in union" :key="'s1-' + id" :transform="`translate(${(i - 1) * 134} -8)`">
            <text class="heavy" :class="{ accent: common.includes(id) }" style="font-size:34px">{{ id }}</text>
            <text y="32" :class="{ 'accent heavy': common.includes(id) }" style="font-size:17.5px">{{ rules[id].brief }}</text>
            <text y="54" :class="common.includes(id) ? 'accent' : 'source'" style="font-size:14.5px">表一第 {{ rules[id].row }} 行</text>
          </g>

          <!-- Intersection identity callout -->
          <rect x="-184" y="150" width="368" height="32" rx="16" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
          <text y="171" class="accent heavy" style="font-size:16.5px">交集乙：同一片段标识，按标识归并去重</text>
        </g>

        <!-- STEP 2: Deduplicated Union Contour {甲, 乙, 丙} -->
        <g v-else>
          <text y="-148" class="accent heavy" style="font-size:19px">混合召回 · 去重候选集合（4 项 → 3 段）</text>
          <path :d="unionOutline" fill="var(--tint)" stroke="var(--blue)" stroke-width="3"/>

          <g v-for="(id, i) in union" :key="'s2-' + id" :transform="`translate(${(i - 1) * 134} -8)`">
            <text class="heavy" style="font-size:34px">{{ id }}</text>
            <text y="32" style="font-size:17.5px">{{ rules[id].brief }}</text>
            <text y="54" class="source" style="font-size:14.5px">表一第 {{ rules[id].row }} 行</text>
          </g>

          <rect x="-296" y="150" width="592" height="32" rx="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.3"/>
          <text y="171" class="hint heavy" style="font-size:15.5px">按片段标识去重（非按分数或字面去重）；混合检索不等同于简单求并集</text>
        </g>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & T02 PERSISTENT QUALIFIER ==================== -->
    <g class="heavy" style="font-size:22.5px">
      <text v-if="step === 0" x="64" y="658">
        两路合计返回 4 项候选（未排序、无分值）；请先判断其中实际对应几段独立原文。
      </text>
      <text v-else-if="step === 1" x="64" y="658" class="accent">
        两路均命中乙（表一第 {{ rules.乙.row }} 行），按标识归并留一份（4 项实为 3 段）；同中不保名次或适用。
      </text>
      <text v-else x="64" y="658">
        4 项去重合并为 3 个独立片段 { 甲, 乙, 丙 } 送入后续排序与筛选；适用性仍须核对原文条件。
      </text>
    </g>
    <text x="64" y="692" class="source" style="font-size:17.5px">
      候选集合教学示例 · 非实测分路日志（与 P28 实测第 3 项为第二节区分，不将丙视作实测第三名）。
    </text>
  </svg>
</template>
