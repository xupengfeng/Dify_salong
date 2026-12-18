<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()

const phases = [
  ['静态制度 · 无需写', '核对规则', '制度与房间目录', '容量与预约资格'],
  ['只读接口', '查询空闲', '只读日历', '查询时 A301 空闲'],
  ['本人确认 ＋ 写授权', '确认预订', '核准日期 / 房间 / 时段', '未确认则停止提交'],
  ['服务端最终落库', '提交请求', '日历服务写入', '以服务端回执为准'],
]
const outcomes = [
  ['预订成功', '以服务端最终确认为准，核对房间、时段与预订编号后再告知用户。'],
  ['提交时冲突', '并发占用使旧空闲结果失效；说明冲突并给备选，须重新确认不得自动改订。'],
  ['超时 · 结果未知', '先查预订记录核对状态，未明时不盲报成败、不直接重发，必要时转人工。'],
]
</script>

<template>
  <p class="scope">迁移设计 · 未接入真实日历</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="从只读查询到授权提交的权限跃迁、并发竞态与三类结果处理">
    <title>会议室预约从只读查询到授权提交</title>
    <text x="64" y="182" class="heavy" style="font-size:28px">明天 15:00–16:00，帮我们 6 个人订 A301。</text>
    <path class="line" d="M100 294H1158"/>
    <path fill="var(--line)" d="M1158 286L1175 294L1158 302Z"/>
    <g v-for="([perm, what, where, result], i) in phases" :key="what" :transform="`translate(${[95, 374, 655, 963][i]} 0)`">
      <text y="232" :class="i >= 2 ? 'accent heavy' : 'hint'" style="font-size:18px">{{ perm }}</text>
      <text y="268" class="heavy" style="font-size:25px">{{ what }}</text>
      <circle cy="294" r="8" :fill="i === 3 ? 'var(--blue)' : 'var(--ink)'"/>
      <text y="336" class="hint" style="font-size:20px">{{ where }}</text>
      <text y="376" style="font-size:22px">{{ result }}</text>
    </g>
    <path d="M374 402V414H963V402" class="line"/>
    <text x="668" y="446" class="hint" text-anchor="middle" style="font-size:20px">并发竞态窗口：查询与提交之间，房间状态可能被其他请求改变</text>
    <path d="M64 474H1216" class="fine"/>
    <g v-for="([result, action], i) in outcomes.slice(0, step + 1)" :key="result" :transform="`translate(64 ${520 + 58 * i})`">
      <text class="heavy" :class="{ accent: step === i }" style="font-size:24px">{{ result }}</text>
      <text x="228" style="font-size:22px">{{ action }}</text>
    </g>
    <text v-if="step === 2" x="64" y="684" class="hint" style="font-size:19px">
      幂等控制说明：使用幂等键或请求号防重复提交依赖目标业务接口提供相应机制，不能假设所有日历服务均支持。
    </text>
  </svg>
</template>
