<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const canvas = '/evidence/meeting-workflow.png'
</script>

<template>
  <p class="scope">实机截图 · 会议待办 Workflow</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="三节点实测工作流和数据来源">
    <title>沿连线看执行，沿变量看取值</title>
    <desc>用户输入、LLM、输出三个节点顺序执行。下方放大的是同一画布的输入和输出变量。排查问题仅为假设。</desc>
    <g class="hint heavy" text-anchor="middle">
      <text x="230" y="204">1　用户输入</text>
      <text x="640" y="204">2　LLM</text>
      <text x="1050" y="204">3　输出</text>
    </g>
    <!-- All three views use the same raw 2052 × 416 canvas, at its original aspect ratio. -->
    <svg x="64" y="224" width="1152" height="162" viewBox="66 73 1920 270" overflow="hidden">
      <image :href="canvas" width="2052" height="416"/>
    </svg>

    <g v-if="step === 0">
      <text x="64" y="482" style="font-size: 31px" class="heavy">控制流决定下一步执行什么。</text>
      <text x="64" y="547" style="font-size: 26px">这次运行先接收纪要，再提取待办，最后把结果交给用户。</text>
      <text x="64" y="642" style="font-size: 26px" class="hint-question">连线能告诉我们，最后一个节点读的是哪个值吗？</text>
    </g>
    <g v-else-if="step === 2">
      <text x="64" y="463" class="hint">排查练习 · 假设情境</text>
      <text x="64" y="535" style="font-size: 32px" class="heavy">三个节点都执行成功，用户却收到整段会议原文。</text>
      <text x="64" y="610" style="font-size: 28px">你会先检查哪一个节点？怎样判断问题出在哪里？</text>
    </g>
    <g v-else>
      <text x="64" y="445" class="hint">输入变量 · 实机局部</text>
      <text x="701" y="445" class="hint">输出节点的取值 · 实机局部</text>
      <svg x="64" y="464" width="515.2" height="69" viewBox="118 236 448 60" overflow="hidden">
        <image :href="canvas" width="2052" height="416"/>
      </svg>
      <svg x="701" y="464" width="515.2" height="69" viewBox="1486 214 448 60" overflow="hidden">
        <image :href="canvas" width="2052" height="416"/>
      </svg>
      <text x="64" y="580" style="font-size: 24px">模型从 <tspan class="variable">meeting_notes</tspan> 读取原文。</text>
      <text x="701" y="580" style="font-size: 24px" :class="{ accent: step === 3, heavy: step === 3 }">输出字段 <tspan class="variable">todos</tspan> 取自 <tspan class="variable">LLM.text</tspan>。</text>
      <text v-if="step === 1" x="64" y="642" class="heavy" style="font-size: 27px">数据流决定节点读取哪个值。两行待办仍是一个字符串。</text>
      <text v-else x="64" y="642" class="heavy" style="font-size: 27px">若误回原文，先查输出绑定，再查模型实际生成了什么。</text>
      <text x="64" y="684" class="source">todos 是流程说明中的字段名。原图显示的是它引用的值及类型。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .variable { font-family: Consolas, monospace; font-weight: 600; }
.lecture .lesson-figure .hint-question { fill: var(--muted); }
</style>
