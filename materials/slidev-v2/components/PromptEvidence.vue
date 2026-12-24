<script setup>
import SketchBracket from './SketchBracket.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const elements = [
  ['任务目标', '提取已决定执行的待办', 710, 488],
  ['判定规则', '排除仍在讨论的未决事项', 964, 488],
  ['缺项处理', '无期限时固定填“未明确”', 710, 566],
  ['输出约束', '统一事项、负责人、期限列', 964, 566],
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="Prompt 四类核心组成与实机会议待办验证">
    <title>从实机指令提炼 Prompt 规则与输出边界</title>
    <desc>左侧为实机系统指令与用户输入变量。右侧先提炼四类 Prompt 组成，再逐条对照未决事项与缺失期限，并区分文本格式约定与结构化输出。</desc>
    <text x="64" y="182" style="font-size: 27px">系统指令规定提取规则，用户消息通过变量传入本次会议记录。</text>

    <text x="64" y="240" class="source">LLM 节点实机截图（未启用结构化输出）</text>
    <svg x="64" y="260" width="598" height="383.5" viewBox="16 314 368 236" overflow="hidden">
      <image href="/evidence/meeting-prompt.jpg" width="400" height="745"/>
    </svg>
    <!-- Margin bracket highlights the relevant rule without painting over screenshot pixels. -->
    <SketchBracket v-if="step === 1" class="emphasis" side="right" :x="671" :top="433" :bottom="478"/>
    <SketchBracket v-if="step >= 2" class="emphasis" side="right" :x="671" :top="371" :bottom="430"/>

    <g v-if="step === 0">
      <text x="710" y="240" class="source">会议记录节选</text>
      <g style="font-size: 24px">
        <text x="710" y="294">小周负责检查投影设备，时间还没定。</text>
        <text x="710" y="346">大家还讨论了是否增加签到环节，</text>
        <text x="710" y="384">暂时没有决定。</text>
      </g>
      <path d="M710 422H1216" class="fine"/>

      <text x="710" y="454" class="source">从实机 Prompt 提炼的四类组成</text>
      <g v-for="([label, desc, x, y]) in elements" :key="label" :transform="`translate(${x} ${y})`">
        <text class="heavy" style="font-size: 23px">{{ label }}</text>
        <text y="32" class="hint" style="font-size: 19px">{{ desc }}</text>
      </g>
    </g>

    <g v-else-if="step === 1">
      <text x="710" y="240" class="source">会议记录节选</text>
      <text x="710" y="294" style="font-size:24px">大家还讨论了是否增加签到环节，</text>
      <text x="710" y="334" class="accent heavy" style="font-size:24px">暂时没有决定。</text>
      <path d="M710 370H1216" class="fine"/>
      <text x="710" y="415" class="source">系统规则</text>
      <text x="710" y="463" style="font-size:26px" class="heavy">只讨论、尚未决定的事项不列为待办。</text>
      <path d="M710 503H1216" class="fine"/>
      <text x="710" y="551" class="source">收录结果</text>
      <text x="710" y="604" style="font-size:24px">保留“检查投影设备”，排除“签到”。</text>
    </g>

    <g v-else>
      <text x="710" y="240" class="source">系统规则</text>
      <text x="710" y="296" style="font-size:24px">只提取已经决定执行的事项。</text>
      <text x="710" y="349" style="font-size:24px">每行列出事项、负责人和截止时间。</text>
      <text x="710" y="408" class="heavy" style="font-size:26px">截止时间未说明时填“未明确”。</text>
      <path d="M710 440H1216 M710 552H1216" class="fine"/>
      <text x="710" y="479" class="source">会议记录节选</text>
      <text x="710" y="524" style="font-size:24px">小周负责检查投影设备，<tspan class="accent heavy">时间还没定。</tspan></text>
      <text x="710" y="591" class="source">实测输出节选（按字段重排）</text>
      <text x="710" y="635" style="font-size:25px">检查投影设备　　小周　　<tspan class="accent heavy">未明确</tspan></text>
    </g>
  </svg>
</template>
