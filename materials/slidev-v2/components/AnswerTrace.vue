<script setup>
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const trace = [
  ['执行路径', '规则查询', '节点执行状态'],
  ['实际检索句', '保留预约条件', '查询改写结果'],
  ['检索结果', '返回甲和乙', '候选片段与适用条件'],
  ['模型输入', '包含条款乙', '回答模型实际收到的内容'],
  ['引用原文', '结论矛盾', '《借阅指南》第一节 · 表一第 3 行'],
]
const conclusions = [
  '运行成功只说明流程完成。业务结论还要与实际输入和引用原文逐项核对。',
  '如果改写丢失了关键条件，应先检查历史消息与查询改写。',
  '候选列表非空仍可能缺少适用条款。本次检索找到了乙。',
  '检索结果和模型输入要分别检查。取回的片段被写入消息后，模型才能使用。',
  '模型收到了适用条款，答复却与原文相反。应检查回答指令和生成结果。',
]
</script>

<template>
  <p class="scope">可观测性 · 错答分析示例</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="沿同一次借阅问答的执行路径核对回答与引用">
    <title>定位适用条款与回答结论之间的分歧</title>
    <desc>左侧追踪同一次请求，右侧依次展开执行状态、检索句、命中片段、模型消息与原文。</desc>
    <text x="64" y="187" class="hint">读者</text>
    <text x="158" y="187" style="font-size: 27px">{{ question }}</text>
    <text x="64" y="243" class="hint">答复</text>
    <text x="158" y="243" style="font-size: 29px" class="heavy">可以申请续借。</text>
    <text x="427" y="243" class="hint">引用《借阅指南》表一第 {{ rules.乙.row }} 行</text>
    <text x="1216" y="187" text-anchor="end" style="font-size: 23px">运行成功</text>
    <path class="fine" d="M64 271H1216M492 310V601"/>
    <text x="64" y="330" class="heavy" style="font-size: 24px">同一次运行</text>
    <path d="M81 351V582" class="line"/>
    <g v-for="([label, finding], i) in trace" :key="label" :transform="`translate(0 ${383 + 52 * i})`">
      <path class="line" d="M81 -9H106"/>
      <circle cx="81" cy="-9" :r="i === step ? 7 : 4" :fill="i === step ? 'var(--blue)' : 'var(--line)'"/>
      <text x="120" style="font-size: 24px" :class="{ 'accent heavy': i === step }">{{ label }}</text>
      <text v-if="step >= i" x="285" style="font-size: 23px" :class="{ 'accent heavy': i === step }">{{ finding }}</text>
    </g>

    <text x="547" y="330" class="heavy" style="font-size: 24px">{{ trace[step][2] }}</text>
    <g v-if="step === 0">
      <text x="547" y="425" class="heavy" style="font-size: 30px">规则查询分支执行成功</text>
      <text x="547" y="493" style="font-size: 25px">知识检索和回答生成均已完成。</text>
      <text x="547" y="546" style="font-size: 25px">本次记录中没有重试，也没有触发兜底分支。</text>
    </g>
    <g v-else-if="step === 1">
      <text x="547" y="414" class="hint">送入检索节点的文本</text>
      <text x="547" y="471" style="font-size: 27px">普通图书未到期，<tspan class="accent heavy">已被预约</tspan>，能续借吗？</text>
      <text x="547" y="554" style="font-size: 24px">书种、到期状态和预约状态与原问一致。</text>
    </g>
    <g v-else-if="step === 2">
      <g v-for="(id, i) in ['甲','乙']" :key="id" :transform="`translate(547 ${413 + i * 109})`">
        <text style="font-size: 27px" class="heavy" :class="{ accent: id === '乙' }">{{ id }}　{{ rules[id].state }}</text>
        <text y="44" style="font-size: 23px">表一第 {{ rules[id].row }} 行　{{ rules[id].action }}</text>
      </g>
    </g>
    <g v-else-if="step === 3">
      <text x="547" y="401" class="hint">消息中的检索片段节选</text>
      <path class="emphasis" d="M549 429V560"/>
      <g style="font-size: 25px">
        <text x="575" y="456">乙　表一第 {{ rules.乙.row }} 行　{{ rules.乙.subject }}</text>
        <text x="575" y="505">{{ rules.乙.state }}。</text>
        <text x="575" y="554">{{ rules.乙.action }}</text>
      </g>
    </g>
    <g v-else>
      <path d="M158 253H333" class="emphasis"/>
      <text x="547" y="411" style="font-size: 25px">{{ rules.乙.subject }}，{{ rules.乙.state }}。</text>
      <text x="547" y="495" style="font-size: 33px" class="accent heavy">{{ rules.乙.action }}</text>
      <text x="547" y="563" style="font-size: 24px">“可以申请续借”要求图书未到期且无人预约。</text>
    </g>
    <text x="64" y="668" style="font-size: 26px" class="heavy">{{ conclusions[step] }}</text>
  </svg>
</template>
