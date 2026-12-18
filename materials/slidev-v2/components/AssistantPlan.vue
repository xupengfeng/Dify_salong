<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'
import { computed, useId } from 'vue'

const { $clicks: step } = useSlideContext()

const tip = 'loan-path-' + useId()
const nodes = [
  ['用户输入',0], ['意图分类',1], ['查询改写',2], ['知识检索',0],
  ['条件分支',3], ['回答 LLM',0], ['直接回复',0],
].map(([label,phase],i) => ({ label, phase, x: 136 + i * 169.6 }))
const path = computed(() => nodes.filter(n => n.phase <= step.value))
const branches = [
  { x: nodes[1].x, y: 465, phase: 1, label: '直接回复用法' },
  { x: nodes[1].x, y: 547, phase: 1, label: '直接回复权限边界' },
  { x: nodes[4].x, y: 465, phase: 3, label: '空列表直接回复' },
]
const goals = ['单轮规则查询需要原问、条款和可核对的回答。','用法和代办请求在检索前分流。','多轮追问需要结合历史形成完整检索句。','检索成功后，先判空，再核对条款是否适用。']
const findings = [
  'V01　空白应用独立搭建。实线表示执行路径，虚线表示原问的取值关系。',
  'V02–V04　增加一个分类器和两条固定回复，只有规则查询进入检索。',
  'V05–V10　检索读取改写结果。新会话缺少历史时，不应补写任务。',
  'V11–V13　十节点画布有九条执行连线。一次请求只经过其中一条路径。',
]
</script>

<template>
  <p class="scope">Chatflow · 本机预览</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="从最小问答链逐步加入分类、改写、判空和固定回复">
    <defs>
      <marker v-for="(fill,i) in ['var(--line)','var(--blue)']" :id="tip + i" :key="i" markerUnits="userSpaceOnUse"
              markerWidth="13" markerHeight="12" refX="12" refY="6" orient="auto"><path d="M0 0L13 6L0 12Z" :fill="fill"/></marker>
    </defs>
    <text x="64" y="185" class="heavy" style="font-size:28px">{{ goals[step] }}</text>
    <text x="1216" y="185" text-anchor="end" class="accent heavy" style="font-size:28px">{{ [4,7,8,10][step] }} 个节点</text>
    <path d="M136 313V252H984V313" class="line" stroke-dasharray="8 6" :marker-end="`url(#${tip}0)`"/>
    <text x="561" y="238" text-anchor="middle" class="hint">原问直接进入回答模型</text>
    <g v-for="(node,i) in path" :key="node.label">
      <path v-if="i" :d="`M${path[i-1].x+68} 359H${node.x-69}`" class="line" :marker-end="`url(#${tip}0)`"/>
      <rect :x="node.x-68" y="318" width="136" height="82" rx="5"
            :fill="node.phase===step ? 'var(--tint)' : 'var(--paper)'" :stroke="node.phase===step ? 'var(--blue)' : 'var(--line)'" stroke-width="2"/>
      <text :x="node.x" y="368" text-anchor="middle" class="heavy" style="font-size:23px">{{ node.label }}</text>
    </g>
    <text v-if="step" x="392" y="302" class="hint" text-anchor="middle">规则查询</text>
    <text v-if="step>=2" x="562" y="302" class="hint" text-anchor="middle">检索句</text>
    <text v-if="step===3" x="900" y="302" class="hint" text-anchor="middle">非空</text>
    <g v-for="b in branches.filter(b=>b.phase<=step)" :key="b.label">
      <path :d="`M${b.x} 400V${b.y}h92`" :class="b.phase===step ? 'emphasis' : 'line'" :marker-end="`url(#${tip}${b.phase===step?1:0})`"/>
      <text :x="b.x+109" :y="b.y+8" style="font-size:23px" :class="{ 'accent heavy': b.phase===step }">{{ b.label }}</text>
    </g>
    <g v-if="step===0" style="font-size:26px">
      <text x="69" y="488">检索用原问查 B 库。回答模型同时接收原问与条款，直接回复读取生成文本。</text>
      <text x="69" y="550" class="heavy">第一条验收证据　申请入口与表一第 2 行一致。</text>
    </g>
    <g v-if="step===2" style="font-size:23px">
      <text x="776" y="471" class="heavy">改写只补有来源的条件</text>
      <text x="776" y="519">回答端保留原问、改写句与条款。</text>
    </g>
    <text x="64" y="661" style="font-size:25px" class="heavy">{{ findings[step] }}</text>
  </svg>
</template>
