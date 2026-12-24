<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const milestones = [
  { name: '明确需求', check: '写出验收样例' },
  { name: '设计与搭建', check: '设定规则和流程' },
  { name: '草稿预览', check: '核对输入与路径' },
  { name: '发布试用', check: '从用户端看结果' },
  { name: '运行追踪', check: '定位同一次请求' },
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="从验收样例到同一问题复测">
    <title>会议待办的验收与迭代</title>
    <desc>先定义使用者需要的结果，再设计应用、预览调试、发布试用和追踪运行。请对照原文核查清单。</desc>
    <text x="64" y="182" style="font-size: 27px">开发时用草稿预览调试，用户和业务系统调用已发布的版本。</text>

    <!-- One contiguous series for the five stages, a distinct route for the return. -->
    <g v-for="(m, i) in milestones" :key="m.name" text-anchor="middle"
       :transform="`translate(${64 + i * 230} 0)`">
      <path :d="`M0 218H210L232 249L210 280H0${i ? 'L22 249' : ''}Z`"
            :fill="step >= 2 && (i === 1 || i === 4) ? 'var(--blue)' : i === 4 && step === 1 ? 'var(--ink)' : '#E8EEFA'"/>
      <text x="116" y="258" class="heavy" style="font-size: 26px"
            :style="{ fill: ((step >= 2 && i === 1) || (step >= 1 && i === 4)) ? '#fff' : 'var(--ink)' }">{{ m.name }}</text>
      <text x="116" y="324" class="hint">{{ m.check }}</text>
    </g>
    <g v-if="step >= 2">
      <circle cx="1100" cy="350" r="5" fill="var(--blue)"/>
      <!-- Return from the trace to the design stage, below the retest instruction. -->
      <path d="M1100 350 C1101 396 1095 411 1044 415
               C877 427 626 425 467 415
               C419 412 407 399 410 348
               M398 365 Q405 357 410 348 Q414 357 421 366"
            fill="none" stroke="var(--blue)" stroke-width="3.6"
            stroke-linecap="round" stroke-linejoin="round"/>
      <text x="755" y="397" text-anchor="middle" style="font-size: 24px" class="accent heavy">找出偏差，修改流程后用原题复测</text>
    </g>
    <g v-else-if="step === 1">
      <text x="1106" y="398" text-anchor="end" style="font-size: 24px" class="heavy">从异常输出回查这次请求的原始输入。</text>
    </g>

    <text x="64" y="477" class="hint">会议记录原文</text>
    <text x="380" y="477" class="hint">假设输出</text>
    <text v-if="step >= 2" x="380" y="609" class="hint">复测目标</text>
    <path d="M64 493H346 M380 493H1216" class="fine"/>
    <text x="64" y="540" style="font-size:26px">小周负责检查投影设备，</text>
    <text x="64" y="582" style="font-size:26px" :class="{ heavy: step > 0 }">时间还没定。</text>
    <g style="font-size:26px">
      <text x="380" y="540">检查投影设备</text>
      <text x="750" y="540">小周</text>
      <text x="987" y="540" :class="{ heavy: step > 0 }" :style="{ fill: step > 0 ? '#B42318' : 'var(--ink)' }">周五前</text>
    </g>
    <g v-if="step >= 2" style="font-size:26px">
      <path d="M380 624H1216" class="fine"/>
      <text x="380" y="667">检查投影设备</text>
      <text x="750" y="667">小周</text>
      <text x="987" y="667" class="heavy accent">未明确</text>
    </g>
    <text v-if="step === 1" x="64" y="659" style="font-size:26px" class="heavy">小周没有承诺周五前完成。核查执行记录时，还要逐项对照原文。</text>
  </svg>
</template>
