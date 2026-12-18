<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="会议待办系统指令与适用范围">
    <title>用两条指令判断事项取舍与字段缺失</title>
    <desc>左侧实机截图是系统指令和用户输入变量。右侧依次判断是否决定、如何处理缺失期限。</desc>
    <text x="64" y="183" style="font-size: 28px">系统指令规定任务与输出约束，用户消息通过变量传入本次会议记录。</text>

    <text x="64" y="243" class="source">实机截图 · LLM 节点的系统消息与用户变量</text>
    <svg x="64" y="264" width="598" height="383.5" viewBox="16 314 368 236" overflow="hidden">
      <image href="/evidence/meeting-prompt.jpg" width="400" height="745"/>
    </svg>
    <!-- Point to the relevant lines from the margin without painting over the screenshot. -->
    <path v-if="step === 1" class="emphasis" d="M671 437h12v45h-12"/>
    <path v-if="step >= 2" class="emphasis" d="M671 375h12v59h-12"/>

    <text x="731" y="243" class="source">会议记录节选</text>
    <g style="font-size: 26px">
      <text x="731" y="305">小周负责检查投影设备，</text>
      <text x="731" y="346" :class="{ accent: step >= 2, heavy: step >= 2 }">时间还没定。</text>
      <text x="731" y="441">大家还讨论了是否增加签到环节，</text>
      <text x="731" y="482" :class="{ accent: step === 1, heavy: step === 1 }">暂时没有决定。</text>
    </g>
    <path d="M731 530H1216" class="fine"/>
    <g v-if="step === 0">
      <text x="731" y="584" style="font-size: 27px" class="heavy">把提示词拆成两条判断规则</text>
      <text x="731" y="630" style="font-size: 24px">先决定是否收录，再处理缺失字段。</text>
    </g>
    <g v-else-if="step === 1">
      <text x="731" y="565" class="source">系统指令节选</text>
      <text x="731" y="607" style="font-size: 26px" class="heavy">尚未决定执行的事项不列入待办</text>
      <text x="731" y="659" style="font-size: 25px">保留检查设备，排除签到事项。</text>
    </g>
    <g v-else>
      <text x="731" y="561" class="source">系统指令节选</text>
      <text x="731" y="599" style="font-size: 26px" class="heavy">截止时间未说明时填“未明确”</text>
      <text x="731" y="638" class="source">实测输出节选</text>
      <text x="731" y="676" style="font-size: 25px">检查投影设备｜小周｜<tspan class="accent heavy">未明确</tspan></text>
    </g>
  </svg>
</template>
