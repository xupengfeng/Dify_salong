<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const tipLine = 'p21-tip-line-' + useId()
const tipBlue = 'p21-tip-blue-' + useId()

// 5-layer trace check chain aligned with P10/P14/P18 (G3-R04 continuity)
const trace = [
  { no: '01', label: '执行路径', finding: '规则查询 · 完成', panelTitle: '① 执行路径与节点状态' },
  { no: '02', label: '实际检索句', finding: '保留预约条件', panelTitle: '② 实际检索句条件配对' },
  { no: '03', label: '检索节点输出', finding: '召回甲和乙', panelTitle: '③ 检索节点输出候选' },
  { no: '04', label: '模型实际输入', finding: '已绑定注入乙', panelTitle: '④ 模型实际输入核验（衔接 P18）' },
  { no: '05', label: '引用原文 / 答复', finding: '最早可观察矛盾', panelTitle: '⑤ 原文与答复矛盾定位 · 评价分工' },
]

const pathNodes = ['用户输入', '意图分类', '查询改写', '知识检索', '回答生成']

const conclusions = [
  '“运行成功”仅表示节点执行完结，业务结论仍须沿证据链与原文逐项核对。',
  '三项关键业务条件均已保留，本项检查未发现条件丢失（不据此排除其他改写语义偏差）。',
  '检索节点输出已召回适用条款乙，但仍须核对变量绑定与模板引用是否真正写入模型消息。',
  '示例节选确认条款乙与原问已进入模型输入，未见上游丢失关键依据。',
  '最早可观察矛盾位于回答/输出阶段；单次追踪定位个案偏差，成组测试评价指定范围可靠性。',
]

const rowY = i => 332 + i * 62
</script>

