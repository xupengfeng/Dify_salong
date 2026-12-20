<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p29-tip-line-' + useId()
const tipBlue = 'p29-tip-blue-' + useId()

const nodes = [
  { no: '1', name: '用户输入', varOut: 'sys.query', role: '接收读者原问（无改写节点）', x: 64, w: 252 },
  { no: '2', name: '知识检索', varOut: '知识检索.result', role: '单绑 B 库 · 混合 0.7 / 0.3', x: 364, w: 252 },
  { no: '3', name: '回答 LLM', varOut: 'LLM.text', role: '同读原问与 Context 全文', x: 664, w: 252 },
  { no: '4', name: '直接回复', varOut: '回复 ＋ 引用', role: '读 LLM.text · 开启引用归属', x: 964, w: 252 },
]

const v01Candidates = [
  { pos: '#3', ref: '表一第 2 行', score: '0.72865', summary: '普通图书 · 未到期且无人预约 → 申请续借', tag: '✓ 本题适用', ok: true },
  { pos: '#4', ref: '表一第 3 行', score: '0.69210', summary: '普通图书 · 已被预约、尚未到期 → 无法续借', tag: '条件相反', ok: false },
  { pos: '#5', ref: '第二节', score: '0.55621', summary: '提交续借申请后打开“借阅记录”查到期日', tag: '补充核对', ok: false },
]
</script>

