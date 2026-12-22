<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

// Three participant swimlanes: Model, App Runtime, Calendar Service (design example)
const lanes = [
  {
    name: '模型（LLM）',
    sub: '生成调用意图 / 最终答复',
    art: '/art/p39-llm.png',
    x: 236,
    w: 268,
  },
  {
    name: '应用运行环境',
    sub: '时区标准化 · 校验参数与权限',
    art: '/art/p39-orchestrate.png',
    x: 644,
    w: 286,
  },
  {
    name: '日历服务（示意）',
    sub: '服务端鉴权 · 只读查询',
    art: '/art/p39-tools.png',
    x: 1052,
    w: 268,
  },
]

// 6 sequential messages (step 1: 1-2, step 2: 3-4, step 3: 5-6, step 4: full loop + boundary summary)
// Solid = request / outbound invocation; Dashed = return / response message.
// Message 2 is a model response carrying execution INTENT (not a server execution receipt).
const messages = [
  {
    no: '①',
    from: 1,
    to: 0,
    dashed: false,
    y: 294,
    text: '发送用户问题和工具描述',
    sub: '',
  },
  {
    no: '②',
    from: 0,
    to: 1,
    dashed: true,
    y: 344,
    text: '请求查询 A301 明天 15:00–16:00 的状态',
    sub: '模型提出调用请求，日历尚未执行',
  },
  {
    no: '③',
    from: 1,
    to: 2,
    dashed: false,
    y: 406,
    text: '换算日期，校验参数与读权限后查询',
    sub: '',
  },
  {
    no: '④',
    from: 2,
    to: 1,
    dashed: true,
    y: 456,
    text: '服务端核验权限后返回“已占用”',
    sub: '调用失败或无有效返回时，状态仍然未知',
  },
  {
    no: '⑤',
    from: 1,
    to: 0,
    dashed: false,
    y: 514,
    text: '将工具返回的“已占用”传给模型',
    sub: '',
  },
  {
    no: '⑥', reply: true,
    from: 0,
    to: 1,
    dashed: true,
    y: 562,
    text: '答复“A301 该时段已被占用”',
    sub: '',
  },
]

// K05: Four distinct capability layers combined on demand, NOT a mandatory 4-stage serial chain.
const layers = [
  {
    tag: 'API',
    role: '服务接口契约',
    desc: '外部服务定义的请求格式、鉴权方式与返回值规范。',
  },
  {
    tag: '插件（Plugin）',
    role: '平台能力封装',
    desc: '在平台侧将模型或外部接口封装为可复用组件。',
  },
  {
    tag: 'MCP',
    role: '发现与调用协议',
    desc: '约定客户端与服务端如何暴露、发现与调用能力。',
  },
  {
    tag: 'Tool Calling',
    role: '模型结构化请求',
    desc: '模型依能力描述输出调用意图，交由运行环境执行。',
  },
]

const conclusions = [
  '外部能力按需组合，工具执行由应用运行环境和业务服务共同完成。',
  '应用收到调用请求后，还要核对参数与权限。',
  '运行环境根据实际时区把“明天”换算成具体日期，再向日历服务发起查询。',
  '模型收到日历返回值后，才能据此说明会议室的占用状态。',
]

function messageEnds(m) {
  const fromX = lanes[m.from].x
  const toX = lanes[m.to].x
  const dir = Math.sign(toX - fromX)
  return [[fromX + dir * 12, m.y], [toX - dir * 14, m.y]]
}

