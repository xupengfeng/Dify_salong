<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const arrow = 'rag-arrow-' + useId()
const focus = 'rag-focus-' + useId()
const approaches = [
  ['直接上下文输入', '仅当前请求上下文', '短且固定材料直入上下文（短文档无须一律建 RAG）'],
  ['RAG（检索增强）', '外部索引＋按需选入上下文', '长文档、高频更新或须出处定位与范围隔离'],
  ['微调（Fine-tuning）', '模型或适配器参数', '固化任务模式与输出风格；知识更新依赖重训'],
  ['实时工具查询', '外部接口返回结果', '个人账户、实时库存或受控业务状态'],
]
</script>

<template>
  <p class="scope">检索增强生成 · RAG</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="四种知识利用方式对照与借阅指南入库及在线问答流程">
    <title>资料预先入库，作答时取回条款</title>
    <desc>按改变对象与适用条件比较直接上下文输入、RAG、微调和实时工具查询，再拆解入库与在线问答。</desc>
    <defs>
      <marker :id="arrow" markerWidth="14" markerHeight="14" refX="13" refY="7" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L14 7L0 14Z" fill="var(--line)"/>
      </marker>
      <marker :id="focus" markerWidth="16" markerHeight="16" refX="15" refY="8" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L16 8L0 16Z" fill="var(--blue)"/>
      </marker>
    </defs>
    <text x="64" y="184" class="heavy" style="font-size: 28px">{{ question }}</text>
    <path d="M64 388H1216" class="fine"/>
    <text x="64" y="276" class="heavy" style="font-size: 27px">提问前</text>
    <text x="64" y="318" class="hint">离线入库</text>

    <g class="line" stroke-linejoin="round">
      <path d="M285 236H329L345 252V306H285Z M329 236V252H345 M297 266H333 M297 279H333 M297 292H318"/>
      <path d="M518 241H587V258H518Z M518 266H587V283H518Z M518 291H587V308H518Z"/>
      <ellipse cx="786" cy="244" rx="44" ry="12"/>
      <path d="M742 244V294C742 311 830 311 830 294V244 M742 269C742 286 830 286 830 269"/>
    </g>
    <g class="line" :marker-end="`url(#${arrow})`">
      <path d="M372 272H488"/><path d="M615 272H711"/>
    </g>
    <g text-anchor="middle" style="font-size: 24px">
      <text x="315" y="352">L1 借阅指南</text>
      <text x="552" y="352">分段并保留出处</text>
      <text x="786" y="352">建立索引</text>
    </g>
    <g class="hint">
      <text x="912" y="261">第一节 · 表一</text>
      <text x="912" y="303" class="hint">甲　第{{ rules.甲.row }}行　未到期、{{ rules.甲.brief }}</text>
      <text x="912" y="345" class="hint">乙　第{{ rules.乙.row }}行　未到期、{{ rules.乙.brief }}</text>
    </g>

    <g v-if="step === 0">
      <text x="64" y="424" class="hint heavy">方式</text>
      <text x="306" y="424" class="hint heavy">改变的对象</text>
      <text x="650" y="424" class="hint heavy">适用条件</text>
      <path d="M64 438H1216" class="line"/>
      <g v-for="([mode, target, fit], i) in approaches" :key="mode" :transform="`translate(0 ${478 + i * 44})`">
        <path v-if="i" d="M64 -28H1216" class="fine"/>
        <text x="64" class="heavy" :class="{ accent: i === 1 }" style="font-size: 22px">{{ mode }}</text>
        <text x="306" style="font-size: 21px">{{ target }}</text>
        <text x="650" style="font-size: 21px">{{ fit }}</text>
      </g>
      <text x="64" y="672" class="heavy" style="font-size: 24px">离线入库仅构建外部索引，不改变模型权重；短文档可直入上下文，本课借短指南解剖链路。</text>
    </g>

    <g v-else>
      <text x="64" y="484" class="heavy" style="font-size: 27px">提问后</text>
      <text x="64" y="528" class="hint">在线问答</text>
      <text x="253" y="488" style="font-size: 27px" class="heavy">读者原问</text>
      <text x="553" y="488" text-anchor="middle" class="heavy" style="font-size: 27px">检索</text>
      <text x="435" y="461" text-anchor="middle" class="hint">检索句</text>
      <path class="line" d="M376 479H503" :marker-end="`url(#${arrow})`"/>
      <path d="M742 284H709Q701 284 701 292V372Q701 380 693 380H561Q553 380 553 388V448"
            class="line" :marker-end="`url(#${arrow})`"/>
      <text x="756" y="459" text-anchor="middle" class="hint">选入的条款与出处</text>
      <path d="M601 479H919" :class="step === 1 ? 'line' : 'emphasis'"
            :marker-end="`url(#${step === 1 ? arrow : focus})`"/>
      <g v-if="step === 2">
        <path d="M309 506V555Q309 563 317 563H919" class="emphasis" :marker-end="`url(#${focus})`"/>
        <text x="604" y="547" class="accent heavy" text-anchor="middle" style="font-size: 23px">原问中的条件</text>
      </g>
      <rect x="927" y="437" width="289" height="152" rx="5" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <text x="1072" y="497" text-anchor="middle" style="font-size: 28px" class="heavy">回答模型</text>
      <text x="1072" y="546" class="hint" text-anchor="middle">{{ step === 1 ? '读取检索到的条款' : '核对条件，依据原文回答' }}</text>
      <text v-if="step === 1" x="64" y="666" style="font-size: 26px">检索环节提供候选规则；生成阶段须结合用户原问中的业务条件。</text>
      <text v-if="step === 2" x="64" y="666" class="heavy" style="font-size: 27px">依据乙（表一第 {{ rules.乙.row }} 行），{{ rules.乙.action }}</text>
    </g>
  </svg>
</template>