<template>
  <p class="scope">实验三 · V01 本机预览（Dify 1.18.0）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="V01 最小四节点 Chatflow 原生画布、变量传递链与同次问答引用配对图">
    <title>最小 RAG 问答链配置与变量实证</title>
    <desc v-if="step === 0">首态呈现 V01 原生四节点三条连线画布（p29-graph.png），从空白 Chatflow 独立搭建并单绑 B 库，下方对齐四节点职责与核心变量交接。</desc>
    <desc v-else-if="step === 1">第二态左置 p29-query.jpg 原图证明 sys.query 与检索输入逐字一致，右置精确变量传递链、两层检索参数与 runs.json 的 V01 三条候选分数转录及内容摘要（台账核实原问与 3 段全文均送达回答模型）。</desc>
    <desc v-else>第三态将 V01 同次答复原图（p29-run.jpg）与展开引用原图（p29-clause.jpg）通过连线配对，核验申请入口及三项条件与展开 #3 原文吻合，区分库内位置 #3 与业务出处表一第 2 行，注明答复中的日期核验指引依据第二节 #5（见前态台账，P33 另作双依据展开核验），不暗示 V01 已展开 #5 或完成账户操作。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== FIXED TOP V01 QUESTION BANNER ==================== -->
    <g>
      <rect x="64" y="144" width="132" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="130" y="164" text-anchor="middle" class="accent heavy" style="font-size:16px">V01 · 最小版</text>
      <text x="208" y="167" class="heavy" style="font-size:23.5px">普通图书还没到期，也没人预约，我在哪里续借？</text>
      <text x="1216" y="165" text-anchor="end" class="source" style="font-size:16px">
        会话 S01 · 4 节点 / 3 线 · 空白搭建
      </text>
    </g>

    <!-- ==================== STEP 0: NATIVE 4-NODE CANVAS + ALIGNED ROLE & VARIABLE CARDS ==================== -->
    <g v-if="step === 0">
      <!-- Native canvas frame -->
      <rect x="64" y="188" width="1152" height="232" rx="12" fill="#14171C" stroke="#66758A" stroke-width="1.6"/>
      <text x="84" y="216" style="font-size:16.5px; fill:#CBD5E1" class="heavy">
        原生画布：空白 Chatflow 独立搭建 · 未导历史包 · 单绑 B 库 · 无改写节点
      </text>
      <text x="1196" y="216" text-anchor="end" style="font-size:15.5px; fill:#94A3B8">
        V01 唯一一轮预览 · 4 步通过
      </text>

      <!-- Native 4-node canvas crop (2368×294 -> 1120×139, exact proportion) -->
      <svg x="80" y="232" width="1120" height="139" viewBox="58 55 2368 294" overflow="hidden">
        <image href="/practicum/p29-graph.png" width="2484" height="402"/>
      </svg>

      <!-- Alignment ticks below canvas -->
      <text x="640" y="404" text-anchor="middle" style="font-size:15.5px; fill:#94A3B8">
        最小链已具备“原问检索 → 绑定上下文 → 带引用答复”闭环，用于验收条件齐全的单轮规则题
      </text>

      <!-- 4 Aligned Role & Variable Handoff Cards -->
      <g v-for="(n, i) in nodes" :key="n.name">
        <rect :x="n.x" y="438" :width="n.w" height="178" rx="10" fill="#FFFFFF"
              :stroke="i === 1 || i === 2 ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="i === 1 || i === 2 ? 1.7 : 1.4"/>
        <circle :cx="n.x + 26" cy="468" r="13" :fill="i === 1 || i === 2 ? '#0033FF' : '#141923'"/>
        <text :x="n.x + 26" y="473" text-anchor="middle" style="font-size:15px; fill:#FFFFFF" class="heavy">{{ n.no }}</text>
        <text :x="n.x + 48" y="475" class="heavy" :class="{ accent: i === 1 || i === 2 }" style="font-size:20.5px">{{ n.name }}</text>

        <rect :x="n.x + 12" y="494" :width="n.w - 24" height="36" rx="7" fill="var(--tint)" stroke="#CBD5E1" stroke-width="1.1"/>
        <text :x="n.x + n.w / 2" y="518" text-anchor="middle" class="accent heavy" style="font-size:16.5px">
          输出：{{ n.varOut }}
        </text>

        <text :x="n.x + 14" y="560" class="hint" style="font-size:16.5px">{{ n.role }}</text>
        <text :x="n.x + 14" y="595" class="source" style="font-size:15.5px">
          {{ i === 0 ? '直达检索与回答端' : i === 1 ? '两层阈值均关闭' : i === 2 ? '保留内置用户问题' : '提供原文回溯入口' }}
        </text>

        <!-- Inter-card horizontal control arrow -->
        <path v-if="i < nodes.length - 1" :d="`M${n.x + n.w} 512H${nodes[i + 1].x - 3}`"
              class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      </g>
    </g>

    <!-- ==================== STEP 1: QUERY SHOT + EXACT VARIABLE CHAIN + V01 3 CANDIDATES ==================== -->
    <g v-else-if="step === 1">
      <!-- Left: Native query capture p29-query.jpg -->
      <rect x="64" y="188" width="368" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="80" y="217" class="heavy" style="font-size:18.5px">V01 实测：原问与检索输入</text>

      <!-- Native image (319×314 -> 338×333, exact ratio 1.06x) -->
      <rect x="78" y="232" width="340" height="335" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="79" y="233" width="338" height="333" viewBox="0 0 319 314" overflow="hidden">
        <image href="/practicum/p29-query.jpg" width="319" height="314"/>
      </svg>

      <rect x="78" y="582" width="340" height="30" rx="15" fill="#F0FDF4" stroke="#11673E" stroke-width="1.1"/>
      <text x="248" y="602" text-anchor="middle" style="font-size:15.5px; fill:#11673E" class="heavy">
        ✓ sys.query 与检索输入逐字一致
      </text>

      <!-- Right: Variable Passing Chain + Two-Layer Params + runs.json Candidates -->
      <rect x="448" y="188" width="768" height="438" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.7"/>
      <text x="466" y="217" class="accent heavy" style="font-size:19.5px">V01 变量传递链与两层检索参数（核对自 runs.json）</text>
      <line x1="464" y1="229" x2="1200" y2="229" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Row 1 of variable flow -->
      <rect x="466" y="242" width="136" height="64" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.4"/>
      <text x="534" y="271" text-anchor="middle" class="heavy p29-mono">sys.query</text>
      <text x="534" y="294" text-anchor="middle" class="source" style="font-size:15px">读者原问直入</text>

      <path d="M602 274H634" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <rect x="638" y="238" width="276" height="72" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="776" y="262" text-anchor="middle" class="accent heavy" style="font-size:17.5px">知识检索（单绑 B 库）</text>
      <text x="776" y="284" text-anchor="middle" class="heavy" style="font-size:15px">库内：混合 0.7/0.3 · Top K = 3</text>
      <text x="776" y="303" text-anchor="middle" class="hint" style="font-size:15px">节点：Top K = 4 · 双层阈值关</text>

      <path d="M914 274H944" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <rect x="948" y="242" width="252" height="64" rx="8" fill="#F8FAFC" stroke="var(--blue)" stroke-width="1.4"/>
      <text x="1074" y="270" text-anchor="middle" class="accent heavy p29-mono">知识检索.result</text>
      <text x="1074" y="294" text-anchor="middle" class="hint" style="font-size:15px">返回 3 段（下表为内容摘要）</text>

      <!-- Dual feeds into Answer LLM (original query + Context binding) -->
      <path d="M534 306V386H634" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      <rect x="462" y="328" width="146" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="535" y="346" text-anchor="middle" class="accent heavy" style="font-size:15px">原问直达模型</text>

      <path d="M1074 306V328H776V344" class="emphasis" stroke-dasharray="6 4" :marker-end="`url(#${tipBlue})`"/>
      <rect x="838" y="314" width="194" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="935" y="332" text-anchor="middle" class="accent heavy" style="font-size:15px">Context 绑定＋模板引用</text>

      <!-- Row 2 of variable flow: Answer LLM -> Direct Reply -->
      <rect x="638" y="348" width="276" height="72" rx="8" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="776" y="374" text-anchor="middle" class="accent heavy" style="font-size:17.5px">回答 LLM（DeepSeek Flash）</text>
      <text x="776" y="396" text-anchor="middle" class="hint" style="font-size:15px">台账核实：原问与 3 段全文送达</text>
      <text x="776" y="414" text-anchor="middle" class="source" style="font-size:14.5px">生成答复并标明原文位置</text>

      <path d="M914 384H978" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      <rect x="916" y="357" width="60" height="22" rx="4" fill="#FFFFFF"/>
      <text x="946" y="373" text-anchor="middle" class="accent heavy p29-mono-sm">text</text>

      <rect x="982" y="350" width="218" height="68" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.4"/>
      <text x="1091" y="378" text-anchor="middle" class="heavy" style="font-size:18px">直接回复</text>
      <text x="1091" y="403" text-anchor="middle" class="hint" style="font-size:15px">读 LLM.text · 开引用归属</text>

      <!-- V01 3 Candidates Ledger (score transcript & content summary from runs.json) -->
      <rect x="466" y="430" width="734" height="186" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3"/>
      <text x="480" y="453" class="heavy" style="font-size:15.5px">
        V01 候选台账（runs.json 核实 3 段全文送达；下表为分数转录与内容摘要）
      </text>
      <text x="492" y="476" class="source heavy" style="font-size:14.5px">位置</text>
      <text x="536" y="476" class="source heavy" style="font-size:14.5px">业务出处</text>
      <text x="640" y="476" class="source heavy" style="font-size:14.5px">分数转录</text>
      <text x="726" y="476" class="source heavy" style="font-size:14.5px">内容摘要（非完整载荷）</text>
      <text x="1140" y="476" text-anchor="middle" class="source heavy" style="font-size:14.5px">适用核对</text>
      <g v-for="(c, i) in v01Candidates" :key="c.pos" :transform="`translate(480 ${486 + i * 41})`">
        <rect x="0" y="0" width="706" height="36" rx="6"
              :fill="c.ok ? 'var(--tint)' : '#FFFFFF'"
              :stroke="c.ok ? 'var(--blue)' : '#E2E8F0'" :stroke-width="c.ok ? 1.4 : 1.1"/>
        <text x="12" y="24" class="heavy p29-mono" :class="{ accent: c.ok }">{{ c.pos }}</text>
        <text x="56" y="24" class="heavy" :class="{ accent: c.ok }" style="font-size:16px">{{ c.ref }}</text>
        <text x="160" y="24" class="heavy p29-num" :class="{ accent: c.ok }">{{ c.score }}</text>
        <text x="246" y="24" style="font-size:15.5px">{{ c.summary }}</text>
        <rect x="600" y="5" width="96" height="26" rx="13"
              :fill="c.ok ? '#141923' : '#F1F5F9'" :stroke="c.ok ? '#141923' : '#CBD5E1'" stroke-width="1"/>
        <text x="648" y="23" text-anchor="middle" class="heavy"
              :style="{ fontSize: '14.5px', fill: c.ok ? '#FFFFFF' : '#485568' }">{{ c.tag }}</text>
      </g>
    </g>

    <!-- ==================== STEP 2: SAME-RUN ANSWER <-> EXPANDED CLAUSE PAIRING (FIXED OVERFLOW) ==================== -->
    <g v-else>
      <!-- Left: Native Answer Capture p29-run.jpg (widened to 494px so bottom captions fit cleanly inside) -->
      <rect x="64" y="188" width="494" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="82" y="217" class="heavy" style="font-size:18.5px">V01 同次答复原图</text>
      <rect x="436" y="197" width="106" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="489" y="215" text-anchor="middle" class="accent heavy" style="font-size:15px">同一轮运行</text>

      <!-- Native image crop (371×277 -> 446×333, exact ratio 1.20x) -->
      <rect x="87" y="231" width="448" height="335" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="88" y="232" width="446" height="333" viewBox="0 275 371 277" overflow="hidden">
        <image href="/practicum/p29-run.jpg" width="371" height="627"/>
      </svg>

      <text x="82" y="592" class="hint" style="font-size:15.5px">
        答复明确：仅说明条款与入口，不代表已查账户或续借。
      </text>
      <text x="82" y="615" class="source" style="font-size:15px">
        无个人账户读写；时钟差约 30 秒，不据此估算模型延迟。
      </text>

      <!-- Two clean horizontal pairing connectors (zero text crossing) -->
      <path d="M558 334H620" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      <rect x="559" y="300" width="60" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="589" y="318" text-anchor="middle" class="accent heavy" style="font-size:15px">核对①</text>

      <path d="M558 518H620" class="line" stroke-dasharray="5 4" :marker-end="`url(#${tipLine})`"/>
      <rect x="559" y="484" width="60" height="26" rx="13" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
      <text x="589" y="502" text-anchor="middle" class="hint heavy" style="font-size:15px">核对②</text>

      <!-- Right Top: Native Expanded Clause p29-clause.jpg -->
      <rect x="624" y="188" width="592" height="252" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="642" y="217" class="accent heavy" style="font-size:18.5px">同次展开引用原图（#3 · 表一第 2 行）</text>
      <text x="1198" y="216" text-anchor="end" class="source" style="font-size:15px">唯一一轮预览展开</text>

      <!-- Native image (351×141 -> 496×199, exact ratio 1.41x) -->
      <rect x="671" y="230" width="498" height="201" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="672" y="231" width="496" height="199" viewBox="0 0 351 141" overflow="hidden">
        <image href="/practicum/p29-clause.jpg" width="351" height="141"/>
      </svg>

      <!-- Right Bottom: Identity Distinction & Evidence Boundary -->
      <rect x="624" y="452" width="592" height="174" rx="11" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
      <text x="642" y="480" class="accent heavy" style="font-size:18px">
        甲 · 普通图书、未到期且无人预约 → “我的借阅”选“申请续借”
      </text>
      <line x1="642" y1="492" x2="1198" y2="492" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="642" y="519" style="font-size:16px">
        • <tspan class="heavy">编号区分：</tspan><tspan class="accent heavy">#3</tspan> 为库内位置、<tspan class="accent heavy">表一第 2 行</tspan>为业务出处（引用 ≠ 必对）。
      </text>
      <text x="642" y="550" style="font-size:16px">
        • <tspan class="heavy">核验范围：</tspan>展开 #3 核对申请入口与条件；日期指引据第二节 #5
      </text>
      <text x="658" y="575" class="hint" style="font-size:15.5px">
        （见前态台账，V01 未展开 #5，P33 另作双依据展开核验）。
      </text>
      <text x="642" y="606" style="font-size:16px">
        • <tspan class="heavy">权限边界：</tspan>仅依指南说明入口，无账户读写（#4 为相反条款）。
      </text>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text v-if="step === 0" x="64" y="660" class="heavy" style="font-size:22px">
      基于空白 Chatflow 独立搭建最小链（单绑 B 库），回答端同步接收原问与检索片段。
    </text>
    <text v-else-if="step === 1" x="64" y="660" class="heavy" style="font-size:21.5px">
      核实 V01 两层参数（库内 K=3、节点 K=4、阈值均关）；台账确认原问与 3 段全文送达模型。
    </text>
    <text v-else x="64" y="660" class="accent heavy" style="font-size:20.5px">
      申请入口及三项条件与展开 #3 原文吻合；日期核验指引据第二节 #5（P33 另作双依据核验），无账户读写。
    </text>
    <text x="64" y="692" class="source" style="font-size:16.5px">
      证据来源：本机 Dify 1.18.0 工作室预览 V01（p29-graph / query / run / clause.jpg 与 runs.json 脱敏记录）。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p29-mono { font: 700 16.5px Consolas, var(--sans); }
.lecture .lesson-figure .p29-mono-sm { font: 700 15px Consolas, var(--sans); }
.lecture .lesson-figure .p29-num { font: 700 16px var(--digits); font-variant-numeric: tabular-nums; }
</style>
