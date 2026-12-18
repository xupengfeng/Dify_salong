<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const arrow = 'p02-arrow-' + useId()
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="会议记录与待办清单">
    <title>会议记录与待办清单</title>
    <desc v-if="step === 0">对照会议原文，确定哪些事项进入清单，哪些期限有依据。</desc>
    <desc v-else>小林周五前整理指南，小周检查投影设备，后者的期限未明确。{{ step >= 2 ? '签到尚未决定，不纳入清单。' : '' }}</desc>
    <defs>
      <marker :id="arrow" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="16"
              refX="12" refY="8" orient="auto">
        <path d="M1 2L11 8L1 14" class="line"/>
      </marker>
    </defs>
    <text x="64" y="183" style="font-size: 27px">应用固化字段规范与缺项规则，模型据此从会议原文提取结构化待办。</text>

    <text x="646" y="246" class="source">{{ step ? '实测输出整理' : '清单字段' }}</text>
    <g style="font-size: 22px" font-weight="700">
      <text x="64" y="285">会议记录节选</text>
      <text x="646" y="285">待办事项</text>
      <text x="918" y="285">负责人</text>
      <text x="1096" y="285">期限</text>
    </g>
    <path d="M64 302H505 M646 302H1216" class="fine"/>
    <g style="font-size: 28px">
      <text x="64" y="354">小林负责在<tspan :class="{ accent: step === 1, heavy: step === 1 }">周五前</tspan>整理借阅指南，</text>
      <text x="64" y="423">小周负责检查投影设备，</text>
      <text x="64" y="464" :class="{ accent: step === 1, heavy: step === 1 }">时间还没定。</text>
      <text x="64" y="533">大家还讨论了是否增加签到环节，</text>
      <text x="64" y="574" :class="{ accent: step >= 2, heavy: step >= 2 }">暂时没有决定。</text>
    </g>

    <g v-if="step === 0">
      <text x="646" y="383" class="question">仅收录已明确执行的事项。</text>
      <text x="646" y="439" class="question">原文缺失期限时保留缺失标记。</text>
    </g>
    <g v-else>
      <g class="line" :marker-end="`url(#${arrow})`">
        <path d="M531 344H604"/><path d="M531 440H604"/>
      </g>
      <path v-if="step === 1" d="M204 364H288 M64 474H204" class="emphasis"/>
      <path d="M646 394H1216 M646 491H1216" class="fine"/>
      <g style="font-size: 28px">
        <text x="646" y="354">整理借阅指南</text><text x="918" y="354">小林</text>
        <text x="646" y="450">检查投影设备</text><text x="918" y="450">小周</text>
        <text x="1096" y="354" class="heavy" :class="{ accent: step === 1 }">周五前</text>
        <text x="1096" y="450" class="heavy" :class="{ accent: step === 1 }">未明确</text>
      </g>
    </g>
    <g v-if="step >= 2">
      <path d="M531 545H559 M559 535V555" class="line"/>
      <text x="646" y="555" class="accent heavy" style="font-size: 25px">签到环节尚属未决讨论，按规则不纳入清单。</text>
      <text x="64" y="661" style="font-size: 27px" class="heavy">固化任务规则与输出字段后，更换输入即可复用同一流程。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .question { fill: var(--muted); font-size: 26px; }
</style>
