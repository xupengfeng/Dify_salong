<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p19-tip-line-' + useId()
const tipBlue = 'p19-tip-blue-' + useId()
const tipDown = 'p19-tip-down-' + useId()

// Three participant swimlanes: Model, App Runtime, Calendar Service (design example)
const lanes = [
  {
    name: '模型（LLM）',
    sub: '生成调用意图 / 最终答复',
    art: '/art/p39-llm.png',
    x: 236,
    w: 256,
  },
  {
    name: '应用运行环境',
    sub: '时区标准化 · 校验参数与权限',
    art: '/art/p39-orchestrate.png',
    x: 644,
    w: 268,
  },
  {
    name: '日历服务（示意）',
    sub: '服务端鉴权 · 只读查询',
    art: '/art/p39-tools.png',
    x: 1052,
    w: 256,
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
    text: '发送用户问题与工具能力描述（模型侧 Schema）',
    sub: '',
  },
  {
    no: '②',
    from: 0,
    to: 1,
    dashed: true,
    y: 344,
    text: '返回语义调用请求（A301，明天 15:00–16:00）',
    sub: '仅未校验执行意图，日历服务尚未执行',
  },
  {
    no: '③',
    from: 1,
    to: 2,
    dashed: false,
    y: 406,
    text: '按时区转具体日期、校验参数与读权限后查询',
    sub: '',
  },
  {
    no: '④',
    from: 2,
    to: 1,
    dashed: true,
    y: 456,
    text: '服务端鉴权通过，查询并返回“已占用”',
    sub: '若报错或无有效返回 → 状态未知（不推断空闲）',
  },
  {
    no: '⑤',
    from: 1,
    to: 0,
    dashed: false,
    y: 514,
    text: '将结构化工具结果（“已占用”）回传模型',
    sub: '',
  },
  {
    no: '⑥',
    from: 0,
    to: 1,
    dashed: true,
    y: 562,
    text: '依据工具返回答复“A301 该时段已被占用”',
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
  '四类概念按需组合而非四级串联；外部能力的实际执行由运行环境与业务服务端承担。',
  '模型仅按模型侧契约返回未校验的语义调用意图，此时日历服务尚未被调用。',
  '运行环境按实际时区将“明天”标准化为具体日期并校验参数与权限，服务端鉴权返回；出错则状态未知。',
  '工具结果回传模型后，模型方能据此生成说明占用状态的答复（仍属只读查询）。',
]

function msgPath(m) {
  const fromX = lanes[m.from].x
  const toX = lanes[m.to].x
  const dir = Math.sign(toX - fromX)
  const start = fromX + dir * 8
  const end = toX - dir * 10
  return `M${start} ${m.y}H${end}`
}

function isFocusedMsg(i) {
  if (step.value === 1) return i === 0 || i === 1
  if (step.value === 2) return i === 2 || i === 3
  if (step.value === 3) return i === 4 || i === 5
  return false
}
</script>

<template>
  <p class="scope">能力接入 · 设计示例（未接真实日历）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="工具能力描述契约与模型、应用运行环境、日历服务三参与方 Tool Calling 精确时序图">
    <title>外部能力接入与 Tool Calling 机制</title>
    <desc v-if="step === 0">设计示例（未接真实日历）：左侧展示查询会议室空闲的模型侧输入契约（含可相对日期表达及运行环境标准化说明）与固定工具节点直连边界，右侧区分 API、Plugin、MCP 与 Tool Calling 四类按需组合职责（K05）。</desc>
    <desc v-else-if="step === 1">三方时序第一段：运行环境发送问题与模型侧能力描述给模型，模型返回未校验的语义调用请求（仅执行意图），此时日历服务尚未被调用。</desc>
    <desc v-else-if="step === 2">三方时序第二段：运行环境按实际时区将相对日期标准化为具体日期、校验参数与读权限后再请求日历服务，服务端鉴权并返回已占用（调用失败则状态未知）。</desc>
    <desc v-else-if="step === 3">三方时序第三段：运行环境将结构化工具结果回传模型，模型据此答复 A301 该时段已被占用。</desc>
    <desc v-else>全链路闭环：区分只读工具返回、模型文本答复与受控业务写入成功（写入另须本人确认、写授权与服务端可信回执）。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#0033FF"/>
      </marker>
      <marker :id="tipDown" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#66758A"/>
      </marker>
    </defs>

    <!-- ==================== TOP SCENARIO REQUEST BANNER ==================== -->
    <g>
      <rect x="64" y="152" width="112" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="120" y="172" text-anchor="middle" class="accent heavy" style="font-size:16px">设计示例</text>
      <text x="190" y="174" class="heavy" style="font-size:24.5px">明天 15:00–16:00，A301 会议室空吗？</text>

      <!-- Sequence diagram legend (visible in steps 1-4) -->
      <g v-if="step >= 1">
        <rect x="752" y="150" width="464" height="32" rx="16" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.3"/>
        <line x1="772" y1="166" x2="814" y2="166" stroke="#485568" stroke-width="2.2" :marker-end="`url(#${tipLine})`"/>
        <text x="824" y="172" class="hint heavy" style="font-size:15.5px">实线：请求 / 传递</text>
        <line x1="968" y1="166" x2="1010" y2="166" stroke="#485568" stroke-width="2.2" stroke-dasharray="6 4" :marker-end="`url(#${tipLine})`"/>
        <text x="1020" y="172" class="hint heavy" style="font-size:15.5px">虚线：返回（意图或结果）</text>
      </g>
      <text v-else x="1216" y="173" text-anchor="end" class="source" style="font-size:17px">
        延续 P06 授权边界 · 只读查询示例（非真实日历）
      </text>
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
      <text x="96" y="426" class="source" style="font-size:14.5px">
        运行环境按时区将相对日期标准化为具体日期并校验后，再发往服务端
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
      <text x="624" y="234" class="heavy" style="font-size:20.5px">四类概念职责分工</text>
      <rect x="936" y="214" width="260" height="28" rx="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
      <text x="1066" y="234" text-anchor="middle" class="hint heavy" style="font-size:15.5px">按需组合 · 非四级必经链（K05）</text>
      <line x1="624" y1="254" x2="1196" y2="254" stroke="#E2E8F0" stroke-width="1.4"/>

      <!-- 4 independent horizontal blocks (zero serial arrows connecting them) -->
      <g v-for="(item, i) in layers" :key="item.tag" :transform="`translate(624 ${270 + i * 86})`">
        <rect x="0" y="0" width="572" height="74" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <rect x="14" y="14" width="144" height="30" rx="15" fill="#FFFFFF" stroke="#66758A" stroke-width="1.3"/>
        <text x="86" y="34" text-anchor="middle" class="heavy" style="font-size:16.5px">{{ item.tag }}</text>
        <text x="174" y="35" class="accent heavy" style="font-size:18.5px">{{ item.role }}</text>
        <text x="174" y="61" class="hint" style="font-size:16.5px">{{ item.desc }}</text>
      </g>
    </g>

    <!-- ==================== STEPS 1–4: 3-PARTICIPANT EXACT SEQUENCE DIAGRAM ==================== -->
    <g v-else>
      <!-- Left vertical time direction axis -->
      <line x1="76" y1="260" x2="76" y2="570" stroke="#66758A" stroke-width="1.8" :marker-end="`url(#${tipDown})`"/>
      <text x="76" y="242" text-anchor="middle" class="hint heavy" style="font-size:15.5px">时间</text>

      <!-- Three participant headers + vertical lifelines -->
      <g v-for="(lane, i) in lanes" :key="lane.name">
        <rect :x="lane.x - lane.w / 2" y="196" :width="lane.w" height="58" rx="10"
              :fill="(step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) ? 'var(--tint)' : '#F8FAFC'"
              :stroke="(step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) ? 'var(--blue)' : '#66758A'"
              :stroke-width="(step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) ? 2 : 1.5"/>
        <image :href="lane.art" :x="lane.x - lane.w / 2 + 10" y="206" width="38" height="36" preserveAspectRatio="xMidYMid meet"/>
        <text :x="lane.x - lane.w / 2 + 56" y="222" class="heavy"
              :class="{ accent: (step === 1 && i === 0) || (step === 2 && i >= 1) || (step === 3 && i === 0) }"
              style="font-size:19px">{{ lane.name }}</text>
        <text :x="lane.x - lane.w / 2 + 56" y="244" class="source" style="font-size:14.5px">{{ lane.sub }}</text>

        <!-- Vertical lifeline -->
        <line :x1="lane.x" y1="254" :x2="lane.x" y2="584" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5 6"/>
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

      <!-- Step 1 explicit reminder on Lane 2 that Calendar Service has NOT been called yet -->
      <g v-if="step === 1">
        <rect x="920" y="318" width="264" height="54" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="1052" y="342" text-anchor="middle" class="heavy" style="font-size:16.5px">此时尚未调用日历服务</text>
        <text x="1052" y="363" text-anchor="middle" class="source" style="font-size:14.5px">未执行的调用请求 ≠ 业务已执行</text>
      </g>

      <!-- Messages revealed progressively (2 per step, up to all 6) -->
      <g v-for="(m, i) in messages.slice(0, Math.min(step, 3) * 2)" :key="m.no">
        <!-- Main horizontal arrow -->
        <path :d="msgPath(m)"
              :stroke-dasharray="m.dashed ? '8 5' : 'none'"
              :class="isFocusedMsg(i) ? 'emphasis' : 'line'"
              :marker-end="`url(#${isFocusedMsg(i) ? tipBlue : tipLine})`"/>

        <!-- Step number badge + label above line -->
        <text :x="(lanes[m.from].x + lanes[m.to].x) / 2" :y="m.y - 11" text-anchor="middle" style="font-size:17px"
              :class="isFocusedMsg(i) ? 'accent heavy' : 'heavy'">
          {{ m.no }} {{ m.text }}
        </text>

        <!-- Sub-qualifier pill below line (key semantic distinctions for ② and ④) -->
        <g v-if="m.sub">
          <rect :x="(lanes[m.from].x + lanes[m.to].x) / 2 - 178" :y="m.y + 7" width="356" height="24" rx="12"
                :fill="isFocusedMsg(i) ? 'var(--tint)' : '#F8FAFC'"
                :stroke="isFocusedMsg(i) ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.1"/>
          <text :x="(lanes[m.from].x + lanes[m.to].x) / 2" :y="m.y + 24" text-anchor="middle" style="font-size:14.5px"
                :class="isFocusedMsg(i) ? 'accent heavy' : 'source'">
            {{ m.sub }}
          </text>
        </g>
      </g>

      <!-- Step 4: Compact 3-way semantic boundary strip (Tool Return vs Model Reply vs Business Write) -->
      <g v-if="step === 4">
        <rect x="64" y="588" width="1152" height="42" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
        <text x="84" y="615" class="heavy" style="font-size:17px">
          <tspan class="accent">三者须分清：</tspan>
          <tspan>① 工具返回（只读时点状态）</tspan>
          <tspan dx="10" class="accent">≠</tspan>
          <tspan dx="10">② 模型答复（不得承诺业务成功）</tspan>
          <tspan dx="10" class="accent">≠</tspan>
          <tspan dx="10">③ 业务写入（另须确认、写授权与可信回执）</tspan>
        </text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & PERSISTENT DESIGN-EXAMPLE FOOTER ==================== -->
    <text v-if="step < 4" x="64" y="658" class="heavy" style="font-size:22px">{{ conclusions[step] }}</text>
    <text v-else x="64" y="662" class="accent heavy" style="font-size:21.5px">
      能力接入闭环：能力描述供发现、运行环境解析校验、服务端鉴权返回结果（本例为只读查询）。
    </text>
    <text x="64" y="692" class="source" style="font-size:17px">
      设计示例 · 未接真实日历（示意参数与返回，非完整真实 API 报文或写入回执；与 P06 授权边界一致）。
    </text>
  </svg>
</template>
