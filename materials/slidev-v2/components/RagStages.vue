<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const arrow = 'rag-arrow-' + useId()
const focus = 'rag-focus-' + useId()
</script>

<template>
  <p class="scope">检索增强生成 · RAG</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="借阅指南入库与本轮问题">
    <title>资料预先入库，作答时取回条款</title>
    <desc>入库时整理原文、保留出处并建立索引。本轮检索取回的条款与读者原问一起进入回答模型。</desc>
    <defs>
      <marker :id="arrow" markerWidth="14" markerHeight="14" refX="13" refY="7" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L14 7L0 14Z" fill="var(--line)"/>
      </marker>
      <marker :id="focus" markerWidth="16" markerHeight="16" refX="15" refY="8" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L16 8L0 16Z" fill="var(--blue)"/>
      </marker>
    </defs>
    <text x="64" y="188" class="heavy" style="font-size: 29px">{{ question }}</text>
    <path d="M64 397H1216" class="fine"/>
    <text x="64" y="282" class="heavy" style="font-size: 28px">提问前</text>
    <text x="64" y="326" class="hint">离线入库</text>

    <g class="line" stroke-linejoin="round">
      <path d="M285 242H329L345 258V312H285Z M329 242V258H345 M297 272H333 M297 285H333 M297 298H318"/>
      <path d="M518 247H587V264H518Z M518 272H587V289H518Z M518 297H587V314H518Z"/>
      <ellipse cx="786" cy="250" rx="44" ry="12"/>
      <path d="M742 250V300C742 317 830 317 830 300V250 M742 275C742 292 830 292 830 275"/>
    </g>
    <g class="line" :marker-end="`url(#${arrow})`">
      <path d="M372 278H488"/><path d="M615 278H711"/>
    </g>
    <g text-anchor="middle" style="font-size: 25px">
      <text x="315" y="359">L1 借阅指南</text>
      <text x="552" y="359">分段并保留出处</text>
      <text x="786" y="359">建立索引</text>
    </g>
    <g class="hint">
      <text x="912" y="267">第一节 · 表一</text>
      <text x="912" y="309" class="hint">甲　第{{ rules.甲.row }}行　未到期、{{ rules.甲.brief }}</text>
      <text x="912" y="351" class="hint">乙　第{{ rules.乙.row }}行　未到期、{{ rules.乙.brief }}</text>
    </g>

    <text x="64" y="488" class="heavy" style="font-size: 28px">{{ step ? '提问后' : '知识利用' }}</text>
    <text x="64" y="532" class="hint">{{ step ? '在线问答' : '三种方式' }}</text>
    <g v-if="step === 0" style="font-size: 25px">
      <text x="253" y="474" class="heavy">直接提供全文</text>
      <text x="474" y="474">每次将短指南全文放入模型输入，占用上下文空间。</text>
      <text x="253" y="536" class="heavy">RAG</text>
      <text x="474" y="536">按问题检索，只把选中的条款送入上下文。</text>
      <text x="253" y="598" class="heavy">微调</text>
      <text x="474" y="598">用训练样本更新模型或适配器参数，改变模型行为。</text>
      <text x="64" y="667" class="heavy" style="font-size: 26px">文档入库为检索准备资料和索引，不会训练回答模型。</text>
    </g>
    <g v-else>
      <text x="253" y="492" style="font-size: 27px" class="heavy">读者原问</text>
      <text x="553" y="492" text-anchor="middle" class="heavy" style="font-size: 27px">检索</text>
      <text x="435" y="465" text-anchor="middle" class="hint">检索句</text>
      <path class="line" d="M376 483H503" :marker-end="`url(#${arrow})`"/>
      <path d="M742 290H709Q701 290 701 298V379Q701 387 693 387H561Q553 387 553 395V452"
            class="line" :marker-end="`url(#${arrow})`"/>
      <text x="756" y="463" text-anchor="middle" class="hint">选入的条款与出处</text>
      <path d="M601 483H919" :class="step === 1 ? 'line' : 'emphasis'"
            :marker-end="`url(#${step === 1 ? arrow : focus})`"/>
      <g v-if="step === 2">
        <path d="M309 510V559Q309 567 317 567H919" class="emphasis" :marker-end="`url(#${focus})`"/>
        <text x="604" y="551" class="accent heavy" text-anchor="middle" style="font-size: 23px">原问中的条件</text>
      </g>
      <rect x="927" y="441" width="289" height="152" rx="5" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <text x="1072" y="501" text-anchor="middle" style="font-size: 28px" class="heavy">回答模型</text>
      <text x="1072" y="550" class="hint" text-anchor="middle">{{ step === 1 ? '读取检索到的条款' : '核对条件，依据原文回答' }}</text>
    </g>
    <text v-if="step === 1" x="64" y="666" style="font-size: 26px">检索提供规则。生成回答时，还需要从原问中读取业务条件。</text>
    <text v-if="step === 2" x="64" y="666" class="heavy" style="font-size: 27px">依据乙（表一第 {{ rules.乙.row }} 行），{{ rules.乙.action }}</text>
  </svg>
</template>
