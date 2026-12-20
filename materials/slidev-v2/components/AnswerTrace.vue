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
      <rect x="64" y="148" width="1152" height="90" rx="11" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>

      <!-- Row 1: Question & Execution Status -->
      <rect x="80" y="159" width="118" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="139" y="177" text-anchor="middle" class="accent heavy" style="font-size:15px">错答分析示例</text>
      <text x="210" y="179" class="hint" style="font-size:17px">原问：</text>
      <text x="262" y="179" class="heavy" style="font-size:21px">{{ question }}</text>

      <rect x="960" y="159" width="240" height="26" rx="13" fill="#FFFFFF" stroke="#11673E" stroke-width="1.3"/>
      <text x="1080" y="177" text-anchor="middle" style="font-size:15px; fill:#11673E" class="heavy">
        ● 运行成功（示例 · 节点无报错）
      </text>

      <line x1="80" y1="194" x2="1200" y2="194" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Row 2: Wrong Answer + Cited Clause + Isolation Boundary -->
      <text x="80" y="224" class="hint" style="font-size:17px">示例答复：</text>
      <text x="168" y="224" class="heavy" :style="{ fontSize: '21.5px', fill: step === 4 ? '#B42318' : '#141923' }">
        可以申请续借。
      </text>
      <line v-if="step === 4" x1="168" y1="230" x2="316" y2="230" stroke="#B42318" stroke-width="2.5"/>
      <g v-if="step === 4">
        <rect x="326" y="204" width="106" height="24" rx="12" fill="#FEF2F2" stroke="#B42318" stroke-width="1.3"/>
        <text x="379" y="221" text-anchor="middle" style="font-size:14px; fill:#B42318" class="heavy">≠ 原文矛盾</text>
      </g>

      <text x="454" y="224" class="hint" style="font-size:17.5px">
        附带引用：《借阅指南》第一节 · <tspan class="heavy" :class="{ accent: step >= 2 && step < 4 }">表一第 {{ rules.乙.row }} 行</tspan>
      </text>
      <text x="1200" y="223" text-anchor="end" class="source" style="font-size:15px">
        独立于 V05–V16 / P28 / 历史 401
      </text>
    </g>

    <!-- ==================== LEFT PANEL: FIXED 5-LAYER TRACE INSPECTION CHAIN ==================== -->
    <g>
      <rect x="64" y="252" width="448" height="374" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
      <text x="84" y="282" class="heavy" style="font-size:19.5px">单次运行 · 五项检查链</text>
      <text x="494" y="281" text-anchor="end" class="source" style="font-size:15px">同一示例请求</text>
      <line x1="82" y1="295" x2="494" y2="295" stroke="#E2E8F0" stroke-width="1.3"/>

      <!-- Vertical hierarchy spine -->
      <line x1="94" y1="332" x2="94" y2="580" stroke="#94A3B8" stroke-width="2"/>

      <g v-for="(item, i) in trace" :key="item.no" :transform="`translate(0 ${rowY(i)})`">
        <!-- Spine connector + status node -->
        <line x1="94" y1="0" x2="114" y2="0" :stroke="i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#94A3B8'" stroke-width="2"/>
        <circle cx="94" cy="0" :r="i === step ? 7 : 4.5"
                :fill="i === step ? (i === 4 ? '#B42318' : '#0033FF') : i < step ? '#11673E' : '#CBD5E1'"/>

        <!-- Trace item card (indented waterfall structure without fake latencies) -->
        <rect x="116" y="-24" width="378" height="48" rx="8"
              :fill="i === step ? (i === 4 ? '#FEF2F2' : 'var(--tint)') : '#F8FAFC'"
              :stroke="i === step ? (i === 4 ? '#B42318' : 'var(--blue)') : '#CBD5E1'"
              :stroke-width="i === step ? 2 : 1.3"/>

        <text x="130" y="6" class="trace-no" :style="{ fill: i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#586578' }">
          {{ item.no }}
        </text>
        <text x="162" y="6" class="heavy"
              :style="{ fontSize: '18.5px', fill: i === step ? (i === 4 ? '#B42318' : '#0033FF') : '#141923' }">
          {{ item.label }}
        </text>

        <!-- Right finding pill / pending tag -->
        <g v-if="step >= i">
          <text x="480" y="5" text-anchor="end" style="font-size:15.5px" class="heavy"
                :style="{ fill: i === 4 ? '#B42318' : i === step ? '#0033FF' : '#11673E' }">
            {{ i === 4 ? '× ' + item.finding : '✓ ' + item.finding }}
          </text>
        </g>
        <text v-else x="480" y="5" text-anchor="end" class="source" style="font-size:15px">待核查</text>
      </g>
    </g>

    <!-- ==================== RIGHT PANEL: LAYERED EVIDENCE INSPECTOR ==================== -->
    <g>
      <rect x="532" y="252" width="684" height="374" rx="12" fill="#FFFFFF"
            :stroke="step === 4 ? '#B42318' : 'var(--blue)'" stroke-width="1.8"/>

      <text x="554" y="282" class="heavy" :style="{ fontSize: '19.5px', fill: step === 4 ? '#B42318' : '#0033FF' }">
        {{ trace[step].panelTitle }}
      </text>
      <text x="1196" y="281" text-anchor="end" class="source" style="font-size:15.5px">
        证据核查 · 第 {{ step + 1 }} / 5 项
      </text>
      <line x1="552" y1="295" x2="1196" y2="295" stroke="#E2E8F0" stroke-width="1.3"/>

      <!-- STEP 0: Execution Path Evidence -->
      <g v-if="step === 0">
        <text x="554" y="330" class="hint heavy" style="font-size:17px">本轮示例实际经过的节点序列（规则查询分支）</text>
        <g v-for="(node, idx) in pathNodes" :key="node" :transform="`translate(${554 + idx * 132} 352)`">
          <rect x="0" y="0" width="110" height="58" rx="8" fill="#F8FAFC" stroke="#11673E" stroke-width="1.5"/>
          <text x="55" y="26" text-anchor="middle" class="heavy" style="font-size:16.5px">{{ node }}</text>
          <text x="55" y="47" text-anchor="middle" style="font-size:14px; fill:#11673E" class="heavy">✓ 完成</text>
          <path v-if="idx < pathNodes.length - 1" d="M110 29H129" class="line" :marker-end="`url(#${tipLine})`"/>
        </g>

        <rect x="554" y="438" width="642" height="158" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="576" y="474" class="heavy" style="font-size:20px">规则查询路径正常完结（无重试、无兜底分支）</text>
        <text x="576" y="514" style="font-size:18px">• 流程链路全部节点均正常返回，未触发接口报错或空结果分支。</text>
        <text x="576" y="550" style="font-size:18px">• <tspan class="accent heavy">排查起点：</tspan>流程“绿灯成功”不等于回答正确，须逐层核查数据内容。</text>
        <text x="576" y="582" class="source" style="font-size:15.5px">说明：仅展示逻辑经过步骤，不虚构运行时刻、耗时或 trace ID。</text>
      </g>

      <!-- STEP 1: Actual Retrieval Query Condition Pairing -->
      <g v-else-if="step === 1">
        <text x="554" y="328" class="hint heavy" style="font-size:17px">送入知识检索节点的实际查询文本（示例）</text>
        <rect x="554" y="344" width="642" height="66" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
        <text x="576" y="385" style="font-size:23px" class="heavy">
          普通图书未到期，<tspan class="accent">已被预约</tspan>，能续借吗？
        </text>

        <text x="554" y="446" class="hint heavy" style="font-size:17px">原问 → 检索句关键业务条件逐项配对</text>
        <g v-for="([k, v], idx) in [['书种', '普通图书'], ['到期状态', '未到期'], ['预约状态', '已被预约']]"
           :key="k" :transform="`translate(${554 + idx * 218} 464)`">
          <rect x="0" y="0" width="204" height="68" rx="9" fill="#FFFFFF" stroke="#11673E" stroke-width="1.4"/>
          <text x="16" y="27" class="hint" style="font-size:15.5px">{{ k }}</text>
          <text x="16" y="54" class="heavy" style="font-size:19.5px">{{ v }}</text>
          <text x="188" y="53" text-anchor="end" style="font-size:15px; fill:#11673E" class="heavy">✓ 保留</text>
        </g>

        <text x="554" y="576" class="heavy" style="font-size:18px">
          结论：三项关键业务条件均已保留，本项检查未发现条件丢失。
        </text>
        <text x="554" y="604" class="source" style="font-size:15.5px">
          局部条件检查不排除其他改写语义偏差；若丢失条件，应优先回查会话历史与改写提示。
        </text>
      </g>

      <!-- STEP 2: Retrieval Node Output Candidates (Shared 甲 / 乙 Identity) -->
      <g v-else-if="step === 2">
        <text x="554" y="328" class="hint heavy" style="font-size:17px">知识检索节点输出的候选片段（同一 L1 条款身份）</text>

        <!-- Candidate 甲 -->
        <rect x="554" y="346" width="642" height="86" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="576" y="382" class="heavy" style="font-size:21px">甲 · 表一第 {{ rules.甲.row }} 行</text>
        <text x="748" y="382" class="hint" style="font-size:18.5px">{{ rules.甲.subject }} · {{ rules.甲.state }}</text>
        <rect x="1074" y="360" width="106" height="26" rx="13" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
        <text x="1127" y="378" text-anchor="middle" class="hint" style="font-size:14.5px">条件相反</text>
        <text x="576" y="416" class="hint" style="font-size:17.5px">{{ rules.甲.action }}</text>

        <!-- Candidate 乙 (applicable) -->
        <rect x="554" y="446" width="642" height="90" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
        <text x="576" y="482" class="accent heavy" style="font-size:21px">乙 · 表一第 {{ rules.乙.row }} 行</text>
        <text x="742" y="482" class="heavy" style="font-size:17.5px">{{ rules.乙.subject }} · 已被预约、尚未到期</text>
        <rect x="1050" y="460" width="130" height="26" rx="13" fill="#141923"/>
        <text x="1115" y="478" text-anchor="middle" style="font-size:14px; fill:#FFFFFF" class="heavy">本题适用 · 已召回</text>
        <text x="576" y="518" class="accent heavy" style="font-size:18.5px">{{ rules.乙.action }}</text>

        <!-- Continuity bridge with P18 G3-R04 -->
        <rect x="554" y="552" width="642" height="54" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/>
        <text x="574" y="576" class="heavy" style="font-size:16.5px">
          检索输出非空且包含乙 —— 仍不可直接断定模型收到了乙（衔接 P18）
        </text>
        <text x="574" y="598" class="hint" style="font-size:15.5px">
          下一步须继续核查：变量绑定 → 模板引用 → 回答模型实际输入消息。
        </text>
      </g>

      <!-- STEP 3: Actual LLM Input Verification (Consistent with P10/P14/P18 Chain) -->
      <g v-else-if="step === 3">
        <!-- Mini evidence chain bar -->
        <g transform="translate(554 312)">
          <rect x="0" y="0" width="174" height="34" rx="7" fill="#F8FAFC" stroke="#66758A" stroke-width="1.3"/>
          <text x="87" y="23" text-anchor="middle" class="heavy" style="font-size:15.5px">知识检索.result</text>
          <path d="M174 17H216" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

          <rect x="220" y="0" width="196" height="34" rx="7" fill="#F8FAFC" stroke="var(--blue)" stroke-width="1.4"/>
          <text x="318" y="23" text-anchor="middle" class="accent heavy" style="font-size:15.5px">变量绑定 ＋ 模板引用</text>
          <path d="M416 17H458" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

          <rect x="462" y="0" width="180" height="34" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
          <text x="552" y="23" text-anchor="middle" class="accent heavy" style="font-size:15.5px">模型实际输入消息</text>
        </g>

        <!-- Actual Message Slots (P10 / P14 grammar) -->
        <rect x="554" y="360" width="642" height="202" rx="10" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>

        <!-- system slot with embedded Context -->
        <rect x="572" y="376" width="606" height="106" rx="8" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.7"/>
        <rect x="584" y="394" width="76" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="622" y="413" text-anchor="middle" class="trace-role">system</text>
        <rect x="672" y="386" width="494" height="86" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="688" y="411" class="accent heavy" style="font-size:17px">+ Context 引用：乙（表一第 {{ rules.乙.row }} 行）</text>
        <text x="688" y="437" style="font-size:16px">{{ rules.乙.subject }}，{{ rules.乙.state }}。</text>
        <text x="688" y="461" class="heavy" style="font-size:15.5px">办理方式：{{ rules.乙.action }}</text>

        <!-- user slot -->
        <rect x="572" y="494" width="606" height="52" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
        <rect x="584" y="506" width="76" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="622" y="525" text-anchor="middle" class="trace-role">user</text>
        <text x="674" y="527" style="font-size:17px">原问：{{ question }}</text>

        <text x="554" y="588" style="font-size:17.5px; fill:#11673E" class="heavy">
          ✓ 核查确认：适用条款乙已确实进入模型输入，未见上游丢失关键依据。
        </text>
        <text x="554" y="613" class="source" style="font-size:14.5px">
          说明：以上面板为回答模型输入的消息布局示例节选，非完整真实 API 载荷。
        </text>
      </g>

      <!-- STEP 4: Contradiction Pairing + Trace vs Group Evaluation Division -->
      <g v-else>
        <!-- Upper: Side-by-side Evidence vs Answer Contradiction -->
        <rect x="554" y="310" width="318" height="104" rx="9" fill="#F8FAFC" stroke="#141923" stroke-width="1.6"/>
        <text x="570" y="336" class="hint heavy" style="font-size:15.5px">引用原文（乙 · 表一第 {{ rules.乙.row }} 行）</text>
        <text x="570" y="364" style="font-size:16px">{{ rules.乙.subject }}，{{ rules.乙.state }}。</text>
        <text x="570" y="396" class="heavy" style="font-size:18.5px">{{ rules.乙.action }}</text>

        <!-- Center contradiction symbol -->
        <rect x="884" y="342" width="66" height="38" rx="19" fill="#FEF2F2" stroke="#B42318" stroke-width="1.6"/>
        <text x="917" y="367" text-anchor="middle" style="font-size:17px; fill:#B42318" class="heavy">≠ 矛盾</text>

        <rect x="962" y="310" width="234" height="104" rx="9" fill="#FEF2F2" stroke="#B42318" stroke-width="1.6"/>
        <text x="978" y="336" style="font-size:15.5px; fill:#B42318" class="heavy">示例输出答复</text>
        <text x="978" y="374" style="font-size:21px; fill:#B42318" class="heavy">可以申请续借。</text>
        <text x="978" y="400" class="source" style="font-size:14.5px">与已送达原文直接相反</text>

        <text x="554" y="440" style="font-size:15.5px; fill:#B42318" class="heavy">
          最早可观察矛盾在回答/输出阶段 → 核查指令、输入与生成（单案不作唯一根因定论）。
        </text>

        <line x1="554" y1="458" x2="1196" y2="458" stroke="#CBD5E1" stroke-width="1.4"/>

        <!-- Lower: Division between Single-Run Tracing and Grouped Application Evaluation (A03 preserved) -->
        <rect x="554" y="468" width="642" height="42" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="570" y="495" style="font-size:17px">
          <tspan class="heavy">单次运行追踪：</tspan>针对单次请求沿数据流定位最早偏差环节
        </text>

        <rect x="554" y="520" width="642" height="92" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="570" y="546" style="font-size:16.5px">
          <tspan class="accent heavy">成组测试评价：</tspan>用正反与边界用例，在<tspan class="heavy">指定测试范围内</tspan>分别衡量三维度：
        </text>
        <g v-for="(dim, idx) in ['检索覆盖', '条件适用性', '引用忠实性']" :key="dim" :transform="`translate(${570 + idx * 128} 558)`">
          <rect x="0" y="0" width="118" height="28" rx="14" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
          <text x="59" y="19" text-anchor="middle" class="accent heavy" style="font-size:15px">{{ dim }}</text>
        </g>
        <text x="1184" y="577" text-anchor="end" class="source" style="font-size:13.5px">
          A03：人工核对，未跑自动评测器
        </text>
        <text x="570" y="604" class="source" style="font-size:14px">
          不凭有限样例或未运行评测器虚构整体可靠率。
        </text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & PERSISTENT ISOLATION FOOTER ==================== -->
    <text x="64" y="658" class="heavy" :class="{ accent: step === 4 }" style="font-size:21.5px">{{ conclusions[step] }}</text>
    <text x="64" y="692" class="source" style="font-size:16.5px">
      教学错答分析示例（非实机日志截图，独立于 V05–V16、P28 实测及历史 401；不虚构 trace ID、运行时刻或延迟）。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .trace-no { font: 700 17px var(--digits); font-variant-numeric: tabular-nums; }
.lecture .lesson-figure .trace-role { font: 650 15px Consolas, monospace; fill: #485568; }
</style>