<template>
  <p class="scope">错答分析示例 · 非真实运行日志</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="同一次教学错答示例的五项分层运行追踪证据链与成组应用评价分工图">
    <title>运行追踪与回答可靠性评价</title>
    <desc v-if="step === 0">教学错答分析示例（非真实运行日志）：顶部固定原问、错误答复“可以申请续借”、表一第 3 行引用与运行成功状态；检查第 1 项执行路径，确认规则查询完成。</desc>
    <desc v-else-if="step === 1">检查第 2 项实际检索句：书种、到期与已被预约三项关键业务条件均已保留，本项检查未发现条件丢失（不据此排除其他改写语义偏差）。</desc>
    <desc v-else-if="step === 2">检查第 3 项检索节点输出：召回甲（无人预约）与适用条款乙（表一第 3 行已被预约），并衔接 P18 提示继续核验模型输入。</desc>
    <desc v-else-if="step === 3">检查第 4 项模型实际输入（示例节选，非完整载荷）：确认检索输出经变量绑定与模板引用写入 system 的 Context 槽，原问位于 user 槽。</desc>
    <desc v-else>检查第 5 项引用原文与答复：表一第 3 行明文规定无法续借而答复相反，定位最早可观察矛盾到回答输出阶段，并区分单次追踪与成组测试三维度评价（A03）。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== TOP FIXED CASE DOSSIER BANNER (SAME SINGLE TEACHING EXAMPLE) ==================== -->
    <g>
      <rect x="64" y="146" width="1152" height="92" rx="11" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- Row 1: Question & Execution Status -->
      <rect x="80" y="157" width="126" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="143" y="177" text-anchor="middle" class="accent heavy" style="font-size:16px">错答分析示例</text>
      <text x="218" y="178" class="hint" style="font-size:18px">原问：</text>
      <text x="272" y="178" class="heavy" style="font-size:21.5px">{{ question }}</text>

      <rect x="938" y="157" width="262" height="28" rx="14" fill="#FFFFFF" stroke="#11673E" stroke-width="1.3"/>
      <text x="1069" y="177" text-anchor="middle" style="font-size:16px; fill:#11673E" class="heavy">
        ● 运行成功（示例 · 无报错）
      </text>

      <line x1="80" y1="194" x2="1200" y2="194" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Row 2: Wrong Answer + Cited Clause + Isolation Boundary -->
      <text x="80" y="224" class="hint" style="font-size:18px">示例答复：</text>
      <text x="172" y="224" class="heavy" :style="{ fontSize: '21.5px', fill: step === 4 ? '#B42318' : '#141923' }">
        可以申请续借。
      </text>
      <line v-if="step === 4" x1="172" y1="230" x2="320" y2="230" stroke="#B42318" stroke-width="2.5"/>
      <g v-if="step === 4">
        <rect x="330" y="203" width="114" height="26" rx="13" fill="#FEF2F2" stroke="#B42318" stroke-width="1.3"/>
        <text x="387" y="222" text-anchor="middle" style="font-size:15.5px; fill:#B42318" class="heavy">≠ 原文矛盾</text>
      </g>

      <text x="462" y="224" class="hint" style="font-size:18px">
        附带引用：《借阅指南》第一节 · <tspan class="heavy" :class="{ accent: step >= 2 && step < 4 }">表一第 {{ rules.乙.row }} 行</tspan>
      </text>
      <text x="1200" y="223" text-anchor="end" class="source" style="font-size:16px">
        独立于 V05–V16 / P28 / 历史 401
      </text>
    </g>

    <!-- ==================== LEFT PANEL: FIXED 5-LAYER TRACE INSPECTION CHAIN ==================== -->
    <g>
      <rect x="64" y="250" width="454" height="376" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
      <text x="84" y="281" class="heavy" style="font-size:20px">单次运行 · 五项检查链</text>
      <text x="500" y="280" text-anchor="end" class="source" style="font-size:16px">同一示例请求</text>
      <line x1="82" y1="295" x2="500" y2="295" stroke="#E2E8F0" stroke-width="1.3"/>

      <!-- Vertical hierarchy spine -->
      <line x1="94" y1="332" x2="94" y2="580" stroke="#94A3B8" stroke-width="2"/>

      <g v-for="(item, i) in trace" :key="item.no" :transform="`translate(0 ${rowY(i)})`">
        <!-- Spine connector + status node -->
        <line x1="94" y1="0" x2="114" y2="0" :stroke="i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#94A3B8'" stroke-width="2"/>
        <circle cx="94" cy="0" :r="i === step ? 7 : 4.5"
                :fill="i === step ? (i === 4 ? '#B42318' : '#0033FF') : i < step ? '#11673E' : '#CBD5E1'"/>

        <!-- Trace item card (indented waterfall structure without fake latencies) -->
        <rect x="116" y="-24" width="386" height="48" rx="8"
              :fill="i === step ? (i === 4 ? '#FEF2F2' : 'var(--tint)') : '#F8FAFC'"
              :stroke="i === step ? (i === 4 ? '#B42318' : 'var(--blue)') : '#CBD5E1'"
              :stroke-width="i === step ? 2 : 1.3"/>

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
      <rect x="536" y="250" width="680" height="376" rx="12" fill="#FFFFFF"
            :stroke="step === 4 ? '#B42318' : 'var(--blue)'" stroke-width="1.8"/>

      <text x="556" y="281" class="heavy" :style="{ fontSize: '20px', fill: step === 4 ? '#B42318' : '#0033FF' }">
        {{ trace[step].panelTitle }}
      </text>
      <text x="1196" y="280" text-anchor="end" class="source" style="font-size:16px">
        证据核查 · 第 {{ step + 1 }} / 5 项
      </text>
      <line x1="554" y1="295" x2="1196" y2="295" stroke="#E2E8F0" stroke-width="1.3"/>

      <!-- STEP 0: Execution Path Evidence -->
      <g v-if="step === 0">
        <text x="556" y="330" class="hint heavy" style="font-size:18px">本轮示例实际经过的节点序列（规则查询分支）</text>
        <g v-for="(node, idx) in pathNodes" :key="node" :transform="`translate(${556 + idx * 131} 350)`">
          <rect x="0" y="0" width="112" height="62" rx="8" fill="#F8FAFC" stroke="#11673E" stroke-width="1.5"/>
          <text x="56" y="27" text-anchor="middle" class="heavy" style="font-size:17.5px">{{ node }}</text>
          <text x="56" y="50" text-anchor="middle" style="font-size:15.5px; fill:#11673E" class="heavy">✓ 完成</text>
          <path v-if="idx < pathNodes.length - 1" d="M112 31H128" class="line" :marker-end="`url(#${tipLine})`"/>
        </g>

        <rect x="556" y="436" width="640" height="164" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="576" y="473" class="heavy" style="font-size:20.5px">规则查询路径正常完结（无重试、无兜底分支）</text>
        <text x="576" y="514" style="font-size:18.5px">• 流程链路全部节点正常返回，未触发报错或空结果分支。</text>
        <text x="576" y="551" style="font-size:18.5px">• <tspan class="accent heavy">排查起点：</tspan>流程“绿灯成功”≠ 回答可靠，须逐层查内容。</text>
        <text x="576" y="585" class="source" style="font-size:16px">仅展示逻辑经过步骤，不虚构运行时刻、耗时或 trace ID。</text>
      </g>

      <!-- STEP 1: Actual Retrieval Query Condition Pairing -->
      <g v-else-if="step === 1">
        <text x="556" y="328" class="hint heavy" style="font-size:18px">送入知识检索节点的实际查询文本（示例）</text>
        <rect x="556" y="344" width="640" height="66" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
        <text x="578" y="385" style="font-size:23.5px" class="heavy">
          普通图书未到期，<tspan class="accent">已被预约</tspan>，能续借吗？
        </text>

        <text x="556" y="446" class="hint heavy" style="font-size:18px">原问 → 检索句关键业务条件逐项配对</text>
        <g v-for="([k, v], idx) in [['书种', '普通图书'], ['到期状态', '未到期'], ['预约状态', '已被预约']]"
           :key="k" :transform="`translate(${556 + idx * 218} 464)`">
          <rect x="0" y="0" width="204" height="70" rx="9" fill="#FFFFFF" stroke="#11673E" stroke-width="1.4"/>
          <text x="16" y="28" class="hint" style="font-size:16px">{{ k }}</text>
          <text x="16" y="56" class="heavy" style="font-size:20px">{{ v }}</text>
          <text x="188" y="55" text-anchor="end" style="font-size:16px; fill:#11673E" class="heavy">✓ 保留</text>
        </g>

        <text x="556" y="576" class="heavy" style="font-size:18.5px">
          结论：三项关键业务条件均已保留，本项检查未发现条件丢失。
        </text>
        <text x="556" y="606" class="source" style="font-size:16px">
          局部条件检查不排除其他改写语义偏差；若丢失条件，优先回查历史与改写提示。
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

        <!-- Continuity bridge with P18 G3-R04 -->
        <rect x="556" y="548" width="640" height="60" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/>
        <text x="574" y="574" class="heavy" style="font-size:17.5px">
          输出非空且含乙 —— 仍须核实模型是否收到（衔接 P18）
        </text>
        <text x="574" y="598" class="hint" style="font-size:16.5px">
          下一步核查：变量绑定 → 模板引用 → 回答模型实际输入消息。
        </text>
      </g>

      <!-- STEP 3: Actual LLM Input Verification (Consistent with P10/P14/P18 Chain) -->
      <g v-else-if="step === 3">
        <!-- Mini evidence chain bar -->
        <g transform="translate(556 310)">
          <rect x="0" y="0" width="178" height="36" rx="7" fill="#F8FAFC" stroke="#66758A" stroke-width="1.3"/>
          <text x="89" y="24" text-anchor="middle" class="heavy" style="font-size:16.5px">知识检索.result</text>
          <path d="M178 18H214" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

          <rect x="218" y="0" width="204" height="36" rx="7" fill="#F8FAFC" stroke="var(--blue)" stroke-width="1.4"/>
          <text x="320" y="24" text-anchor="middle" class="accent heavy" style="font-size:16.5px">变量绑定 ＋ 模板引用</text>
          <path d="M422 18H456" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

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
        <text x="678" y="526" style="font-size:18px">原问：{{ question }}</text>

        <text x="556" y="586" style="font-size:18px; fill:#11673E" class="heavy">
          ✓ 核查确认：适用条款乙已确实进入模型输入，未见上游丢失关键依据。
        </text>
        <text x="556" y="613" class="source" style="font-size:16px">
          以上为回答模型输入的消息布局示例节选，非完整真实 API 载荷。
        </text>
      </g>

      <!-- STEP 4: Contradiction Pairing + Trace vs Group Evaluation Division -->
      <g v-else>
        <!-- Upper: Side-by-side Evidence vs Answer Contradiction (widened left box eliminates -2px overflow) -->
        <rect x="556" y="308" width="346" height="104" rx="9" fill="#F8FAFC" stroke="#141923" stroke-width="1.6"/>
        <text x="572" y="335" class="hint heavy" style="font-size:16.5px">引用原文（乙 · 表一第 {{ rules.乙.row }} 行）</text>
        <text x="572" y="365" style="font-size:16.5px">{{ rules.乙.subject }}，{{ rules.乙.state }}。</text>
        <text x="572" y="397" class="heavy" style="font-size:19px">{{ rules.乙.action }}</text>

        <!-- Center contradiction symbol -->
        <rect x="910" y="341" width="64" height="38" rx="19" fill="#FEF2F2" stroke="#B42318" stroke-width="1.6"/>
        <text x="942" y="366" text-anchor="middle" style="font-size:16.5px; fill:#B42318" class="heavy">≠ 矛盾</text>

        <rect x="982" y="308" width="214" height="104" rx="9" fill="#FEF2F2" stroke="#B42318" stroke-width="1.6"/>
        <text x="998" y="335" style="font-size:16.5px; fill:#B42318" class="heavy">示例输出答复</text>
        <text x="998" y="373" style="font-size:21.5px; fill:#B42318" class="heavy">可以申请续借。</text>
        <text x="998" y="399" class="source" style="font-size:15.5px">与已送达原文直接相反</text>

        <text x="556" y="439" style="font-size:16.5px; fill:#B42318" class="heavy">
          最早可观察矛盾在回答/输出阶段 → 核查指令、输入与生成（单案非唯一根因）。
        </text>

        <line x1="556" y1="455" x2="1196" y2="455" stroke="#CBD5E1" stroke-width="1.4"/>

        <!-- Lower: Division between Single-Run Tracing and Grouped Application Evaluation (A03 elevated & legible) -->
        <rect x="556" y="465" width="640" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="572" y="493" style="font-size:17.5px">
          <tspan class="heavy">单次运行追踪：</tspan>沿单次请求数据流定位最早偏差环节
        </text>

        <rect x="556" y="517" width="640" height="98" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="572" y="543" style="font-size:17px">
          <tspan class="accent heavy">成组测试评价：</tspan>正反与边界用例在<tspan class="heavy">指定范围</tspan>分测三维度：
        </text>
        <g v-for="(dim, idx) in ['检索覆盖', '条件适用性', '引用忠实性']" :key="dim" :transform="`translate(${572 + idx * 124} 554)`">
          <rect x="0" y="0" width="114" height="28" rx="14" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
          <text x="57" y="19" text-anchor="middle" class="accent heavy" style="font-size:15.5px">{{ dim }}</text>
        </g>
        <text x="1182" y="574" text-anchor="end" class="heavy" style="font-size:15.5px; fill:#141923">
          A03 · 人工核对（无自动评测）
        </text>
        <text x="572" y="605" class="source" style="font-size:15.5px">
          本课为有限样例人工核对，未运行自动评测器，不虚构整体可靠率。
        </text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & PERSISTENT ISOLATION FOOTER ==================== -->
    <text x="64" y="658" class="heavy" :class="{ accent: step === 4 }" style="font-size:22px">{{ conclusions[step] }}</text>
    <text x="64" y="692" class="source" style="font-size:17px">
      教学错答分析示例 · 非真实运行日志（独立于 V05–V16、P28 与历史 401；不虚构 trace ID、时刻或延迟）。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .trace-no { font: 700 18px var(--digits); font-variant-numeric: tabular-nums; }
.lecture .lesson-figure .trace-role { font: 650 16px Consolas, monospace; fill: #485568; }
</style>
