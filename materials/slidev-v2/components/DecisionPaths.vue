<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const arrow = 'choice-' + useId()
const prompts = [
  '两种设计都能调用日历。关键区别在于谁决定下一步。',
  '模型分类器可以选择预设的出口，后续路径仍由工作流规定。',
  '工具结果回到决策点。查到“已占用”后，可以改查另一间，也可以先补问。',
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="预设工作流与动态决策的两种会议室查找方案">
    <title>同一次占用反馈，谁决定下一步</title>
    <desc>工作流按既定路径查询备选房间。Agent 结合查询反馈和用户补充继续决策，两种方案都有停止条件。</desc>
    <defs>
      <marker v-for="(color, i) in ['var(--line)', 'var(--blue)']" :key="i" :id="arrow + i"
              markerWidth="14" markerHeight="14" refX="13" refY="7" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L14 7L0 14Z" :fill="color"/>
      </marker>
    </defs>
    <text x="64" y="183" style="font-size: 28px" class="heavy">A301 已占用。用户同意在同一时段找一间能坐 6 人的会议室。</text>
    <path class="fine" d="M637 230V579"/>
    <g text-anchor="middle">
      <g style="font-size: 30px" class="heavy">
        <text x="337" y="262">Workflow</text>
        <text x="932" y="262">Agent</text>
      </g>
      <text x="337" y="306" style="font-size: 23px">开发者预先定义步骤和分支</text>
      <text x="932" y="306" style="font-size: 23px">模型根据目标和工具反馈选择下一步</text>

      <g v-if="step === 0" style="font-size: 27px">
        <text x="337" y="419">预先指定备选房间 B302，</text>
        <text x="337" y="469">按查询结果走既定出口。</text>
      </g>
      <g v-if="step < 2" style="font-size: 27px">
        <text x="932" y="419">限定可用工具和查询次数，</text>
        <text x="932" y="469">运行时再选房间或向用户补问。</text>
      </g>
      <g v-if="step >= 1">
        <text x="337" y="380" style="font-size: 27px" class="heavy" :class="{ accent: step === 1 }">查询 6 人间 B302</text>
        <g class="line" :marker-end="`url(#${arrow}0)`">
          <path d="M337 397V424H182V501"/>
          <path d="M337 424H492V501"/>
        </g>
        <text x="222" y="471" class="hint">空闲</text>
        <text x="437" y="471" class="hint">已占用</text>
        <text x="182" y="545" style="font-size: 25px">推荐 B302</text>
        <text x="492" y="545" style="font-size: 25px">告知备选也已占用</text>
      </g>

      <g v-if="step >= 2">
        <text x="932" y="380" style="font-size: 27px" class="heavy" :class="{ accent: step === 2 }">根据目标和反馈选行动</text>
        <g class="line" :marker-end="`url(#${arrow}0)`">
          <path d="M932 397V424H840V501"/>
          <path d="M932 424H1111V501"/>
        </g>
        <text x="883" y="471" class="hint">继续</text>
        <text x="1051" y="471" class="hint">结束</text>
        <text x="840" y="545" style="font-size: 25px">另查一间或补问</text>
        <text x="1111" y="545" style="font-size: 25px">告知用户</text>
        <path d="M731 535H706Q677 535 677 506V398Q677 370 706 370H772"
              :class="step === 2 ? 'emphasis' : 'line'" :marker-end="`url(#${arrow}${step === 2 ? 1 : 0})`"/>
        <text x="744" y="442" class="hint">新结果</text>
        <text x="744" y="475" class="hint">或答复</text>
      </g>
    </g>
    <text v-if="step < 3" x="64" y="662" class="heavy" style="font-size: 27px">{{ prompts[step] }}</text>
    <g v-else style="font-size: 25px">
      <text x="64" y="624" class="heavy">找到合适房间就返回候选。备选或次数用尽时停止，权限不足或持续失败时转人工。</text>
      <text x="64" y="673" class="accent heavy">本次授权只涵盖查询，不提交预订。</text>
    </g>
  </svg>
</template>
