<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

// Deterministic hand-drawn pen paths for the meeting note sheet, corner fold, emphasis underlines and column arrows.
const paperFill = 'M48 248.6C188 247.3 332 249.2 474 248.1L518 292C518.9 396 517.2 500 518.1 602C362 603.1 204 601.2 48.2 602.1C47.2 484 48.8 366 48 248.6Z'
const paperStroke = 'M48.2 248.6C188 247.1 332 249.3 474.2 248.1C489 262.8 503.6 277.3 518.1 292.2C519 396 517.1 500 518.2 601.9C362 603.2 204 601.1 48.3 602C47.2 484 48.9 366 48.2 248.6Z'
const foldFlap = 'M474.2 248.1C473.6 263 474.4 277.8 474.8 291.6C489.2 292.3 503.6 291.4 518.1 292.2Z'
const foldCrease = 'M474.2 248.1C473.5 262.8 474.3 277.8 474.8 291.6C489.4 292.4 503.8 291.4 518.1 292.2'
const foldShade = 'M478 299L482 295 M488 299L492 295 M498 299L502 295 M508 299L512 295'
const paperRule = 'M64 302.4C208 301.2 352 303.1 498 301.8'

// Step 1 deadline underlines ("周五前" and "时间还没定") & Step 2 deferred-item underline ("暂时没有决定")
const deadlineMarks = [
  { main: 'M203 365.4C231 362.5 260 362.3 289 364.6', echo: 'M214 369.4C238 367.9 262 367.8 282 368.9' },
  { main: 'M63 475.5C110 472.2 158 472.1 205 474.7', echo: 'M78 479.4C120 477.7 162 477.6 196 478.9' },
]
const deferredMark = {
  main: 'M63 585.4C119 582.1 176 582.0 233 584.6',
  echo: 'M80 589.3C130 587.6 180 587.5 222 588.8',
}

// Softened curved pen arrows mapping the two extracted meeting items into the structured table.
const mappingArrows = [
  { shaft: 'M532 346.5C562 339.5 593 339.8 623 344.2', head: 'M608 334.8C613.5 338.8 618.5 341.8 623.5 344.2C618.2 347.2 613 350.6 607.5 354.5' },
  { shaft: 'M532 442.5C562 436.2 593 436.5 623 440.4', head: 'M608 431.2C613.5 435 618.5 438 623.5 440.4C618.2 443.5 613 446.8 607.5 450.6' },
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="会议记录与待办清单">
    <title>会议记录与待办清单</title>
    <desc v-if="step === 0">对照会议原文，确定哪些事项进入清单，哪些期限有依据。</desc>
    <desc v-else>小林周五前整理指南，小周检查投影设备，后者的期限未明确。{{ step >= 2 ? '签到尚未决定，不纳入清单。' : '' }}</desc>
    <text x="64" y="183" style="font-size: 29px" class="heavy">哪些事项能写进待办清单？</text>

    <!-- The source is a hand-drawn folded note sheet; the right-hand table stays crisp and structured. -->
    <g stroke-linecap="round" stroke-linejoin="round">
      <path :d="paperFill" fill="#F7F9FD" stroke="none"/>
      <path :d="foldFlap" fill="#E6EEFC" stroke="none"/>
      <path :d="foldShade" fill="none" stroke="#66758A" stroke-width="1.3" stroke-opacity="0.38"/>
      <path :d="paperStroke" fill="none" stroke="#8596AE" stroke-width="2"/>
      <path :d="foldCrease" fill="none" stroke="#7B8DA6" stroke-width="1.8"/>
      <path :d="paperRule" fill="none" stroke="#C5D0E0" stroke-width="1.5"/>
    </g>

    <text x="646" y="246" class="source">{{ step ? '实测输出整理' : '清单字段' }}</text>
    <g style="font-size: 22px" font-weight="700">
      <text x="64" y="285">会议记录节选</text>
      <text x="646" y="285">待办事项</text>
      <text x="918" y="285">负责人</text>
      <text x="1096" y="285">期限</text>
    </g>
    <path d="M646 302H1216" class="fine"/>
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
      <!-- Softened hand-drawn arrows between source note and structured output table -->
      <g v-for="(arr, idx) in mappingArrows" :key="idx" fill="none"
         :stroke="step === 1 ? 'var(--blue)' : 'var(--line)'"
         stroke-linecap="round" stroke-linejoin="round">
        <path :d="arr.shaft" :stroke-width="step === 1 ? 2.8 : 2.2"/>
        <path :d="arr.head" :stroke-width="step === 1 ? 2.8 : 2.2"/>
      </g>

      <!-- Step 1: hand-drawn blue underlines on the two deadline phrases (withdrawn at step 2) -->
      <g v-if="step === 1" fill="none" stroke="var(--blue)" stroke-linecap="round">
        <template v-for="(mark, idx) in deadlineMarks" :key="idx">
          <path :d="mark.main" stroke-width="3.2"/>
          <path :d="mark.echo" stroke-width="1.4" stroke-opacity="0.42"/>
        </template>
      </g>

      <path d="M646 394H1216 M646 491H1216" class="fine"/>
      <g style="font-size: 28px">
        <text x="646" y="354">整理借阅指南</text><text x="918" y="354">小林</text>
        <text x="646" y="450">检查投影设备</text><text x="918" y="450">小周</text>
        <text x="1096" y="354" class="heavy" :class="{ accent: step === 1 }">周五前</text>
        <text x="1096" y="450" class="heavy" :class="{ accent: step === 1 }">未明确</text>
      </g>
    </g>
    <g v-if="step >= 2">
      <!-- Step 2: hand-drawn emphasis moves cleanly to "暂时没有决定" -->
      <g fill="none" stroke="var(--blue)" stroke-linecap="round">
        <path :d="deferredMark.main" stroke-width="3.2"/>
        <path :d="deferredMark.echo" stroke-width="1.4" stroke-opacity="0.42"/>
      </g>
      <text x="578" y="552" text-anchor="middle" class="heavy hint">暂不收录</text>
      <text x="646" y="555" class="accent heavy" style="font-size: 25px">是否增加签到环节还在讨论中。</text>
      <text x="64" y="661" style="font-size: 27px" class="heavy">确定收录规则和输出字段后，下次会议就能复用同一流程。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .question { fill: var(--muted); font-size: 26px; }
</style>
