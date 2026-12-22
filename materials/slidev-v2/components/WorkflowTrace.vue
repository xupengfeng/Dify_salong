<script setup>
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const canvas = '/evidence/meeting-workflow.png'
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="三节点实测工作流、控制流与数据流机制">
    <title>沿连线看控制流，沿变量看数据流</title>
    <desc>用户输入、LLM、输出三个节点串行执行。区分通用控制流机制、变量名称类型作用域与实测三节点。</desc>
    <text v-if="step" x="64" y="165" style="font-size:25px" class="heavy">控制流决定节点的执行顺序</text>
    <g class="hint heavy" text-anchor="middle">
      <text x="230" y="200">1　用户输入</text>
      <text x="640" y="200">2　LLM</text>
      <text x="1050" y="200">3　输出</text>
    </g>
    <!-- All three views use the same raw 2052 × 416 canvas, at its original aspect ratio. -->
    <svg x="64" y="218" width="1152" height="162" viewBox="66 73 1920 270" overflow="hidden">
      <image :href="canvas" width="2052" height="416"/>
    </svg>

    <g v-if="step === 0">
      <path d="M64 416H600 M656 416H1216" class="line"/>
      <text x="64" y="454" style="font-size: 27px" class="heavy">控制流决定执行路径</text>
      <g style="font-size: 23px">
        <text x="64" y="502" class="heavy">串行（本机三节点实测）</text>
        <text x="338" y="502">输入</text>
        <FlowArrow :points="[[396, 494], [420, 494]]" :head="10" kind="block"/>
        <text x="432" y="502">LLM</text>
        <FlowArrow :points="[[492, 494], [516, 494]]" :head="10" kind="block"/>
        <text x="528" y="502">输出</text>
      </g>
      <text x="64" y="546" style="font-size: 23px"><tspan class="heavy">通用编排扩展</tspan>　条件分支、并行、迭代</text>
      <text x="64" y="590" class="hint" style="font-size: 21px">串并行与迭代属通用能力，本例画布仅实测串行。</text>

      <text x="656" y="454" style="font-size: 27px" class="heavy">数据流决定节点读取哪个值</text>
      <text x="656" y="498" style="font-size: 22px"><tspan class="heavy">名称与类型</tspan>　显式引用字段，区分 String / Array 等</text>
      <text x="656" y="538" style="font-size: 21px"><tspan class="heavy">作用范围</tspan>　节点输出须满足执行与作用域条件，</text>
      <text x="762" y="570" style="font-size: 21px">同时可按配置读取系统、环境及会话变量</text>
      <text x="656" y="610" class="hint" style="font-size: 20px">执行路径与变量绑定需要分别核验。</text>

      <text x="64" y="662" style="font-size: 25px" class="heavy">先沿连线核对实际执行路径，再沿变量核对各节点输入与输出值。</text>
    </g>

    <g v-else-if="step === 2">
      <text x="64" y="510" style="font-size: 32px" class="heavy">各节点执行成功，仍可能返回错误的业务结果。</text>
      <text x="64" y="582" style="font-size: 27px">例如，输出字段错绑至输入变量 <tspan class="wf-variable">meeting_notes</tspan> 时，应用将直接返回会议原文。</text>
      <text x="64" y="646" class="heavy" style="font-size:25px">从哪个节点开始排查？</text>
    </g>

    <g v-else>
      <text x="64" y="432" style="font-size:25px" class="heavy">数据流决定节点读取哪个值</text>
      <svg x="64" y="456" width="515.2" height="69" viewBox="118 236 448 60" overflow="hidden">
        <image :href="canvas" width="2052" height="416"/>
      </svg>
      <svg x="701" y="456" width="515.2" height="69" viewBox="1486 214 448 60" overflow="hidden">
        <image :href="canvas" width="2052" height="416"/>
      </svg>
      <text x="64" y="572" style="font-size: 23px">LLM 读取上游 <tspan class="wf-variable">meeting_notes</tspan>（String）。</text>
      <text x="701" y="572" style="font-size: 23px" :class="{ accent: step === 3, heavy: step === 3 }">输出节点读取 <tspan class="wf-variable">LLM.text</tspan>（String）。</text>
      <text v-if="step === 1" x="64" y="636" class="heavy" style="font-size: 26px">两行待办仍是一个字符串。逐条分派前，先核对下游是否需要数组。</text>
      <text v-else x="64" y="636" class="heavy" style="font-size: 26px">如果返回了会议原文，先查输出节点绑定了哪个变量。</text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .wf-variable { font-family: Consolas, monospace; font-weight: 600; }
</style>
