<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()

// 5-layer trace check chain aligned with P10/P14/P18 (G3-R04 continuity)
const trace = [
  { no: '01', label: '执行路径', finding: '规则查询 · 完成', panelTitle: '① 执行路径与节点状态' },
  { no: '02', label: '实际检索句', finding: '保留预约条件', panelTitle: '② 实际检索句条件配对' },
  { no: '03', label: '检索节点输出', finding: '召回甲和乙', panelTitle: '③ 检索节点输出候选' },
  { no: '04', label: '模型实际输入', finding: '已收到乙', panelTitle: '④ 模型输入消息节选' },
  { no: '05', label: '引用原文与答复', finding: '首次出现偏差', panelTitle: '⑤ 核对引用原文和答复' },
]

const pathNodes = ['用户输入', '意图分类', '查询改写', '知识检索', '回答生成']

const conclusions = [
  '节点都执行成功了，回答就一定可靠吗？',
  '书种、到期和预约条件都已保留。接下来查看检索返回了哪些条款。',
  '检索节点已返回条款乙，接下来要确认模型是否收到了它。',
  '原问和条款乙都已进入模型输入。答复与原文一致吗？',
  '本例最早在回答阶段发现偏差，应进一步核对指令、输入和生成过程。',
]

const rowY = i => 332 + i * 62
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="同一次教学错答示例的五项分层运行追踪证据链与成组应用评价分工图">
    <title>运行追踪与回答可靠性评价</title>
    <desc v-if="step === 0">教学错答分析示例（非真实运行日志）：顶部固定原问、错误答复“可以申请续借”、表一第 3 行引用与运行成功状态；检查第 1 项执行路径，确认规则查询完成。</desc>
    <desc v-else-if="step === 1">检查第 2 项实际检索句：书种、到期与已被预约三项关键业务条件均已保留，本项检查未发现条件丢失（不据此排除其他改写语义偏差）。</desc>
    <desc v-else-if="step === 2">检查第 3 项检索节点输出：召回甲（无人预约）与适用条款乙（表一第 3 行已被预约），并衔接 P18 提示继续核验模型输入。</desc>
    <desc v-else-if="step === 3">检查第 4 项模型实际输入（示例节选，非完整载荷）：确认检索输出经变量绑定与模板引用写入 system 的 Context 槽，原问位于 user 槽。</desc>
    <desc v-else>检查第 5 项引用原文与答复：表一第 3 行明文规定无法续借而答复相反，定位最早可观察矛盾到回答输出阶段，并区分单次追踪与成组测试三维度评价（A03）。</desc>

    <!-- ==================== TOP FIXED CASE DOSSIER BANNER (SAME SINGLE TEACHING EXAMPLE) ==================== -->
    <g>
      <DialogueAvatar speaker="user" x="64" y="149" :size="39"/>
      <text x="113" y="177" class="heavy" style="font-size:25px">{{ question }}</text>
      <text x="1216" y="176" text-anchor="end" class="heavy" style="font-size:19px; fill:#11673E">✓ 运行成功</text>
      <DialogueAvatar speaker="assistant" x="64" y="193" :size="39"/>
      <text x="113" y="220" class="hint" style="font-size:20px">示例答复</text>
      <text x="213" y="220" class="heavy" :style="{ fontSize: '22px', fill: step === 4 ? '#B42318' : '#141923' }">可以申请续借。</text>
      <text x="402" y="220" class="hint" style="font-size:19px">
        引用《借阅指南》第一节　<tspan class="heavy" :class="{ accent: step >= 2 && step < 4 }">表一第 {{ rules.乙.row }} 行</tspan>
      </text>
    </g>

    <!-- ==================== LEFT PANEL: FIXED 5-LAYER TRACE INSPECTION CHAIN ==================== -->
    <g>
      <text x="84" y="281" class="heavy" style="font-size:21px">逐项核对这次回答</text>
      <line x1="82" y1="295" x2="500" y2="295" stroke="#E2E8F0" stroke-width="1.3"/>

      <!-- Vertical hierarchy spine -->
      <line x1="94" y1="332" x2="94" y2="580" stroke="#94A3B8" stroke-width="2"/>

      <g v-for="(item, i) in trace" :key="item.no" :transform="`translate(0 ${rowY(i)})`">
        <!-- Spine connector + status node -->
        <line x1="94" y1="0" x2="114" y2="0" :stroke="i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#94A3B8'" stroke-width="2"/>
        <circle cx="94" cy="0" :r="i === step ? 7 : 4.5"
                :fill="i === step ? (i === 4 ? '#B42318' : '#0033FF') : i < step ? '#11673E' : '#CBD5E1'"/>

        <rect v-if="i === step" x="116" y="-24" width="386" height="48" rx="6"
              :fill="i === 4 ? '#FEF2F2' : 'var(--tint)'"/>

        <text x="128" y="6" class="trace-no" :style="{ fill: i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#586578' }">
          {{ item.no }}
        </text>
        <text x="160" y="6" class="heavy"
              :style="{ fontSize: '19px', fill: i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#141923' }">
          {{ item.label }}
        </text>

        <!-- Right finding pill / pending tag -->
        <g v-if="step >= i">
          <text x="490" y="6" text-anchor="end" style="font-size:16.5px" class="heavy"
                :style="{ fill: i === 4 ? '#B42318' : i === step ? '#0033FF' : '#11673E' }">
            {{ i === 4 ? '× ' + item.finding : '✓ ' + item.finding }}
          </text>
        </g>
        <text v-else x="490" y="6" text-anchor="end" class="source" style="font-size:16px">待核查</text>
      </g>
    </g>

    <!-- ==================== RIGHT PANEL: LAYERED EVIDENCE INSPECTOR ==================== -->
    <g>
      <text x="556" y="281" class="heavy" style="font-size:21px">{{ trace[step].panelTitle }}</text>
      <line x1="554" y1="295" x2="1196" y2="295" stroke="#E2E8F0" stroke-width="1.3"/>

      <!-- STEP 0: Execution Path Evidence -->
      <g v-if="step === 0">
        <text x="556" y="330" class="hint heavy" style="font-size:18px">本轮示例实际经过的节点序列（规则查询分支）</text>
        <g v-for="(node, idx) in pathNodes" :key="node" :transform="`translate(${556 + idx * 131} 350)`">
          <rect x="0" y="0" width="104" height="62" rx="8" fill="#F8FAFC" stroke="#11673E" stroke-width="1.5"/>
          <text x="52" y="27" text-anchor="middle" class="heavy" style="font-size:17.5px">{{ node }}</text>
          <text x="52" y="50" text-anchor="middle" style="font-size:15.5px; fill:#11673E" class="heavy">✓ 完成</text>
          <FlowArrow v-if="idx < pathNodes.length - 1" :points="[[111, 31], [124, 31]]" kind="chevron" :head="10"/>
        </g>

        <text x="556" y="485" class="heavy" style="font-size:22px">规则查询分支执行完成</text>
        <text x="556" y="531" style="font-size:20px">未触发重试、兜底或空结果分支。</text>
      </g>

      <!-- STEP 1: Actual Retrieval Query Condition Pairing -->
      <g v-else-if="step === 1">
        <text x="556" y="328" class="hint heavy" style="font-size:18px">送入知识检索节点的实际查询文本（示例）</text>
        <rect x="556" y="344" width="640" height="66" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
        <text x="578" y="385" style="font-size:23.5px" class="heavy">
          普通图书未到期，<tspan class="accent">已被预约</tspan>，能续借吗？
        </text>

        <text x="556" y="446" class="hint heavy" style="font-size:18px">原问</text>
        <FlowArrow :points="[[602, 439], [628, 439]]" :head="10"/>
        <text x="638" y="446" class="hint heavy" style="font-size:18px">检索句关键业务条件逐项配对</text>
        <g v-for="([k, v], idx) in [['书种', '普通图书'], ['到期状态', '未到期'], ['预约状态', '已被预约']]"
           :key="k" :transform="`translate(${556 + idx * 218} 464)`">
          <rect x="0" y="0" width="204" height="70" rx="9" fill="#FFFFFF" stroke="#11673E" stroke-width="1.4"/>
          <text x="16" y="28" class="hint" style="font-size:16px">{{ k }}</text>
          <text x="16" y="56" class="heavy" style="font-size:20px">{{ v }}</text>
          <text x="188" y="55" text-anchor="end" style="font-size:16px; fill:#11673E" class="heavy">✓ 保留</text>
        </g>

        <text x="556" y="589" style="font-size:19px">
          若送检时丢失条件，先检查会话历史和改写提示词。
        </text>
      </g>

      <!-- STEP 2: Retrieval Node Output Candidates (Shared 甲 / 乙 Identity) -->
      <g v-else-if="step === 2">
        <text x="556" y="328" class="hint heavy" style="font-size:18px">知识检索节点输出的候选片段（同一 L1 条款身份）</text>

        <!-- Candidate 甲 -->
        <rect x="556" y="344" width="640" height="86" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="576" y="380" class="heavy" style="font-size:21px">甲 · 表一第 {{ rules.甲.row }} 行</text>
        <text x="744" y="380" class="hint" style="font-size:18.5px">{{ rules.甲.subject }} · {{ rules.甲.state }}</text>
        <rect x="1072" y="357" width="108" height="28" rx="14" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
        <text x="1126" y="376" text-anchor="middle" class="hint heavy" style="font-size:15.5px">条件相反</text>
        <text x="576" y="415" class="hint" style="font-size:18.5px">{{ rules.甲.action }}</text>

        <!-- Candidate 乙 (applicable) -->
        <rect x="556" y="444" width="640" height="90" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
        <text x="576" y="480" class="accent heavy" style="font-size:21px">乙 · 表一第 {{ rules.乙.row }} 行</text>
        <text x="740" y="480" class="heavy" style="font-size:18px">{{ rules.乙.subject }} · 已被预约、尚未到期</text>
        <rect x="1038" y="457" width="142" height="28" rx="14" fill="#141923"/>
        <text x="1109" y="476" text-anchor="middle" style="font-size:15.5px; fill:#FFFFFF" class="heavy">本题适用 · 已召回</text>
        <text x="576" y="517" class="accent heavy" style="font-size:19px">{{ rules.乙.action }}</text>

        <text x="556" y="589" style="font-size:19px">
          下一步，查看回答节点的变量绑定和提示模板。
        </text>
      </g>

      <!-- STEP 3: Actual LLM Input Verification (Consistent with P10/P14/P18 Chain) -->
      <g v-else-if="step === 3">
        <!-- Mini evidence chain bar -->
        <g transform="translate(556 310)">
          <rect x="0" y="0" width="178" height="36" rx="7" fill="#F8FAFC" stroke="#66758A" stroke-width="1.3"/>
          <text x="89" y="24" text-anchor="middle" class="heavy" style="font-size:16.5px">知识检索.result</text>
          <FlowArrow :points="[[184, 18], [212, 18]]" kind="block" color="var(--blue)" :head="11"/>

          <rect x="218" y="0" width="204" height="36" rx="7" fill="#F8FAFC" stroke="var(--blue)" stroke-width="1.4"/>
          <text x="320" y="24" text-anchor="middle" class="accent heavy" style="font-size:16.5px">变量绑定 ＋ 模板引用</text>
          <FlowArrow :points="[[428, 18], [454, 18]]" kind="block" color="var(--blue)" :head="11"/>

          <rect x="460" y="0" width="180" height="36" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
          <text x="550" y="24" text-anchor="middle" class="accent heavy" style="font-size:16.5px">模型实际输入消息</text>
        </g>

        <!-- Actual Message Slots (P10 / P14 grammar) -->
        <rect x="556" y="358" width="640" height="202" rx="10" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>

        <!-- system slot with embedded Context -->
        <rect x="574" y="374" width="604" height="106" rx="8" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.7"/>
        <rect x="586" y="392" width="78" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="625" y="411" text-anchor="middle" class="trace-role">system</text>
        <rect x="676" y="384" width="490" height="86" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="692" y="410" class="accent heavy" style="font-size:18px">+ Context 引用：乙（表一第 {{ rules.乙.row }} 行）</text>
        <text x="692" y="436" style="font-size:17px">{{ rules.乙.subject }}，{{ rules.乙.state }}。</text>
        <text x="692" y="461" class="heavy" style="font-size:16.5px">办理方式：{{ rules.乙.action }}</text>

        <!-- user slot -->
        <rect x="574" y="492" width="604" height="54" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
        <rect x="586" y="505" width="78" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="625" y="524" text-anchor="middle" class="trace-role">user</text>
        <DialogueAvatar speaker="user" x="672" y="502" :size="34"/>
        <text x="714" y="526" style="font-size:18px">原问：{{ question }}</text>

        <text x="556" y="595" style="font-size:19px; fill:#11673E" class="heavy">✓ 模型收到了乙和读者的原问。</text>
      </g>

      <!-- STEP 4: Contradiction Pairing + Trace vs Group Evaluation Division -->
      <g v-else>
        <text x="556" y="343" class="hint" style="font-size:18px">引用原文（乙，表一第 {{ rules.乙.row }} 行）</text>
        <text x="556" y="386" class="heavy" style="font-size:20px">{{ rules.乙.action }}</text>
        <text x="916" y="384" text-anchor="middle" style="font-size:18px; fill:#B42318" class="heavy">与原文相反</text>
        <text x="1000" y="343" class="hint" style="font-size:18px">模型答复</text>
        <DialogueAvatar speaker="assistant" x="990" y="361" :size="34"/>
        <text x="1031" y="386" style="font-size:22px; fill:#B42318" class="heavy">可以申请续借。</text>
        <path d="M556 420H1196" class="fine"/>

        <text x="556" y="466" class="heavy" style="font-size:21px">单次追踪</text>
        <text x="676" y="466" style="font-size:19px">沿请求的实际路径，找出首次偏离原文的位置。</text>
        <text x="556" y="529" class="heavy" style="font-size:21px">成组评价</text>
        <text x="676" y="529" style="font-size:19px">用正例、反例和边界题分别检查检索覆盖、</text>
        <text x="676" y="562" style="font-size:19px">条件适用性和引用忠实性。</text>
        <text x="676" y="601" class="hint" style="font-size:18px">本课只对有限样例做了人工核对。</text>
      </g>
    </g>

    <text x="64" y="658" class="heavy" :class="{ accent: step === 4 }" style="font-size:23px">{{ conclusions[step] }}</text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .trace-no { font: 700 18px var(--digits); font-variant-numeric: tabular-nums; }
.lecture .lesson-figure .trace-role { font: 650 16px Consolas, monospace; fill: #485568; }
</style>
