<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()

// T01 implemented: fine-tuning adapts stable task patterns/output style and does not guarantee knowledge freshness;
// RAG updates still require index synchronization (not automatically instantaneous).
const approaches = [
  ['直接上下文输入', '仅当次请求消息', '短且固定资料直入提示（短文档无须一律建 RAG）'],
  ['RAG（检索增强）', '外部索引＋按需选入消息', '长文档、常更新或须出处定位（更新须同步建索引）'],
  ['微调（Fine-tuning）', '模型或适配器参数', '适配稳定任务模式与输出风格，不保证知识时效'],
  ['实时工具查询', '外部接口实时返回', '个人账户、实时库存或受控业务状态'],
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="RAG 离线入库建索引与在线检索生成双阶段架构，以及四种知识利用方式对比与原问证据汇合">
    <title>RAG 的知识索引与在线生成机制</title>
    <desc v-if="step === 0">上部展示离线入库构建 L1 外部索引（不训练模型权重）；下部按改变对象与适用条件比较直接上下文输入、RAG、微调与实时工具查询。</desc>
    <desc v-else-if="step === 1">上部离线索引独立于单次请求；下部展示在线问答中检索句查询已有索引并将候选条款经模板引用注入回答模型的 Context 槽。</desc>
    <desc v-else>在线问答末态展示原问业务条件与检索条款乙在回答模型内汇合，依据 L1 表一第 3 行给出无法续借结论。</desc>

    <DialogueAvatar speaker="user" x="64" y="144"/>
    <text x="116" y="174" class="heavy" style="font-size:25px">{{ question }}</text>

    <!-- ==================== UPPER ZONE: OFFLINE DATA PREPARATION & INDEXING ==================== -->
    <g>
      <rect x="64" y="198" width="1152" height="152" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>

      <!-- Left phase label -->
      <text x="86" y="249" style="font-size:22px" :class="step === 0 ? 'accent heavy' : 'heavy'">离线入库</text>
      <text x="86" y="285" class="hint" style="font-size:18px">预先建立索引</text>
      <text x="86" y="315" class="hint" style="font-size:18px">不修改模型权重</text>

      <!-- Step 1: L1 Source Document -->
      <path d="M236 216V332 M892 216V332" class="fine"/>
      <g stroke="var(--muted)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M316 216.4Q333 215.3 352 216Q360.7 223.5 368 232Q367.3 252 368.2 273.9
                 C351 275 334 273.1 316 274Q316.9 242 316 216.4Z" fill="white"/>
        <path d="M352 216Q351.6 224.3 352 232Q360.4 231.5 368 232" fill="#E6EEFC"/>
        <path d="M352 237l3 -3 M358 237l3 -3 M364 236l2 -2" stroke-width="1.3" stroke-opacity="0.5"/>
        <path d="M326 242.5Q341 241.3 358 242 M326 253Q341 253.7 357 252.7 M326 264Q336 263.3 346 264" stroke-width="1.7"/>
      </g>
      <text x="341" y="301" text-anchor="middle" class="heavy" style="font-size:19.5px">L1 借阅指南</text>
      <text x="341" y="323" text-anchor="middle" class="hint" style="font-size:16px">原始规则文档</text>

      <!-- Arrow 1 -> 2 -->
      <FlowArrow :points="[[402, 247], [480, 247]]" kind="outline" :head="16" :weight="2"
                 :color="step === 0 ? 'var(--blue)' : 'var(--line)'"/>

      <!-- Step 2: Clean & Chunk -->
      <g v-for="(x, i) in [508, 513, 509]" :key="i" :transform="`translate(${x} ${218 + i * 20})`"
         stroke="var(--line)" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 0Q39 -1 77 0Q80 0 80 3L79.8 12Q80 15 77 15Q39 14.2 3 15.3Q0 15 0 12L0.2 3Q0 0 3 0Z"
              :fill="i === 1 ? '#DCE6FF' : 'white'" stroke-width="1.8"/>
        <path d="M8 7.6l4 -4 M13 11.2l6 -6 M26 7.6Q48 6.8 71 7.7" stroke-width="1.6" fill="none"/>
      </g>
      <text x="550" y="301" text-anchor="middle" class="heavy" style="font-size:19.5px">清洗与分段</text>
      <text x="550" y="323" text-anchor="middle" class="hint" style="font-size:16px">独立片段＋保留出处</text>

      <!-- Arrow 2 -> 3 -->
      <FlowArrow :points="[[612, 247], [662, 247]]" kind="outline" :head="16" :weight="2"
                 :color="step === 0 ? 'var(--blue)' : 'var(--line)'"/>

      <!-- Step 3: External Index Container (reusing G1 p39-rag.png anchor) -->
      <g :stroke="step === 1 ? 'var(--blue)' : 'var(--line)'" :stroke-width="step === 1 ? 2.2 : 1.8" stroke-linecap="round">
        <path d="M676 222C676.8 255 675.2 289 676 322C676 340 880 340 880 322Q881 272 880 222"
              :fill="step === 1 ? 'var(--tint)' : 'white'"/>
        <path d="M676 222C676 215 722 209.4 778 210C834 210.5 880 214.8 880 222
                 C880 228.3 834 234.5 778 234C722 233.6 676 229.2 676 222Z"
              :fill="step === 1 ? '#D9E4FF' : '#ECF0F6'"/>
        <path d="M689 225l6 -6 M700 227l11 -11 M711 228l14 -14 M723 229l15 -15 M735 230l17 -17
                 M747 231l18 -18 M759 231l18 -18 M771 231l18 -18 M783 231l18 -18 M795 231l18 -18
                 M807 231l17 -17 M819 230l15 -15 M831 229l13 -13 M843 228l10 -10 M855 226l7 -7"
              stroke-width="1.5" stroke-opacity="0.30" fill="none"/>
      </g>
      <image href="/art/p39-rag.png" x="690" y="239" width="48" height="39" preserveAspectRatio="xMidYMid meet"/>
      <text x="744" y="266" class="heavy" :class="{ accent: step === 1 }" style="font-size:20px">外部索引库</text>
      <text x="778" y="296" text-anchor="middle" class="hint" style="font-size:16.5px">向量 / 词项索引容器</text>
      <text x="778" y="318" text-anchor="middle" class="source" style="font-size:16px">文档变更须同步更新索引</text>

      <!-- Right Reference Clauses Card (shared identity 甲 / 乙) -->
      <text x="910" y="242" class="hint heavy" style="font-size:17.5px">索引出处 · 第一节 表一</text>
      <line x1="910" y1="252" x2="1184" y2="252" stroke="#E2E8F0" stroke-width="1.2"/>
      <text x="910" y="284" class="hint" style="font-size:18px">
        <tspan class="heavy">甲</tspan><tspan dx="8">第 {{ rules.甲.row }} 行 · 未到期、{{ rules.甲.brief }}</tspan>
      </text>
      <text x="910" y="317" :class="step === 2 ? 'accent heavy' : 'hint'" style="font-size:18px">
        <tspan class="heavy">乙</tspan><tspan dx="8">第 {{ rules.乙.row }} 行 · 未到期、{{ rules.乙.brief }}</tspan>
      </text>
    </g>

    <!-- ==================== STEP 0: 4 KNOWLEDGE UTILIZATION APPROACHES (T01) ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="370" width="1152" height="254" rx="10" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
      <text x="86" y="402" class="hint heavy" style="font-size:19px">方式</text>
      <text x="314" y="402" class="hint heavy" style="font-size:19px">改变的对象</text>
      <text x="606" y="402" class="hint heavy" style="font-size:19px">适用条件与边界</text>
      <line x1="80" y1="416" x2="1200" y2="416" stroke="#66758A" stroke-width="1.8"/>

      <g v-for="([mode, target, fit], i) in approaches" :key="mode" :transform="`translate(0 ${452 + i * 50})`">
        <rect v-if="i === 1" x="74" y="-29" width="1132" height="44" rx="6" fill="var(--tint)"/>
        <line v-if="i > 0 && i !== 1 && i !== 2" x1="80" y1="-31" x2="1200" y2="-31" stroke="#E2E8F0" stroke-width="1.2"/>
        <text x="86" class="heavy" :class="{ accent: i === 1 }" style="font-size:21px">{{ mode }}</text>
        <text x="314" :class="{ 'accent heavy': i === 1 }" style="font-size:20px">{{ target }}</text>
        <text x="606" :class="{ 'accent heavy': i === 1 }" style="font-size:19.5px">{{ fit }}</text>
      </g>

      <text x="64" y="665" class="heavy" style="font-size:24px">规则已经入库，回答模型怎样才能读到它？</text>
    </g>

    <!-- ==================== STEPS 1–2: ONLINE RUNTIME ARCHITECTURE & P10-CONSISTENT CONTEXT INJECTION ==================== -->
    <g v-else>
      <text x="86" y="420" class="accent heavy" style="font-size:22px">在线问答</text>
      <text x="210" y="420" class="hint" style="font-size:18px">每次提问只查询已有索引</text>

      <!-- Station 1: User Original Question (widened 212 -> 232 so subtitle has generous padding) -->
      <rect x="82" y="460" width="232" height="86" rx="10"
            :fill="step === 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 2 ? 2.2 : 1.6"/>
      <text x="198" y="496" text-anchor="middle" class="heavy" :class="{ accent: step === 2 }" style="font-size:21.5px">读者原问</text>
      <text x="198" y="527" text-anchor="middle" class="hint" style="font-size:16px">普通图书 · 未到期 · 已被预约</text>

      <!-- Arrow: Question -> Retrieval -->
      <FlowArrow :points="[[321, 506], [377, 506]]" :head="13" :weight="step === 1 ? 3.5 : 2.5"
                 :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
      <text x="349" y="488" text-anchor="middle" :class="step === 1 ? 'accent heavy' : 'hint'" style="font-size:17px">检索句</text>

      <!-- Station 2: Retrieval -->
      <rect x="384" y="460" width="162" height="86" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="465" y="496" text-anchor="middle" class="heavy" :class="{ accent: step === 1 }" style="font-size:21.5px">知识检索</text>
      <text x="465" y="527" text-anchor="middle" class="hint" style="font-size:16px">召回与筛选候选</text>

      <!-- G3-R01: Clean dual cross-boundary routes (Request solid UP + Return dashed DOWN) with ZERO text intersection -->
      <!-- Track A: Request (solid) Retrieval -> External Index -->
      <path d="M692 350H716 M738 350H762" stroke="white" stroke-width="5"/>
      <FlowArrow :points="[[500, 455], [500, 436], [704, 436], [704, 339]]" :head="13"
                 :weight="step === 1 ? 3.5 : 2.5" :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
      <text x="688" y="384" text-anchor="end" style="font-size:18px"
            :class="step === 1 ? 'accent heavy' : 'hint'">请求查询</text>

      <!-- Track B: Return (dashed) External Index -> Retrieval -->
      <FlowArrow :points="[[750, 340], [750, 470], [554, 470]]" :head="13" dash="7 5"
                 :weight="step === 1 ? 3.5 : 2.5" :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
      <text x="766" y="384" style="font-size:18px"
            :class="step === 1 ? 'accent heavy' : 'hint'">返回候选片段</text>

      <!-- Station 3: Answer Model (Teaching Message Layout Diagram — G3-R01) -->
      <rect x="772" y="402" width="426" height="208" rx="12" fill="#F8FAFC" stroke="#66758A" stroke-width="1.8"/>
      <image href="/art/p39-llm.png" x="786" y="410" width="40" height="34" preserveAspectRatio="xMidYMid meet"/>
      <text x="834" y="435" class="heavy" style="font-size:20px">回答模型收到的消息（示意）</text>

      <!-- Inner Message 1: system + embedded dashed Context slot (consistent with P10) -->
      <rect x="788" y="458" width="394" height="62" rx="8" fill="#FFFFFF"
            :stroke="step >= 1 ? 'var(--blue)' : '#66758A'" :stroke-width="step === 1 ? 2 : 1.5"/>
      <rect x="798" y="475" width="74" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="835" y="494" text-anchor="middle" class="rag-role">system</text>
      <rect x="880" y="466" width="292" height="46" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="1026" y="495" text-anchor="middle" class="accent heavy" style="font-size:18px">Context 引用乙（表一第 3 行）</text>

      <!-- Inner Message 2: user (original question business conditions) -->
      <rect x="788" y="532" width="394" height="62" rx="8"
            :fill="step === 2 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="step === 2 ? 2.2 : 1.4"/>
      <rect x="798" y="549" width="74" height="28" rx="5" fill="#FFFFFF"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.1"/>
      <text x="835" y="568" text-anchor="middle" class="rag-role" :class="{ accent: step === 2 }">user</text>
      <DialogueAvatar speaker="user" x="880" y="546" :size="34"/>
      <text x="922" y="569" style="font-size:16px" :class="step === 2 ? 'accent heavy' : 'hint'">
        {{ step === 1 ? '本轮读者原问' : '普通图书 · 未到期 · 已被预约' }}
      </text>

      <!-- Arrow: Retrieval -> system Context slot -->
      <path d="M772 478V500" stroke="white" stroke-width="6"/>
      <FlowArrow :points="[[553, 504], [586, 504], [586, 489], [781, 489]]" :head="13" :weight="3.5" color="var(--blue)"/>
      <text x="664" y="531" text-anchor="middle" class="accent heavy" style="font-size:18px">模板引用条款与出处</text>

      <!-- Step 2 Convergence Path: User Original Question -> user message -->
      <g v-if="step === 2">
        <path d="M772 552V574" stroke="white" stroke-width="6"/>
        <FlowArrow :points="[[198, 550], [198, 566], [781, 566]]" :head="13" :weight="3.5" color="var(--blue)"/>
        <text x="488" y="596" text-anchor="middle" class="accent heavy" style="font-size:18px">原问提供书种、到期与预约条件</text>
      </g>

      <text v-if="step === 1" x="64" y="660" class="heavy" style="font-size:23px">
        先看检索有没有召回目标条款，再核对模型收到的消息。
      </text>
      <g v-else>
        <DialogueAvatar speaker="assistant" x="64" y="630"/>
        <text x="116" y="660" class="heavy" style="font-size:24px">
          普通图书未到期但已被预约，适用乙（表一第 {{ rules.乙.row }} 行）。<tspan class="accent">{{ rules.乙.action }}</tspan>
        </text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .rag-role { font: 650 16px Consolas, monospace; fill: #485568; }
</style>
