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
      <rect x="64" y="144" width="128" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="128" y="164" text-anchor="middle" class="accent heavy" style="font-size:15px">V01 · 最小版</text>
      <text x="204" y="167" class="heavy" style="font-size:23.5px">普通图书还没到期，也没人预约，我在哪里续借？</text>
      <text x="1216" y="165" text-anchor="end" class="source" style="font-size:15px">
        会话 S01 · 4 节点 / 3 线 · 空白搭建
      </text>
    </g>

    <!-- ==================== STEP 0: NATIVE 4-NODE CANVAS + ALIGNED ROLE & VARIABLE CARDS ==================== -->
    <g v-if="step === 0">
      <!-- Native canvas frame -->
      <rect x="64" y="192" width="1152" height="228" rx="12" fill="#14171C" stroke="#66758A" stroke-width="1.6"/>
      <text x="84" y="218" style="font-size:15px; fill:#CBD5E1" class="heavy">
        原生画布：p29-graph.png（从空白 Chatflow 独立搭建 · 未导入历史包 · 单绑 B 库 · 无查询改写节点）
      </text>
      <text x="1196" y="218" text-anchor="end" style="font-size:14.5px; fill:#94A3B8">
        V01 唯一一轮预览 · 4 步通过
      </text>

      <!-- Native 4-node canvas crop (2368×294 -> 1120×139, exact proportion) -->
      <svg x="80" y="232" width="1120" height="139" viewBox="58 55 2368 294" overflow="hidden">
        <image href="/practicum/p29-graph.png" width="2484" height="402"/>
      </svg>

      <!-- Alignment ticks below canvas -->
      <text x="640" y="402" text-anchor="middle" style="font-size:14.5px; fill:#94A3B8">
        最小链已具备“原问检索 → 绑定上下文 → 带引用答复”闭环，用于验收条件齐全的单轮规则题
      </text>

      <!-- 4 Aligned Role & Variable Handoff Cards -->
      <g v-for="(n, i) in nodes" :key="n.name">
        <rect :x="n.x" y="440" :width="n.w" height="172" rx="10" fill="#FFFFFF"
              :stroke="i === 1 || i === 2 ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="i === 1 || i === 2 ? 1.7 : 1.4"/>
        <circle :cx="n.x + 26" cy="468" r="12" :fill="i === 1 || i === 2 ? '#0033FF' : '#141923'"/>
        <text :x="n.x + 26" y="473" text-anchor="middle" style="font-size:14px; fill:#FFFFFF" class="heavy">{{ n.no }}</text>
        <text :x="n.x + 48" y="474" class="heavy" :class="{ accent: i === 1 || i === 2 }" style="font-size:20px">{{ n.name }}</text>

        <rect :x="n.x + 14" y="494" :width="n.w - 28" height="34" rx="7" fill="var(--tint)" stroke="#CBD5E1" stroke-width="1.1"/>
        <text :x="n.x + n.w / 2" y="516" text-anchor="middle" class="accent heavy" style="font-size:15.5px">
          输出：{{ n.varOut }}
        </text>

        <text :x="n.x + 16" y="556" class="hint" style="font-size:15.5px">{{ n.role }}</text>
        <text :x="n.x + 16" y="590" class="source" style="font-size:14px">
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
      <rect x="64" y="192" width="388" height="432" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="80" y="220" class="heavy" style="font-size:17.5px">V01 实测：原问与检索输入</text>
      <text x="436" y="219" text-anchor="end" class="source" style="font-size:14px">p29-query.jpg</text>

      <!-- Native image (319×314 -> 356×350, exact ratio) -->
      <rect x="79" y="232" width="358" height="352" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="80" y="233" width="356" height="350" viewBox="0 0 319 314" overflow="hidden">
        <image href="/practicum/p29-query.jpg" width="319" height="314"/>
      </svg>

      <rect x="80" y="592" width="356" height="24" rx="12" fill="#F0FDF4" stroke="#11673E" stroke-width="1.1"/>
      <text x="258" y="609" text-anchor="middle" style="font-size:14px; fill:#11673E" class="heavy">
        ✓ sys.query 与检索节点 query 逐字一致
      </text>

      <!-- Right: Variable Passing Chain + Two-Layer Params + runs.json Candidates -->
      <rect x="470" y="192" width="746" height="432" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.7"/>
      <text x="490" y="220" class="accent heavy" style="font-size:18.5px">V01 变量传递链与两层检索参数（核对自 runs.json）</text>
      <line x1="488" y1="232" x2="1198" y2="232" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Row 1 of variable flow -->
      <rect x="490" y="246" width="128" height="62" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.4"/>
      <text x="554" y="273" text-anchor="middle" class="heavy p29-mono">sys.query</text>
      <text x="554" y="295" text-anchor="middle" class="source" style="font-size:13.5px">读者原问直入</text>

      <path d="M618 277H650" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <rect x="654" y="242" width="258" height="70" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="783" y="266" text-anchor="middle" class="accent heavy" style="font-size:16.5px">知识检索（单绑 B 库）</text>
      <text x="783" y="286" text-anchor="middle" class="heavy" style="font-size:14px">库内：混合 0.7/0.3 · Top K = 3</text>
      <text x="783" y="304" text-anchor="middle" class="hint" style="font-size:13.5px">应用节点：Top K = 4 · 双层阈值关</text>

      <path d="M912 277H946" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <rect x="950" y="246" width="246" height="62" rx="8" fill="#F8FAFC" stroke="var(--blue)" stroke-width="1.4"/>
      <text x="1073" y="273" text-anchor="middle" class="accent heavy p29-mono">知识检索.result</text>
      <text x="1073" y="295" text-anchor="middle" class="hint" style="font-size:13px">实测返回 3 段（下表为内容摘要）</text>

      <!-- Dual feeds into Answer LLM (original query + Context binding) -->
      <path d="M554 308V386H650" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      <rect x="488" y="330" width="134" height="24" rx="12" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="555" y="347" text-anchor="middle" class="accent heavy" style="font-size:13.5px">保留原问直达模型</text>

      <path d="M1073 308V328H783V344" class="emphasis" stroke-dasharray="6 4" :marker-end="`url(#${tipBlue})`"/>
      <rect x="854" y="315" width="176" height="24" rx="12" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="942" y="332" text-anchor="middle" class="accent heavy" style="font-size:13.5px">Context 绑定 ＋ 模板引用</text>

      <!-- Row 2 of variable flow: Answer LLM -> Direct Reply -->
      <rect x="654" y="348" width="258" height="72" rx="8" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="783" y="374" text-anchor="middle" class="accent heavy" style="font-size:17px">回答 LLM（DeepSeek Flash）</text>
      <text x="783" y="395" text-anchor="middle" class="hint" style="font-size:13.5px">台账核实：原问与 3 段全文送达</text>
      <text x="783" y="413" text-anchor="middle" class="source" style="font-size:13.5px">生成答复并标明原文位置</text>

      <path d="M912 384H980" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      <rect x="916" y="360" width="60" height="20" rx="4" fill="#FFFFFF"/>
      <text x="946" y="375" text-anchor="middle" class="accent heavy p29-mono-sm">text</text>

      <rect x="984" y="352" width="212" height="64" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.4"/>
      <text x="1090" y="378" text-anchor="middle" class="heavy" style="font-size:17px">直接回复</text>
      <text x="1090" y="400" text-anchor="middle" class="hint" style="font-size:13.5px">读 LLM.text · 开启引用归属</text>

      <!-- V01 3 Candidates Ledger (score transcript & content summary from runs.json) -->
      <rect x="490" y="432" width="706" height="182" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3"/>
      <text x="506" y="453" class="heavy" style="font-size:14.5px">
        V01 候选台账（runs.json 核实 3 段全文送达模型；下表为分数转录与内容摘要）
      </text>
      <text x="518" y="474" class="source heavy" style="font-size:12.5px">位置</text>
      <text x="558" y="474" class="source heavy" style="font-size:12.5px">业务出处</text>
      <text x="656" y="474" class="source heavy" style="font-size:12.5px">分数转录</text>
      <text x="740" y="474" class="source heavy" style="font-size:12.5px">内容摘要（非完整载荷）</text>
      <text x="1127" y="474" text-anchor="middle" class="source heavy" style="font-size:12.5px">适用核对</text>
      <g v-for="(c, i) in v01Candidates" :key="c.pos" :transform="`translate(506 ${484 + i * 41})`">
        <rect x="0" y="0" width="674" height="35" rx="6"
              :fill="c.ok ? 'var(--tint)' : '#FFFFFF'"
              :stroke="c.ok ? 'var(--blue)' : '#E2E8F0'" :stroke-width="c.ok ? 1.4 : 1.1"/>
        <text x="12" y="23" class="heavy p29-mono" :class="{ accent: c.ok }">{{ c.pos }}</text>
        <text x="52" y="23" class="heavy" :class="{ accent: c.ok }" style="font-size:15px">{{ c.ref }}</text>
        <text x="150" y="23" class="heavy p29-num" :class="{ accent: c.ok }">{{ c.score }}</text>
        <text x="234" y="23" style="font-size:14.5px">{{ c.summary }}</text>
        <rect x="578" y="5" width="86" height="24" rx="12"
              :fill="c.ok ? '#141923' : '#F1F5F9'" :stroke="c.ok ? '#141923' : '#CBD5E1'" stroke-width="1"/>
        <text x="621" y="21" text-anchor="middle" class="heavy"
              :style="{ fontSize: '13.5px', fill: c.ok ? '#FFFFFF' : '#485568' }">{{ c.tag }}</text>
      </g>
    </g>

    <!-- ==================== STEP 2: SAME-RUN ANSWER <-> EXPANDED CLAUSE PAIRING ==================== -->
    <g v-else>
      <!-- Left: Native Answer Capture p29-run.jpg -->
      <rect x="64" y="192" width="474" height="432" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="82" y="220" class="heavy" style="font-size:18px">V01 同次答复原图（p29-run.jpg）</text>
      <rect x="424" y="201" width="98" height="24" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="473" y="218" text-anchor="middle" class="accent heavy" style="font-size:13.5px">同一轮运行</text>

      <!-- Native image crop (371×277 -> 440×329, exact ratio) -->
      <rect x="80" y="234" width="442" height="331" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="81" y="235" width="440" height="329" viewBox="0 275 371 277" overflow="hidden">
        <image href="/practicum/p29-run.jpg" width="371" height="627"/>
      </svg>

      <text x="82" y="592" class="hint" style="font-size:14.5px">
        答复明确：“仅说明适用条款和办理入口，不代表已查询账户或已成功续借。”
      </text>
      <text x="82" y="613" class="source" style="font-size:14px">
        未涉及任何个人账户读写；时钟存在约 30 秒系统差异，不据此估算模型延迟。
      </text>

      <!-- Two clean horizontal pairing connectors (zero text crossing) -->
      <path d="M538 336H612" class="emphasis" :marker-end="`url(#${tipBlue})`"/>
      <rect x="545" y="304" width="60" height="24" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="575" y="321" text-anchor="middle" class="accent heavy" style="font-size:13.5px">核对①</text>

      <path d="M538 518H612" class="line" stroke-dasharray="5 4" :marker-end="`url(#${tipLine})`"/>
      <rect x="545" y="486" width="60" height="24" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
      <text x="575" y="503" text-anchor="middle" class="hint heavy" style="font-size:13.5px">核对②</text>

      <!-- Right Top: Native Expanded Clause p29-clause.jpg -->
      <rect x="616" y="192" width="600" height="252" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="636" y="220" class="accent heavy" style="font-size:18px">同次展开引用原图（p29-clause.jpg）</text>
      <text x="1198" y="219" text-anchor="end" class="source" style="font-size:14px">唯一一轮预览展开核对</text>

      <!-- Native image (351×141 -> 496×199, exact ratio) -->
      <rect x="667" y="233" width="498" height="201" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="668" y="234" width="496" height="199" viewBox="0 0 351 141" overflow="hidden">
        <image href="/practicum/p29-clause.jpg" width="351" height="141"/>
      </svg>

      <!-- Right Bottom: Identity Distinction & Evidence Boundary -->
      <rect x="616" y="458" width="600" height="166" rx="11" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
      <text x="636" y="484" class="accent heavy" style="font-size:17.5px">
        甲 · 普通图书、未到期且无人预约 → “我的借阅”选“申请续借”
      </text>
      <line x1="636" y1="495" x2="1196" y2="495" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="636" y="520" style="font-size:14.5px">
        • <tspan class="heavy">编号与引用：</tspan><tspan class="accent heavy">#3</tspan> 为库内位置、<tspan class="accent heavy">表一第 2 行</tspan> 为业务出处（引用标签 ≠ 自动正确）。
      </text>
      <text x="636" y="549" style="font-size:14.5px">
        • <tspan class="heavy">核验范围：</tspan>展开 #3 核对申请入口与三项条件；答复另含日期核验指引，
      </text>
      <text x="652" y="572" class="hint" style="font-size:14px">
        依据第二节 #5（见前态台账，V01 未展开 #5，P33 另作双依据展开核验）。
      </text>
      <text x="636" y="602" style="font-size:14.5px">
        • <tspan class="heavy">权限边界：</tspan>仅依指南说明入口，无账户读写或操作完成（#4 为相反条款）。
      </text>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text v-if="step === 0" x="64" y="660" class="heavy" style="font-size:21.5px">
      基于空白 Chatflow 独立搭建最小链（单绑 B 库），回答端同步接收原问与检索片段。
    </text>
    <text v-else-if="step === 1" x="64" y="660" class="heavy" style="font-size:21px">
      核实 V01 两层参数（库内 K=3、节点 K=4、阈值均关）；台账确认原问与 3 段全文送达模型。
    </text>
    <text v-else x="64" y="660" class="accent heavy" style="font-size:20px">
      申请入口及三项条件与展开 #3 原文吻合；日期核验指引据第二节 #5（P33 另作双依据核验），无账户读写。
    </text>
    <text x="64" y="692" class="source" style="font-size:15.5px">
      证据来源：本机 Dify 1.18.0 工作室预览 V01（p29-graph / query / run / clause.jpg 与 runs.json 脱敏记录）。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p29-mono { font: 700 15.5px Consolas, var(--sans); }
.lecture .lesson-figure .p29-mono-sm { font: 700 13.5px Consolas, var(--sans); }
.lecture .lesson-figure .p29-num { font: 700 15.5px var(--digits); font-variant-numeric: tabular-nums; }
</style>
