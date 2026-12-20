<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const arrow = 'p14-arrow-' + useId()
const focus = 'p14-focus-' + useId()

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
  <p class="scope">检索增强生成 · RAG</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="RAG 离线入库建索引与在线检索生成双阶段架构，以及四种知识利用方式对比与原问证据汇合">
    <title>RAG 的知识索引与在线生成机制</title>
    <desc v-if="step === 0">上部展示离线入库构建 L1 外部索引（不训练模型权重）；下部按改变对象与适用条件比较直接上下文输入、RAG、微调与实时工具查询。</desc>
    <desc v-else-if="step === 1">上部离线索引独立于单次请求；下部展示在线问答中检索句查询已有索引并将候选条款经模板引用注入回答模型的 Context 槽。</desc>
    <desc v-else>在线问答末态展示原问业务条件与检索条款乙在回答模型内汇合，依据 L1 表一第 3 行给出无法续借结论。</desc>
    <defs>
      <marker :id="arrow" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#66758A"/>
      </marker>
      <marker :id="focus" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== SHARED PROBLEM BANNER ==================== -->
    <g>
      <rect x="64" y="155" width="90" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="109" y="175" text-anchor="middle" class="accent heavy" style="font-size:16.5px">本课问题</text>
      <text x="168" y="178" class="heavy" style="font-size:25px">{{ question }}</text>
      <text x="1216" y="176" text-anchor="end" class="source" style="font-size:17.5px">
        L1 课堂虚构规则 · 离线入库不训练模型权重
      </text>
    </g>

    <!-- ==================== UPPER ZONE: OFFLINE DATA PREPARATION & INDEXING ==================== -->
    <g>
      <rect x="64" y="198" width="1152" height="152" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>

      <!-- Left phase label -->
      <rect x="82" y="214" width="154" height="28" rx="14"
            :fill="step === 0 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 0 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.4"/>
      <text x="159" y="234" text-anchor="middle" style="font-size:16.5px"
            :class="step === 0 ? 'accent heavy' : 'hint heavy'">提问前 · 离线入库</text>
      <text x="84" y="274" class="heavy" style="font-size:18px">预先准备外部索引</text>
      <text x="84" y="301" class="hint" style="font-size:16.5px">不随每次问答重建</text>
      <text x="84" y="326" class="hint" style="font-size:16.5px">不修改模型权重</text>

      <!-- Step 1: L1 Source Document -->
      <rect x="258" y="214" width="166" height="120" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <g stroke="#485568" stroke-width="2" fill="none" stroke-linejoin="round">
        <path d="M321 226H353L365 238V274H321Z M353 226V238H365"/>
        <path d="M330 247H356 M330 256H356 M330 265H346" stroke-width="1.6"/>
      </g>
      <text x="341" y="301" text-anchor="middle" class="heavy" style="font-size:19.5px">L1 借阅指南</text>
      <text x="341" y="323" text-anchor="middle" class="hint" style="font-size:16px">原始规则文档</text>

      <!-- Arrow 1 -> 2 -->
      <path d="M424 274H458" class="line" :marker-end="`url(#${arrow})`"/>

      <!-- Step 2: Clean & Chunk -->
      <rect x="462" y="214" width="176" height="120" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <g fill="#EDF2FF" stroke="#485568" stroke-width="1.6">
        <rect x="520" y="228" width="60" height="12" rx="2"/>
        <rect x="520" y="245" width="60" height="12" rx="2"/>
        <rect x="520" y="262" width="60" height="12" rx="2"/>
      </g>
      <text x="550" y="301" text-anchor="middle" class="heavy" style="font-size:19.5px">清洗与分段</text>
      <text x="550" y="323" text-anchor="middle" class="hint" style="font-size:16px">独立片段＋保留出处</text>

      <!-- Arrow 2 -> 3 -->
      <path d="M638 274H672" class="line" :marker-end="`url(#${arrow})`"/>

      <!-- Step 3: External Index Container (reusing G1 p39-rag.png anchor) -->
      <rect x="676" y="214" width="204" height="120" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <image href="/art/p39-rag.png" x="688" y="224" width="50" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="744" y="255" class="heavy" :class="{ accent: step === 1 }" style="font-size:20px">外部索引库</text>
      <text x="778" y="298" text-anchor="middle" class="hint" style="font-size:16.5px">向量 / 词项索引容器</text>
      <text x="778" y="322" text-anchor="middle" class="source" style="font-size:16px">文档变更须同步更新索引</text>

      <!-- Right Reference Clauses Card (shared identity 甲 / 乙) -->
      <rect x="894" y="214" width="306" height="120" rx="9" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 4"/>
      <text x="910" y="242" class="hint heavy" style="font-size:17.5px">索引出处 · 第一节 表一</text>
      <line x1="910" y1="252" x2="1184" y2="252" stroke="#E2E8F0" stroke-width="1.2"/>
      <text x="910" y="284" style="font-size:17px">
        <tspan class="heavy">甲</tspan><tspan dx="8" class="hint">第 {{ rules.甲.row }} 行 · 未到期、{{ rules.甲.brief }}</tspan>
      </text>
      <text x="910" y="317" style="font-size:17px">
        <tspan class="heavy" :class="{ accent: step === 2 }">乙</tspan><tspan dx="8" :class="step === 2 ? 'accent heavy' : 'hint'">第 {{ rules.乙.row }} 行 · 未到期、{{ rules.乙.brief }}</tspan>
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

      <text x="64" y="660" class="heavy" style="font-size:22.5px">
        离线入库仅构建外部索引而非训练模型权重；本课借短指南解剖 RAG 链路。
      </text>
      <text x="64" y="692" class="source" style="font-size:17.5px">
        微调用于适配稳定任务模式与输出风格，不保证知识时效；RAG 亦须同步重建索引，不自动保证更新即时生效。
      </text>
    </g>

    <!-- ==================== STEPS 1–2: ONLINE RUNTIME ARCHITECTURE & P10-CONSISTENT CONTEXT INJECTION ==================== -->
    <g v-else>
      <!-- Architectural temporal boundary between Offline Preparation and Online Execution -->
      <line x1="64" y1="368" x2="1216" y2="368" stroke="#CBD5E1" stroke-width="1.6" stroke-dasharray="6 5"/>
      <rect x="966" y="354" width="234" height="28" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="1083" y="373" text-anchor="middle" class="source" style="font-size:16px">离线准备 / 在线执行时序边界</text>

      <!-- Online Runtime Container -->
      <rect x="64" y="386" width="1152" height="240" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="1.8"/>
      <rect x="82" y="398" width="152" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
      <text x="158" y="417" text-anchor="middle" class="accent heavy" style="font-size:16px">提问后 · 在线问答</text>
      <text x="244" y="417" class="hint" style="font-size:16.5px">每次提问只查询已有索引，不重建知识库</text>

      <!-- Station 1: User Original Question (widened 212 -> 232 so subtitle has generous padding) -->
      <rect x="82" y="460" width="232" height="86" rx="10"
            :fill="step === 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 2 ? 2.2 : 1.6"/>
      <text x="198" y="496" text-anchor="middle" class="heavy" :class="{ accent: step === 2 }" style="font-size:21.5px">读者原问</text>
      <text x="198" y="527" text-anchor="middle" class="hint" style="font-size:16px">普通图书 · 未到期 · 已被预约</text>

      <!-- Arrow: Question -> Retrieval -->
      <path d="M314 503H380" :class="step === 1 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 1 ? focus : arrow})`"/>
      <text x="347" y="490" text-anchor="middle" :class="step === 1 ? 'accent heavy' : 'hint'" style="font-size:17px">检索句</text>

      <!-- Station 2: Retrieval -->
      <rect x="384" y="460" width="162" height="86" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="465" y="496" text-anchor="middle" class="heavy" :class="{ accent: step === 1 }" style="font-size:21.5px">知识检索</text>
      <text x="465" y="527" text-anchor="middle" class="hint" style="font-size:16px">召回与筛选候选</text>

      <!-- G3-R01: Clean dual cross-boundary routes (Request solid UP + Return dashed DOWN) with ZERO text intersection -->
      <!-- Track A: Request (solid) Retrieval -> External Index -->
      <path d="M518 460V448Q518 440 526 440H686Q694 440 694 432V338"
            :class="step === 1 ? 'emphasis' : 'line'"
            :marker-end="`url(#${step === 1 ? focus : arrow})`"/>
      <rect x="550" y="354" width="136" height="28" rx="14" fill="#FFFFFF"
            :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
      <text x="618" y="373" text-anchor="middle" style="font-size:16px"
            :class="step === 1 ? 'accent heavy' : 'hint'">↑ 查询已有索引</text>

      <!-- Track B: Return (dashed) External Index -> Retrieval -->
      <path d="M732 334V462Q732 470 724 470H550"
            stroke-dasharray="6 4"
            :class="step === 1 ? 'emphasis' : 'line'"
            :marker-end="`url(#${step === 1 ? focus : arrow})`"/>
      <rect x="742" y="354" width="112" height="28" rx="14" fill="#FFFFFF"
            :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
      <text x="798" y="373" text-anchor="middle" style="font-size:16px"
            :class="step === 1 ? 'accent heavy' : 'hint'">↓ 返回候选</text>

      <!-- Station 3: Answer Model (Teaching Message Layout Diagram — G3-R01) -->
      <rect x="772" y="402" width="426" height="208" rx="12" fill="#F8FAFC" stroke="#66758A" stroke-width="1.8"/>
      <image href="/art/p39-llm.png" x="786" y="410" width="40" height="34" preserveAspectRatio="xMidYMid meet"/>
      <text x="834" y="435" class="heavy" style="font-size:19.5px">回答模型（教学消息布局示意）</text>

      <!-- Inner Message 1: system + embedded dashed Context slot (consistent with P10) -->
      <rect x="788" y="458" width="394" height="62" rx="8" fill="#FFFFFF"
            :stroke="step >= 1 ? 'var(--blue)' : '#66758A'" :stroke-width="step === 1 ? 2 : 1.5"/>
      <rect x="798" y="475" width="74" height="28" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="835" y="494" text-anchor="middle" class="rag-role">system</text>
      <rect x="880" y="466" width="292" height="46" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="1026" y="495" text-anchor="middle" class="accent heavy" style="font-size:16.5px">+ Context 引用：乙（表一第 3 行）</text>

      <!-- Inner Message 2: user (original question business conditions) -->
      <rect x="788" y="532" width="394" height="62" rx="8"
            :fill="step === 2 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="step === 2 ? 2.2 : 1.4"/>
      <rect x="798" y="549" width="74" height="28" rx="5" fill="#FFFFFF"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.1"/>
      <text x="835" y="568" text-anchor="middle" class="rag-role" :class="{ accent: step === 2 }">user</text>
      <text x="884" y="569" style="font-size:16px" :class="step === 2 ? 'accent heavy' : 'hint'">
        {{ step === 1 ? '分步揭示（实际调用一并含原问）' : '原问：普通图书 · 未到期 · 已被预约' }}
      </text>

      <!-- Arrow: Retrieval -> system Context slot -->
      <path d="M546 510H784" class="emphasis" :marker-end="`url(#${focus})`"/>
      <text x="658" y="498" text-anchor="middle" class="accent heavy" style="font-size:17px">选入条款与出处</text>
      <text x="658" y="532" text-anchor="middle" class="source" style="font-size:16px">经模板注入 Context 槽</text>

      <!-- Step 2 Convergence Path: User Original Question -> user message -->
      <g v-if="step === 2">
        <path d="M198 546V570Q198 578 206 578H784" class="emphasis" :marker-end="`url(#${focus})`"/>
        <rect x="348" y="564" width="302" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="499" y="584" text-anchor="middle" class="accent heavy" style="font-size:17px">原问携带业务条件 → 与条款汇合</text>
      </g>

      <!-- Bottom Conclusion & Technical Scope Qualifier -->
      <text v-if="step === 1" x="64" y="660" class="heavy" style="font-size:22.5px">
        检索查询已有索引并返回候选，经模板注入回答消息；排错先查是否召回，再查模型是否收到。
      </text>
      <text v-else x="64" y="660" class="accent heavy" style="font-size:22.5px">
        原问条件与规则在回答模型汇合：依据乙（表一第 {{ rules.乙.row }} 行），{{ rules.乙.action }}
      </text>
      <text x="64" y="692" class="source" style="font-size:17px">
        教学通用 RAG 路径与消息布局示意（实线请求、虚线返回；分步揭示不等于先发送缺原问消息）；Context 语法同 P10。
      </text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .rag-role { font: 650 16px Consolas, monospace; fill: #485568; }
</style>
