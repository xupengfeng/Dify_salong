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
  '流程执行成功仅表征节点运行完成，业务结论须与实际输入及引用原文逐项核对。',
  '若检索句丢失关键条件，应优先核查会话历史与查询改写环节。',
  '候选列表非空时仍可能缺失适用条款；本例检索已成功找回条款乙。',
  '检索结果与模型输入须分别核查：片段写入实际消息后方可为模型所用。',
  '单次追踪定位最早失真环节；通过成组测试评价应用在指定测试范围内的可靠性。',
]
</script>

<template>
  <p class="scope">追踪与评价 · 错答分析示例</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="单次运行追踪排错与成组测试的应用评价分工">
    <title>单次运行追踪与成组应用评价</title>
    <desc>左侧沿同一次错答示例定位到回答环节矛盾，右侧终步区分单次运行追踪与成组测试的应用评价三维度。</desc>
    <text x="64" y="185" class="hint">读者</text>
    <text x="158" y="185" style="font-size: 26px">{{ question }}</text>
    <text x="64" y="239" class="hint">答复</text>
    <text x="158" y="239" style="font-size: 28px" class="heavy">可以申请续借。</text>
    <text x="415" y="239" class="hint">引用《借阅指南》表一第 {{ rules.乙.row }} 行</text>
    <text x="1216" y="185" text-anchor="end" style="font-size: 22px">运行成功（示例）</text>
    <path class="fine" d="M64 266H1216M492 302V606"/>
    <text x="64" y="324" class="heavy" style="font-size: 24px">单次运行追踪</text>
    <path d="M81 346V576" class="line"/>
    <g v-for="([label, finding], i) in trace" :key="label" :transform="`translate(0 ${378 + 52 * i})`">
      <path class="line" d="M81 -9H106"/>
      <circle cx="81" cy="-9" :r="i === step ? 7 : 4" :fill="i === step ? 'var(--blue)' : 'var(--line)'"/>
      <text x="120" style="font-size: 24px" :class="{ 'accent heavy': i === step }">{{ label }}</text>
      <text v-if="step >= i" x="285" style="font-size: 23px" :class="{ 'accent heavy': i === step }">{{ finding }}</text>
    </g>

    <text x="542" y="324" class="heavy" style="font-size: 24px">{{ trace[step][2] }}</text>
    <g v-if="step === 0">
      <text x="542" y="420" class="heavy" style="font-size: 30px">规则查询分支执行成功</text>
      <text x="542" y="488" style="font-size: 25px">知识检索和回答生成均已完成。</text>
      <text x="542" y="542" style="font-size: 25px">本次记录中没有重试，也没有触发兜底分支。</text>
    </g>
    <g v-else-if="step === 1">
      <text x="542" y="410" class="hint">送入检索节点的文本</text>
      <text x="542" y="468" style="font-size: 27px">普通图书未到期，<tspan class="accent heavy">已被预约</tspan>，能续借吗？</text>
      <text x="542" y="550" style="font-size: 24px">书种、到期状态和预约状态与原问一致。</text>
    </g>
    <g v-else-if="step === 2">
      <g v-for="(id, i) in ['甲', '乙']" :key="id" :transform="`translate(542 ${410 + i * 108})`">
        <text style="font-size: 27px" class="heavy" :class="{ accent: id === '乙' }">{{ id }}　{{ rules[id].state }}</text>
        <text y="44" style="font-size: 23px">表一第 {{ rules[id].row }} 行　{{ rules[id].action }}</text>
      </g>
    </g>
    <g v-else-if="step === 3">
      <text x="542" y="396" class="hint">消息中的检索片段节选</text>
      <path class="emphasis" d="M544 424V554"/>
      <g style="font-size: 25px">
        <text x="570" y="452">乙　表一第 {{ rules.乙.row }} 行　{{ rules.乙.subject }}</text>
        <text x="570" y="500">{{ rules.乙.state }}。</text>
        <text x="570" y="548">{{ rules.乙.action }}</text>
      </g>
    </g>
    <g v-else>
      <path d="M158 249H333" class="emphasis"/>
      <text x="542" y="376" style="font-size: 23px">{{ rules.乙.subject }}，{{ rules.乙.state }}。</text>
      <text x="542" y="428" style="font-size: 30px" class="accent heavy">{{ rules.乙.action }}</text>
      <text x="542" y="468" class="hint" style="font-size: 21px">证据已送达而答复相反，应检查回答指令与生成。</text>

      <path d="M542 492H1216" class="line"/>
      <text x="542" y="532" style="font-size: 22px"><tspan class="heavy">运行追踪</tspan>　针对单次请求沿数据流定位最早偏差</text>
      <text x="542" y="572" style="font-size: 22px"><tspan class="heavy accent">应用评价</tspan>　用成组正反与边界用例核验三维度：</text>
      <text x="646" y="606" style="font-size: 21px" class="heavy">检索覆盖　·　条件适用性　·　引用忠实性</text>
    </g>

    <text x="64" y="668" style="font-size: 25px" class="heavy">{{ conclusions[step] }}</text>
  </svg>
</template>