function isFocusedMsg(i) {
  if (step.value === 1) return i === 0 || i === 1
  if (step.value === 2) return i === 2 || i === 3
  if (step.value === 3) return i === 4 || i === 5
  return false
}
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="工具能力描述契约与模型、应用运行环境、日历服务三参与方 Tool Calling 精确时序图">
    <title>外部能力接入与 Tool Calling 机制</title>
    <desc v-if="step === 0">设计示例（未接真实日历）：左侧展示查询会议室空闲的模型侧输入契约（含可相对日期表达及运行环境标准化说明）与固定工具节点直连边界，右侧区分 API、Plugin、MCP 与 Tool Calling 四类按需组合职责（K05）。</desc>
    <desc v-else-if="step === 1">三方时序第一段：运行环境发送问题与模型侧能力描述给模型，模型返回未校验的语义调用请求（仅执行意图），此时日历服务尚未被调用。</desc>
    <desc v-else-if="step === 2">三方时序第二段：运行环境按实际时区将相对日期标准化为具体日期、校验参数与读权限后再请求日历服务，服务端鉴权并返回已占用（调用失败则状态未知）。</desc>
    <desc v-else-if="step === 3">三方时序第三段：运行环境将结构化工具结果回传模型，模型据此答复 A301 该时段已被占用。</desc>
    <desc v-else>全链路闭环：区分只读工具返回、模型文本答复与受控业务写入成功（写入另须本人确认、写授权与服务端可信回执）。</desc>

    <!-- ==================== TOP SCENARIO REQUEST BANNER ==================== -->
    <g>
      <DialogueAvatar speaker="user" x="64" y="144"/>
      <text x="116" y="174" class="heavy" style="font-size:25px">明天 15:00–16:00，A301 会议室空吗？</text>
    </g>

    <!-- ==================== STEP 0: TOOL CONTRACT & K05 4-CONCEPT DIVISION ==================== -->
    <g v-if="step === 0">
      <!-- Left panel: Tool capability contract -->
      <rect x="64" y="198" width="516" height="422" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="1.7"/>
      <rect x="82" y="214" width="154" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="159" y="234" text-anchor="middle" class="accent heavy" style="font-size:16.5px">工具能力描述示意</text>
      <text x="560" y="234" text-anchor="end" class="source" style="font-size:15.5px">非完整真实 Schema</text>
      <line x1="82" y1="254" x2="562" y2="254" stroke="#E2E8F0" stroke-width="1.4"/>

      <!-- Tool anchor card -->
      <rect x="82" y="264" width="480" height="58" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
      <image href="/art/p39-tools.png" x="96" y="272" width="46" height="42" preserveAspectRatio="xMidYMid meet"/>
      <text x="156" y="291" class="accent heavy" style="font-size:21px">查询会议室空闲状态</text>
      <text x="156" y="313" class="hint" style="font-size:15.5px">能力类型：外部只读查询（不含写入权限）</text>

      <!-- Input parameters Schema (distinguishing model-side semantic contract vs runtime-standardized server params) -->
      <text x="84" y="348" class="hint heavy" style="font-size:17px">输入参数（模型侧 Schema 示意）</text>
      <rect x="82" y="358" width="480" height="82" rx="8" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.3"/>
      <rect x="96" y="370" width="100" height="30" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="146" y="390" text-anchor="middle" class="heavy" style="font-size:16px">房间编号</text>
      <rect x="208" y="370" width="194" height="30" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="305" y="390" text-anchor="middle" class="accent heavy" style="font-size:16px">日期表达（可相对）</text>
      <rect x="414" y="370" width="134" height="30" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="481" y="390" text-anchor="middle" class="heavy" style="font-size:16px">起止时段</text>
      <text x="96" y="427" class="source" style="font-size:15.5px">
        运行环境按时区将相对日期转为具体日期并校验后发往服务端
      </text>

      <!-- Return value Schema -->
      <text x="84" y="466" class="hint heavy" style="font-size:17px">返回结果（示意）</text>
      <rect x="82" y="476" width="480" height="46" rx="8" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.3"/>
      <text x="98" y="505" style="font-size:18.5px">
        <tspan class="heavy">占用状态</tspan><tspan class="hint">（如“已占用”）</tspan><tspan class="heavy"> 或 调用错误 / 未知</tspan>
      </text>

      <!-- K05 Direct Fixed Tool Node Callout -->
      <rect x="82" y="538" width="480" height="66" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="100" y="566" class="accent heavy" style="font-size:18.5px">固定工具节点可直接按变量调用</text>
      <text x="100" y="593" style="font-size:16.5px">预设流程可直连外部接口，无须模型选工具或必经 MCP。</text>

      <!-- Right panel: 4 independent responsibility concepts (K05) -->
      <rect x="604" y="198" width="612" height="422" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
      <text x="624" y="234" class="heavy" style="font-size:21px">四种能力怎样分工？</text>
      <line x1="624" y1="254" x2="1196" y2="254" stroke="#E2E8F0" stroke-width="1.4"/>

      <!-- 4 independent horizontal blocks (zero serial arrows connecting them) -->
      <g v-for="(item, i) in layers" :key="item.tag" :transform="`translate(624 ${270 + i * 86})`">
        <line v-if="i" x1="0" y1="-6" x2="572" y2="-6" stroke="#DCE3EE" stroke-width="1.3"/>
        <text x="0" y="35" class="heavy" style="font-size:19px">{{ item.tag }}</text>
        <text x="174" y="35" class="accent heavy" style="font-size:18.5px">{{ item.role }}</text>
        <text x="174" y="61" class="hint" style="font-size:16.5px">{{ item.desc }}</text>
      </g>
    </g>

    <!-- ==================== STEPS 1–4: 3-PARTICIPANT EXACT SEQUENCE DIAGRAM ==================== -->
    <g v-else>
      <!-- Left vertical time direction axis -->
      <FlowArrow :points="[[76, 260], [76, 570]]" :head="13" :weight="2"/>
      <text x="76" y="242" text-anchor="middle" class="hint heavy" style="font-size:15.5px">时间</text>

      <!-- Three participant headers + vertical lifelines -->
      <g v-for="(lane, i) in lanes" :key="lane.name">
        <rect :x="lane.x - lane.w / 2" y="196" :width="lane.w" height="58" rx="10"
              :fill="(step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) ? 'var(--tint)' : '#F8FAFC'"
              :stroke="(step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) ? 'var(--blue)' : '#66758A'"
              :stroke-width="(step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) ? 2 : 1.5"/>
        <image :href="lane.art" :x="lane.x - lane.w / 2 + 10" y="206" width="38" height="36" preserveAspectRatio="xMidYMid meet"/>
        <text :x="lane.x - lane.w / 2 + 54" y="222" class="heavy"
              :class="{ accent: (step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) }"
              style="font-size:19px">{{ lane.name }}</text>
        <text :x="lane.x - lane.w / 2 + 54" y="244" class="source" style="font-size:15.5px">{{ lane.sub }}</text>

        <!-- Vertical lifeline -->
        <line :x1="lane.x" y1="254" :x2="lane.x" y2="584" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 6"/>
      </g>

      <!-- Line key inside the diagram, between runtime and calendar lifelines. -->
      <g transform="translate(680 536)">
        <FlowArrow :points="[[0, 0], [42, 0]]" color="var(--muted)"/>
        <text x="56" y="6" class="hint" style="font-size:18px">请求或传递</text>
        <FlowArrow :points="[[166, 0], [208, 0]]" dash="6 4" color="var(--muted)"/>
        <text x="222" y="6" class="hint" style="font-size:18px">返回意图或结果</text>
      </g>

      <!-- Activation bars on lifelines -->
      <!-- Model activation 1 (step >= 1): messages 1 -> 2 -->
      <rect :x="lanes[0].x - 7" y="290" width="14" height="58" rx="3"
            :fill="step === 1 ? 'var(--blue)' : '#66758A'"/>
      <!-- Runtime central orchestration span -->
      <rect :x="lanes[1].x - 7" y="290" width="14"
            :height="step === 1 ? 58 : step === 2 ? 170 : 276" rx="3"
            :fill="step === 2 ? 'var(--blue)' : '#94A3B8'"/>
      <!-- Calendar Service activation (step >= 2): messages 3 -> 4 -->
      <rect v-if="step >= 2" :x="lanes[2].x - 7" y="402" width="14" height="58" rx="3"
            :fill="step === 2 ? 'var(--blue)' : '#66758A'"/>
      <!-- Model activation 2 (step >= 3): messages 5 -> 6 -->
      <rect v-if="step >= 3" :x="lanes[0].x - 7" y="510" width="14" height="56" rx="3"
            :fill="step === 3 ? 'var(--blue)' : '#66758A'"/>

      <!-- Messages revealed progressively (2 per step, up to all 6) -->
      <g v-for="(m, i) in messages.slice(0, Math.min(step, 3) * 2)" :key="m.no">
        <!-- Main horizontal arrow -->
        <FlowArrow :points="messageEnds(m)" :dash="m.dashed ? '8 5' : null"
                   :color="isFocusedMsg(i) ? 'var(--blue)' : 'var(--line)'"
                   :weight="isFocusedMsg(i) ? 3.5 : 2.5" :head="14"/>

        <!-- Only the final utterance is an answer to the user. -->
        <DialogueAvatar v-if="m.reply" speaker="assistant" x="268" :y="m.y - 40" :size="34"/>
        <text :x="(lanes[m.from].x + lanes[m.to].x) / 2 + (m.reply ? 8 : 0)" :y="m.y - (m.reply ? 16 : 11)" text-anchor="middle" style="font-size:18px"
              :class="isFocusedMsg(i) ? 'accent heavy' : 'heavy'">
          {{ m.no }} {{ m.text }}
        </text>

        <text v-if="m.sub" :x="(lanes[m.from].x + lanes[m.to].x) / 2" :y="m.y + 28" text-anchor="middle"
              style="font-size:17px" :class="isFocusedMsg(i) ? 'accent heavy' : 'hint'">{{ m.sub }}</text>
      </g>
    </g>

    <text v-if="step < 4" x="64" y="658" class="heavy" style="font-size:22px">{{ conclusions[step] }}</text>
    <g v-else>
      <DialogueAvatar speaker="assistant" x="64" y="622"/>
      <text x="116" y="652" class="heavy" style="font-size:25px">
        已查到 A301 在该时段被占用，<tspan class="accent">尚未提交预约。</tspan>
      </text>
    </g>
  </svg>
</template>
