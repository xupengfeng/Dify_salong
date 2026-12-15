<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const arrow = 'p07-next-' + useId()
const back = 'p07-return-' + useId()
const milestones = [
  { x: 149, name: '明确需求', check: '写出验收样例' },
  { x: 385, name: '设计与搭建', check: '设定规则和流程' },
  { x: 622, name: '草稿预览', check: '核对输入与路径' },
  { x: 861, name: '发布试用', check: '从用户端看结果' },
  { x: 1106, name: '运行追踪', check: '定位同一次请求' },
]
</script>

<template>
  <p class="scope">应用迭代示意</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="从验收样例到同一问题复测">
    <title>会议待办的验收与迭代</title>
    <desc>先定义使用者需要的结果，再设计应用、预览调试、发布试用和追踪运行。以下用一个假设输出练习对照原文。</desc>
    <defs>
      <marker :id="arrow" markerWidth="13" markerHeight="14" refX="12" refY="7" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0 0L13 7L0 14Z" fill="var(--line)"/>
      </marker>
      <marker :id="back" markerWidth="16" markerHeight="16" refX="15" refY="8" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0 0L16 8L0 16Z" fill="var(--blue)"/>
      </marker>
    </defs>
    <text x="64" y="182" style="font-size: 28px">流程已经运行成功，这份清单可以交付吗？</text>

    <path v-for="(m, i) in milestones.slice(1)" :key="m.name" class="line"
          :d="`M${milestones[i].x + 15} 286H${m.x - 17}`" :marker-end="`url(#${arrow})`"/>
    <g v-for="m in milestones" :key="m.x" text-anchor="middle" :transform="`translate(${m.x},0)`">
      <text x="0" y="254" class="heavy" style="font-size: 26px">{{ m.name }}</text>
      <circle cx="0" cy="286" r="8" :fill="step >= 2 && (m.x === 385 || m.x === 1106) ? 'var(--blue)' : 'var(--ink)'"/>
      <text x="0" y="331" class="hint">{{ m.check }}</text>
    </g>
    <g v-if="step >= 2">
      <path d="M1106 351V403Q1106 415 1094 415H397Q385 415 385 403V351"
            class="emphasis" :marker-end="`url(#${back})`"/>
      <text x="745" y="397" text-anchor="middle" style="font-size: 24px" class="accent heavy">根据运行记录定位问题，修正后用原题复测</text>
    </g>
    <g v-else-if="step === 1">
      <text x="1106" y="398" text-anchor="end" style="font-size: 24px" class="heavy">从最后一项追到这次请求的原文。</text>
    </g>

    <text x="64" y="483" class="source">会议记录节选</text>
    <text x="709" y="483" class="source">假设输出，仅作判断练习</text>
    <path d="M64 499H589 M709 499H1216" class="fine"/>
    <text x="64" y="556" style="font-size: 26px">小周负责检查投影设备，<tspan :class="{ accent: step === 1, heavy: step > 0 }">时间还没定</tspan>。</text>
    <text x="709" y="556" style="font-size: 26px">检查投影设备　｜　小周　｜　<tspan :class="{ accent: step === 1, heavy: step > 0 }">周五前</tspan></text>

    <text v-if="step === 1" x="64" y="656" style="font-size: 27px" class="heavy">原文没有给出小周的期限。运行成功只说明流程执行完成。</text>
    <text v-if="step >= 2" x="64" y="656" style="font-size: 27px" class="heavy">复测目标　保留“检查投影设备”和“小周”，期限应为“未明确”。</text>
  </svg>
</template>
