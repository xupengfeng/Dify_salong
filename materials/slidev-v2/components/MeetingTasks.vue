<script setup>
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="会议记录与待办清单">
    <title>会议记录与待办清单</title>
    <desc v-if="step === 0">对照会议原文，确定哪些事项进入清单，哪些期限有依据。</desc>
    <desc v-else>小林周五前整理指南，小周检查投影设备，后者的期限未明确。{{ step >= 2 ? '签到尚未决定，不纳入清单。' : '' }}</desc>
    <text x="64" y="183" style="font-size: 29px" class="heavy">哪些事项能写进待办清单？</text>

    <!-- The source is a document. Only the extracted records point into the table. -->
    <path d="M48 248H474L518 292V602H48Z" fill="#F7F9FD" stroke="#C9D3E4" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M474 248V292H518" stroke="#A3B4CE" fill="#E3EBFB" stroke-width="1.6" stroke-linejoin="round"/>
    <text x="646" y="246" class="source">{{ step ? '实测输出整理' : '清单字段' }}</text>
    <g style="font-size: 22px" font-weight="700">
      <text x="64" y="285">会议记录节选</text>
      <text x="646" y="285">待办事项</text>
      <text x="918" y="285">负责人</text>
      <text x="1096" y="285">期限</text>
    </g>
    <path d="M64 302H498 M646 302H1216" class="fine"/>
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
      <FlowArrow v-for="y in [344, 440]" :key="y" :points="[[536, y], [620, y]]"
                 kind="outline" color="var(--blue)" :head="21" :weight="2.4"/>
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
      <text x="578" y="552" text-anchor="middle" class="heavy hint">暂不收录</text>
      <text x="646" y="555" class="accent heavy" style="font-size: 25px">是否增加签到环节还在讨论中。</text>
      <text x="64" y="661" style="font-size: 27px" class="heavy">确定收录规则和输出字段后，下次会议就能复用同一流程。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .question { fill: var(--muted); font-size: 26px; }
</style>
