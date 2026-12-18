<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const marker = 'tool-return-' + useId()
const lanes = ['模型', '应用运行环境', '日历服务']
const x = i => 174 + i * 457
const messages = [
  { from: 1, to: 0, text: '发送用户问题与工具能力描述' },
  { from: 0, to: 1, text: '提出调用请求（A301，明天 15:00–16:00）' },
  { from: 1, to: 2, text: '解析日期时区、校验参数与权限后发起查询' },
  { from: 2, to: 1, text: '服务端核验读权限，查询并返回“已占用”' },
  { from: 1, to: 0, text: '将结构化工具结果回传模型' },
  { from: 0, to: 1, text: '依据返回结果答复“A301 该时段已被占用”' },
]
// K05: Four distinct responsibility layers, NOT a mandatory 4-stage serial chain.
const layers = [
  ['API', '外部服务定义的请求格式、鉴权与返回值契约。'],
  ['插件（Plugin）', '在平台中封装模型或外部接口为可复用能力。'],
  ['MCP', '约定客户端与服务端如何发现与调用能力的标准协议。'],
  ['Tool Calling', '模型按能力描述提出结构化调用请求，由运行环境执行。'],
]
const conclusions = [
  '四类概念各司其职、按需组合；外部能力的实际执行由运行环境与服务端承担。',
  '模型仅输出工具名与参数请求；此时外部服务尚未执行实际查询。',
  '运行环境负责日期时区解析与参数校验，日历服务核验读权限；调用失败则状态未知。',
  '模型接收结构化工具返回值后，方具备说明该时段占用状态的事实依据。',
]

function connection({ from, to }, i) {
  const gap = Math.sign(to - from) * 6
  const start = x(from) + (i % 2 ? gap : 0)
  const end = x(to) - (i % 2 ? 0 : gap)
  return `M${start} 0H${end}`
}
</script>

<template>
  <p class="scope">能力接入与 Tool Calling · 设计示例</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="外部能力暴露、发现、调用、授权与结果返回机制">
    <title>能力接入分层与会议室查询时序</title>
    <desc>先区分 API、插件、MCP 与 Tool Calling 的不同职责，再用三泳道时序演示请求、参数解析、权限核验与结果返回。</desc>
    <defs>
      <marker v-for="(color, i) in ['var(--line)', 'var(--blue)']" :key="i" :id="marker + i"
              markerWidth="15" markerHeight="14" refX="14" refY="7" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L15 7L0 14Z" :fill="color"/>
      </marker>
    </defs>
    <text x="64" y="182" class="heavy" style="font-size: 28px">明天 15:00–16:00，A301 会议室空吗？</text>

    <g v-if="step === 0">
      <text x="64" y="246" class="heavy" style="font-size: 25px">工具能力描述示例</text>
      <text x="64" y="302" class="accent heavy" style="font-size: 29px">查询会议室空闲状态</text>
      <text x="64" y="356" class="hint">输入参数（Schema）</text>
      <text x="64" y="396" style="font-size: 24px">房间编号、具体日期、起止时段</text>
      <text x="64" y="458" class="hint">返回结果</text>
      <text x="64" y="498" style="font-size: 24px">占用状态或调用错误</text>
      <rect x="64" y="534" width="466" height="68" rx="4" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="82" y="564" style="font-size: 20px" class="heavy accent">固定工具节点可直接按变量调用</text>
      <text x="82" y="591" style="font-size: 19px">支持预设流程直连，无须模型选工具或必经 MCP。</text>

      <path d="M562 222V606" class="fine"/>
      <text x="598" y="246" class="heavy" style="font-size: 25px">四类概念的职责分工（按需组合，非必经串联）</text>
      <g v-for="([label, role], i) in layers" :key="label" :transform="`translate(598 ${296 + i * 82})`">
        <text class="heavy" style="font-size: 23px">{{ label }}</text>
        <text y="33" class="hint" style="font-size: 20px">{{ role }}</text>
      </g>
    </g>

    <g v-else>
      <g v-for="(lane, i) in lanes" :key="lane">
        <text :x="x(i)" y="246" text-anchor="middle" class="heavy" style="font-size: 25px">{{ lane }}</text>
        <path :d="`M${x(i)} 266V606`" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 7"/>
      </g>
      <g v-for="i in Math.min(step, 3)" :key="'active-' + i"
         :transform="`translate(${x(messages[(i - 1) * 2].to)} ${308 + (i - 1) * 112})`">
        <rect x="-6" y="-1" width="12" height="58" rx="2" :fill="step === i ? 'var(--blue)' : 'var(--line)'"/>
      </g>
      <g v-for="(m, i) in messages.slice(0, step * 2)" :key="i" :transform="`translate(0 ${308 + i * 56})`">
        <text :x="(x(m.from) + x(m.to)) / 2" y="-11" text-anchor="middle" style="font-size: 20px"
              :class="{ 'accent heavy': i === step * 2 - 1 }">{{ m.text }}</text>
        <path :d="connection(m, i)" :stroke-dasharray="i % 2 ? '10 6' : null" :class="i === step * 2 - 1 ? 'emphasis' : 'line'"
              :marker-end="`url(#${marker}${i === step * 2 - 1 ? 1 : 0})`"/>
      </g>
    </g>

    <text v-if="step < 4" x="64" y="666" class="heavy" style="font-size: 24px">{{ conclusions[step] }}</text>
    <text v-else x="64" y="666" class="heavy" style="font-size: 22px">
      能力接入须闭环：<tspan class="accent">能力描述供发现、运行环境校验参数、服务端鉴权并回传结果</tspan>（写入另须确认与回执）。
    </text>
  </svg>
</template>
