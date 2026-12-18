<script setup>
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
    <text x="64" y="182" style="font-size: 27px">系统指令将任务拆解为可核验规则与约束，用户消息经变量注入当次原文。</text>

    <text x="64" y="240" class="source">实机截图 · LLM 节点系统消息与用户变量（结构化输出未开启）</text>
    <svg x="64" y="260" width="598" height="383.5" viewBox="16 314 368 236" overflow="hidden">
      <image href="/evidence/meeting-prompt.jpg" width="400" height="745"/>
    </svg>
    <!-- Margin bracket highlights the relevant rule without painting over screenshot pixels. -->
    <path v-if="step === 1" class="emphasis" d="M671 433h12v45h-12"/>
    <path v-if="step >= 2" class="emphasis" d="M671 371h12v59h-12"/>

    <text x="710" y="240" class="source">会议记录节选</text>
    <g style="font-size: 24px">
      <text x="710" y="294">小周负责检查投影设备，<tspan :class="{ accent: step >= 2, heavy: step >= 2 }">时间还没定。</tspan></text>
      <text x="710" y="346">大家还讨论了是否增加签到环节，</text>
      <text x="710" y="384" :class="{ accent: step === 1, heavy: step === 1 }">暂时没有决定。</text>
    </g>
    <path d="M710 422H1216" class="fine"/>

    <g v-if="step === 0">
      <text x="710" y="454" class="source">从实机 Prompt 提炼的四类组成</text>
      <g v-for="([label, desc, x, y]) in elements" :key="label" :transform="`translate(${x} ${y})`">
        <text class="heavy" style="font-size: 23px">{{ label }}</text>
        <text y="32" class="hint" style="font-size: 19px">{{ desc }}</text>
      </g>
      <text x="710" y="654" class="source">本例采用自然语言格式约定（JSON Schema 校验未开启）。</text>
    </g>

    <g v-else-if="step === 1">
      <text x="710" y="464" class="source">判定规则 · 系统指令节选</text>
      <text x="710" y="510" style="font-size: 26px" class="heavy">尚未决定执行的事项不列入待办</text>
      <text x="710" y="566" style="font-size: 24px">保留“检查投影设备”，排除未决讨论项“签到”。</text>
      <text x="710" y="624" class="hint">先界定收录边界，再提取目标字段。</text>
    </g>

    <g v-else>
      <text x="710" y="458" class="source">缺项处理与输出约束 · 系统指令节选</text>
      <text x="710" y="500" style="font-size: 26px" class="heavy">截止时间未说明时填“未明确”</text>
      <text x="710" y="544" class="source">实测输出节选（按文本约定重排）</text>
      <text x="710" y="584" style="font-size: 25px">检查投影设备｜小周｜<tspan class="accent heavy">未明确</tspan></text>
      <text x="710" y="638" style="font-size: 21px" class="hint">自然语言格式约定存在解析波动；下游程序消费字段时，</text>
      <text x="710" y="668" style="font-size: 21px" class="hint">宜结合结构化输出（如 JSON Schema）与后校验。</text>
    </g>
  </svg>
</template>
