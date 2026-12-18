<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const phases = [
  ['核对规则','制度与房间目录','容量与预约资格'],
  ['查询空闲','只读日历','查询时 A301 空闲'],
  ['确认预订','本人确认与写入授权','核准日期、房间和时段'],
  ['提交请求','日历服务','以服务端结果为准'],
]
const outcomes = [
  ['预订成功','核对回执中的房间、时段和预订编号，再告知用户。'],
  ['提交时冲突','说明原时段已被占用，返回备选。更换房间或时段后重新确认。'],
  ['超时，结果未知','先核对预订记录，无法确认时转人工，避免重复提交。'],
]
</script>

<template>
  <p class="scope">迁移设计 · 未接入真实日历</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="查询、确认、提交三个时点，及成功、冲突、结果未知的不同处理">
    <title>会议室预约从只读查询到授权提交</title>
    <text x="64" y="185" class="heavy" style="font-size:29px">明天 15:00–16:00，帮我们 6 个人订 A301。</text>
    <path class="line" d="M100 295H1158"/>
    <path fill="var(--line)" d="M1158 287L1175 295L1158 303Z"/>
    <g v-for="([what,where,result],i) in phases" :key="what" :transform="`translate(${[95,374,655,963][i]} 0)`">
      <text y="267" class="heavy" style="font-size:25px">{{ what }}</text>
      <circle cy="295" r="8" :fill="i === 3 ? 'var(--blue)' : 'var(--ink)'"/>
      <text y="340" class="hint">{{ where }}</text>
      <text y="384" style="font-size:24px">{{ result }}</text>
    </g>
    <path d="M374 411V423H963V411" class="line"/>
    <text x="668" y="459" class="hint" text-anchor="middle">查询与提交之间，房间状态可能发生变化</text>
    <path d="M64 495H1216" class="fine"/>
    <g v-for="([result, action],i) in outcomes.slice(0,step+1)" :key="result" :transform="`translate(64 ${545 + 61*i})`">
      <text class="heavy" :class="{ accent: step===i }" style="font-size:25px">{{ result }}</text>
      <text x="264" style="font-size:24px">{{ action }}</text>
    </g>
  </svg>
</template>
