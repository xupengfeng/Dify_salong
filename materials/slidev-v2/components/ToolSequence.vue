<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const marker = 'tool-return-' + useId()
const lanes = ['模型', '应用运行环境', '日历服务']
const x = i => 174 + i * 457
const messages = [
  { from: 1, to: 0, text: '发送用户问题和可用工具说明' },
  { from: 0, to: 1, text: '请求查询 A301 明天 15:00–16:00' },
  { from: 1, to: 2, text: '核对日期、参数和权限，发起查询' },
  { from: 2, to: 1, text: '核验读权限，查询后返回“已占用”' },
  { from: 1, to: 0, text: '将查询结果交回模型' },
  { from: 0, to: 1, text: '答复“A301 该时段已被占用”' },
]
const interfaces = [
  ['API', '规定请求格式、参数和返回值。'],
  ['插件', '可以把日历接口封装成应用可用的工具。'],
  ['MCP', '约定客户端和服务端如何发现与调用工具。'],
]
const conclusions = [
  '模型依据工具说明给出调用请求，应用负责校验参数并组织执行。',
  '工具调用请求包含工具名和参数。发出请求时，日历还没有返回结果。',
  '日历服务核验权限后执行查询。调用失败时，会议室状态仍然未知。',
  '模型收到工具结果后，才有依据回答这个时段的占用情况。',
]

function connection({ from, to }, i) {
  const gap = Math.sign(to - from) * 6
  const start = x(from) + (i % 2 ? gap : 0)
  const end = x(to) - (i % 2 ? 0 : gap)
  return `M${start} 0H${end}`
}
</script>

<template>
  <p class="scope">Tool Calling</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="模型、应用运行环境和日历服务的交互时序">
    <title>从上到下读一次会议室查询</title>
    <desc>发出工具请求后由应用调用日历，日历服务核验权限并执行查询。应用把结果传给模型组织答复。</desc>
    <defs>
      <marker v-for="(color, i) in ['var(--line)', 'var(--blue)']" :key="i" :id="marker + i"
              markerWidth="15" markerHeight="14" refX="14" refY="7" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L15 7L0 14Z" :fill="color"/>
      </marker>
    </defs>
    <text x="64" y="184" class="heavy" style="font-size: 29px">明天 15:00–16:00，A301 会议室空吗？</text>
    <g v-if="step === 0">
      <text x="64" y="254" class="heavy" style="font-size: 26px">工具定义</text>
      <text x="64" y="318" class="accent heavy" style="font-size: 31px">查询会议室空闲状态</text>
      <text x="64" y="378" class="hint">输入参数</text>
      <text x="64" y="423" style="font-size: 26px">房间、开始时间、结束时间</text>
      <text x="64" y="494" class="hint">返回结果</text>
      <text x="64" y="539" style="font-size: 26px">占用状态或查询错误</text>
      <path d="M567 229V573" class="fine"/>
      <g v-for="([label, role], i) in interfaces" :key="label" :transform="`translate(630 ${262 + i * 115})`">
        <text class="heavy" style="font-size: 26px">{{ label }}</text>
        <text y="45" style="font-size: 24px">{{ role }}</text>
      </g>
    </g>
    <g v-else>
      <g v-for="(lane, i) in lanes" :key="lane">
        <text :x="x(i)" y="248" text-anchor="middle" class="heavy" style="font-size: 26px">{{ lane }}</text>
        <path :d="`M${x(i)} 268V609`" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 7"/>
      </g>
      <g v-for="i in Math.min(step, 3)" :key="'active-' + i"
         :transform="`translate(${x(messages[(i - 1) * 2].to)} ${309 + (i - 1) * 114})`">
        <rect x="-6" y="-1" width="12" height="59" rx="2" :fill="step === i ? 'var(--blue)' : 'var(--line)'"/>
      </g>
      <g v-for="(m, i) in messages.slice(0, step * 2)" :key="i" :transform="`translate(0 ${309 + i * 57})`">
        <text :x="(x(m.from) + x(m.to)) / 2" y="-11" text-anchor="middle" style="font-size: 23px"
              :class="{ 'accent heavy': i === step * 2 - 1 }">{{ m.text }}</text>
        <path :d="connection(m, i)" :stroke-dasharray="i % 2 ? '10 6' : null" :class="i === step * 2 - 1 ? 'emphasis' : 'line'"
              :marker-end="`url(#${marker}${i === step * 2 - 1 ? 1 : 0})`"/>
      </g>
    </g>
    <text v-if="step < 4" x="64" y="666" class="heavy" style="font-size: 26px">{{ conclusions[step] }}</text>
    <text v-else x="64" y="666" class="heavy" style="font-size: 26px">
      查询需要读权限。预订还需<tspan class="accent">写权限和用户确认</tspan>，收到成功回执后才能说“已预订”。
    </text>
  </svg>
</template>
