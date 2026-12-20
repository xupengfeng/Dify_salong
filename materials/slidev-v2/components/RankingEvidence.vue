<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p28-tip-line-' + useId()
const tipBlue = 'p28-tip-blue-' + useId()

const configs = [
  { label: '混合加权 · 语义 0.7 / 关键词 0.3', q2Rank: '第 2 名', q1Rank: '第 1 名', top3: '甲 → 乙 → 第二节' },
  { label: '混合加权 · 语义 0.3 / 关键词 0.7', q2Rank: '第 2 名', q1Rank: '第 1 名', top3: '甲 → 乙 → 第二节' },
  { label: '模型重排 · bge-reranker-v2-m3', q2Rank: '第 2 名', q1Rank: '第 1 名', top3: '甲 → 乙 → 第二节' },
]
</script>

<template>
  <p class="scope">实验二 · 历史 B 库召回测试</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="B 库两道原题在三种排序配置下的原始配置与召回截图、相反条款对照及目标排名矩阵">
    <title>检索排序策略对照实验</title>
    <desc v-if="step === 0">首态展示固定同一 B 库的三种排序配置与两道原题（n = 2），统一 Top K = 3、关闭分数阈值，并注明两题存在措辞差异。</desc>
    <desc v-else-if="step === 1">第二态放大已预约题的模型重排实测截图（p17-rerank-reserved.jpg），对照本次排序居首的相反条件条款甲与排第 2 的适用条款乙及对应原文转录，不对居首原因作未经验证的因果归因。</desc>
    <desc v-else>第三态呈现完整的两题三配置目标排名矩阵、Hit@1 = 1/2 与 Hit@3 = 2/2 指标口径及小样本边界，明确展示分不跨配置比较量纲。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== FIXED TOP PREMISE STRIP ==================== -->
    <g>
      <rect x="64" y="144" width="1152" height="44" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <rect x="78" y="153" width="112" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="134" y="171" text-anchor="middle" class="accent heavy" style="font-size:15px">固定实验条件</text>
      <text x="204" y="172" class="heavy" style="font-size:17.5px">
        同一 B 库（guide-clean.md） · 统一 Top K = 3 · 分数阈值关闭 ·
        <tspan class="accent">样本量 n = 2（两道原题）</tspan>
      </text>
      <text x="1202" y="171" text-anchor="end" class="source" style="font-size:15px">
        六次第 3 项均为第二节（非丙）
      </text>
    </g>

    <!-- ==================== STEP 0: 3 CONFIGS + 2 FIXED QUESTIONS ==================== -->
    <g v-if="step === 0">
      <!-- Left: Settings evidence -->
      <rect x="64" y="200" width="510" height="424" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="82" y="229" class="heavy" style="font-size:17.5px">三类排序配置（模型重排为例）</text>
      <text x="556" y="228" text-anchor="end" class="source" style="font-size:14px">p17-rerank-settings.jpg</text>

      <!-- Native settings screenshot (625×341 -> 474×259) -->
      <rect x="81" y="241" width="476" height="261" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="82" y="242" width="474" height="259" viewBox="6 211 625 341" overflow="hidden">
        <image href="/practicum/p17-rerank-settings.jpg" width="639" height="763"/>
      </svg>

      <!-- Three config tags -->
      <text x="82" y="527" class="hint heavy" style="font-size:15.5px">本组对比的三套 B 库召回测试配置：</text>
      <g v-for="(c, i) in configs" :key="c.label" :transform="`translate(82 ${536 + i * 28})`">
        <circle cx="8" cy="11" r="4" :fill="i === 2 ? '#0033FF' : '#66758A'"/>
        <text x="22" y="16" :class="i === 2 ? 'accent heavy' : 'heavy'" style="font-size:15.5px">{{ c.label }}</text>
      </g>

      <!-- Right: 2 Questions & pre-defined target clauses -->
      <rect x="594" y="200" width="622" height="424" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="614" y="229" class="heavy" style="font-size:19px">两道固定原题（n = 2）与预设目标条款</text>
      <line x1="612" y1="242" x2="1198" y2="242" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Q1 Card -->
      <rect x="614" y="256" width="582" height="128" rx="9" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
      <rect x="628" y="268" width="128" height="26" rx="13" fill="#FFFFFF" stroke="#66758A" stroke-width="1.2"/>
      <text x="692" y="286" text-anchor="middle" class="heavy" style="font-size:14.5px">题 1 · 无人预约</text>
      <text x="1180" y="286" text-anchor="end" class="hint heavy" style="font-size:15px">目标：甲（表一第 2 行 · Chunk-03）</text>
      <text x="628" y="324" class="heavy" style="font-size:20px">普通图书还没到期，也没人预约，我在哪里续借？</text>
      <text x="628" y="362" class="hint" style="font-size:15.5px">
        对应原文：未到期且无人预约 → 在“我的借阅”中选择“申请续借”。
      </text>

      <!-- Q2 Card (highlighted for next reveal) -->
      <rect x="614" y="398" width="582" height="132" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.7"/>
      <rect x="628" y="410" width="128" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="692" y="428" text-anchor="middle" class="accent heavy" style="font-size:14.5px">题 2 · 已被预约</text>
      <text x="1180" y="428" text-anchor="end" class="accent heavy" style="font-size:15px">目标：乙（表一第 3 行 · Chunk-04）</text>
      <text x="628" y="466" class="heavy" style="font-size:20px">普通图书尚未到期但已被预约时，应到哪里续借？</text>
      <text x="628" y="506" class="hint" style="font-size:15.5px">
        对应原文：已被其他读者预约，尚未到期 → <tspan class="accent heavy">无法续借，请按原到期日归还。</tspan>
      </text>

      <!-- Wording difference notice -->
      <rect x="614" y="544" width="582" height="64" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 4"/>
      <text x="630" y="571" class="heavy" style="font-size:14.5px">
        口径说明：两题存在措辞差异（“还没到期” vs “尚未到期”），非单变量对照。
      </text>
      <text x="630" y="596" class="source" style="font-size:14.5px">
        3 配置 × 2 题共 6 次召回测试，复用同一组原题；已逐图核对 6 份原始记录。
      </text>
    </g>

    <!-- ==================== STEP 1: ZOOM INTO RESERVED QUESTION OPPOSITE CLAUSES ==================== -->
    <g v-else-if="step === 1">
      <!-- Left: Magnified native screenshot p17-rerank-reserved.jpg -->
      <rect x="64" y="200" width="448" height="424" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="82" y="229" class="heavy" style="font-size:18.5px">题 2（已预约）· 模型重排前两项原图</text>

      <!-- Native screenshot (355×286 -> 412×332) -->
      <rect x="81" y="242" width="414" height="334" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="82" y="243" width="412" height="332" viewBox="429 52 355 286" overflow="hidden">
        <image href="/practicum/p17-rerank-reserved.jpg" width="795" height="737"/>
      </svg>
      <text x="82" y="596" class="source" style="font-size:14px">
        p17-rerank-reserved.jpg（展示分 0.95 / 0.90 仅对应本截图，
      </text>
      <text x="82" y="614" class="source" style="font-size:14px">
        不作跨配置量纲比较）
      </text>

      <!-- Horizontal pairing arrows from Chunk-03 (top half) and Chunk-04 (bottom half) -->
      <path d="M512 320H556" class="line" :marker-end="`url(#${tipLine})`"/>
      <path d="M512 490H556" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <!-- Right Top Card: Rank #1 甲 (opposite condition) -->
      <rect x="560" y="200" width="656" height="176" rx="11" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6"/>
      <rect x="578" y="216" width="114" height="28" rx="14" fill="#F1F5F9" stroke="#66758A" stroke-width="1.2"/>
      <text x="635" y="235" text-anchor="middle" class="heavy" style="font-size:15.5px">第 1 名 · 甲</text>
      <text x="706" y="236" class="heavy" style="font-size:18.5px">Chunk-03 · 表一第 2 行（本图 0.95）</text>
      <rect x="1062" y="216" width="136" height="28" rx="14" fill="#FEF2F2" stroke="#B42318" stroke-width="1.2"/>
      <text x="1130" y="235" text-anchor="middle" style="font-size:14.5px; fill:#B42318" class="heavy">× 预约条件相反</text>

      <rect x="578" y="256" width="620" height="62" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
      <text x="592" y="280" class="source heavy" style="font-size:13.5px">原文转录（guide-clean.md）</text>
      <text x="592" y="305" style="font-size:15.5px">
        普通图书 · <tspan style="fill:#B42318" class="heavy">未到期且无人预约</tspan> → 在“我的借阅”中选择“申请续借”。
      </text>
      <text x="578" y="352" class="hint" style="font-size:16.5px">
        甲包含续借入口相关表述，本次排序居首，但预约条件与原问相反。
      </text>

      <!-- Right Bottom Card: Rank #2 乙 (applicable target) -->
      <rect x="560" y="392" width="656" height="184" rx="11" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <rect x="578" y="408" width="114" height="28" rx="14" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="635" y="427" text-anchor="middle" class="accent heavy" style="font-size:15.5px">第 2 名 · 乙</text>
      <text x="706" y="428" class="accent heavy" style="font-size:18.5px">Chunk-04 · 表一第 3 行（本图 0.90）</text>
      <rect x="1062" y="408" width="136" height="28" rx="14" fill="#141923"/>
      <text x="1130" y="427" text-anchor="middle" style="font-size:14.5px; fill:#FFFFFF" class="heavy">✓ 本题适用目标</text>

      <rect x="578" y="448" width="620" height="62" rx="8" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="592" y="472" class="source heavy" style="font-size:13.5px">原文转录（guide-clean.md）</text>
      <text x="592" y="497" style="font-size:15.5px">
        普通图书 · <tspan class="accent heavy">已被其他读者预约，尚未到期</tspan> → <tspan class="heavy">无法续借，按原到期日归还。</tspan>
      </text>
      <text x="578" y="544" class="heavy" style="font-size:15.5px">
        满足三项业务条件却排第 2 位；仅取首位将遗漏乙（模型重排未将其提至首位）。
      </text>

      <!-- Rank 3 fact bar -->
      <rect x="560" y="588" width="656" height="36" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="578" y="611" class="hint" style="font-size:14.5px">
        本轮第 3 项为 <tspan class="heavy">Chunk-05（第二节 · 核对到期日，本图 0.73）</tspan>，六次实测均未现逾期条款丙。
      </text>
    </g>

    <!-- ==================== STEP 2: FULL 2-QUESTION × 3-CONFIG RANKING MATRIX + METRICS ==================== -->
    <g v-else>
      <!-- Left: Compact original evidence anchor -->
      <rect x="64" y="200" width="356" height="424" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="80" y="227" class="heavy" style="font-size:17.5px">实测证据：模型重排 · 已预约题</text>

      <!-- Native screenshot (355×286 -> 324×261) -->
      <rect x="79" y="238" width="326" height="263" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="80" y="239" width="324" height="261" viewBox="429 52 355 286" overflow="hidden">
        <image href="/practicum/p17-rerank-reserved.jpg" width="795" height="737"/>
      </svg>

      <text x="80" y="524" class="heavy" style="font-size:15px">本截图展示分：#1 甲 0.95 / #2 乙 0.90</text>
      <text x="80" y="547" class="source" style="font-size:14px">仅对应模型重排该图，不跨配置比较量纲。</text>
      <line x1="80" y1="560" x2="404" y2="560" stroke="#E2E8F0" stroke-width="1.2"/>
      <text x="80" y="582" class="hint" style="font-size:14px">备查（措辞敏感性）：偏语义换问“还能续借</text>
      <text x="80" y="603" class="hint" style="font-size:14px">吗？”时 03/04 界面同显 0.72，乙仍排第 2。</text>

      <!-- Right: Full 3-Config × 2-Question Rank Matrix -->
      <rect x="440" y="200" width="776" height="424" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.7"/>
      <text x="460" y="229" class="accent heavy" style="font-size:19px">两题 × 三配置目标名次矩阵（已逐图核对全部 6 份原始记录）</text>

      <!-- Table Header -->
      <rect x="458" y="242" width="740" height="34" rx="6" fill="#F1F5F9"/>
      <text x="472" y="264" class="hint heavy" style="font-size:15.5px">B 库排序配置（Top K=3 · 阈值关）</text>
      <text x="832" y="264" text-anchor="middle" class="accent heavy" style="font-size:15.5px">题 2 已预约（乙）</text>
      <text x="964" y="264" text-anchor="middle" class="hint heavy" style="font-size:15.5px">题 1 未预约（甲）</text>
      <text x="1116" y="264" text-anchor="middle" class="hint heavy" style="font-size:15.5px">Top 3 实测顺次</text>

      <!-- 3 Config Rows (focus strictly on rank & item identity, no score bars) -->
      <g v-for="(c, i) in configs" :key="c.label" :transform="`translate(458 ${284 + i * 48})`">
        <rect x="0" y="0" width="740" height="42" rx="7"
              :fill="i === 2 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="i === 2 ? 'var(--blue)' : '#E2E8F0'" :stroke-width="i === 2 ? 1.4 : 1.2"/>
        <text x="14" y="27" class="heavy" style="font-size:16.5px">{{ c.label }}</text>

        <!-- Q2 Rank Pill -->
        <rect x="332" y="8" width="84" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="374" y="26" text-anchor="middle" class="accent heavy" style="font-size:15.5px">{{ c.q2Rank }}</text>

        <!-- Q1 Rank Pill -->
        <rect x="464" y="8" width="84" height="26" rx="13" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
        <text x="506" y="26" text-anchor="middle" class="heavy" style="font-size:15.5px">{{ c.q1Rank }}</text>

        <!-- Top 3 sequence -->
        <text x="658" y="27" text-anchor="middle" class="hint heavy" style="font-size:15px">{{ c.top3 }}</text>
      </g>

      <!-- Metrics Box -->
      <rect x="458" y="438" width="740" height="66" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
      <text x="476" y="467" class="heavy" style="font-size:20px">
        每组（n = 2）：
        <tspan dx="10" class="accent">Hit@1 = 1 / 2</tspan>
        <tspan dx="24" class="accent">Hit@3 = 2 / 2</tspan>
      </text>
      <text x="476" y="494" class="hint" style="font-size:15.5px">
        <tspan class="accent heavy">Hit@K 仅度量目标条款进入前 K 候选的覆盖率</tspan>，与最终回答正确率分属不同指标。
      </text>

      <!-- Scientific Limitations -->
      <rect x="458" y="516" width="740" height="94" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="474" y="542" style="font-size:15.5px">
        • <tspan class="heavy">小样本边界：</tspan>样本量仅为 n = 2 且两题存在措辞差异，不据此评价各排序策略总体优劣。
      </text>
      <text x="474" y="569" style="font-size:15.5px">
        • <tspan class="heavy">操作口径：</tspan>从 K = 3 结果中“截看首位” <tspan class="accent heavy">≠</tspan> 重新设定 Top K = 1 重跑检索。
      </text>
      <text x="474" y="596" class="source" style="font-size:14.5px">
        • 原始记录核对：6 次召回（17-b / p17-semantic-reserved / keyword-* / rerank-*）前三顺次一致。
      </text>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text v-if="step === 0" x="64" y="660" class="heavy" style="font-size:21.5px">
      固定同一 B 库、Top K = 3 与关闭阈值，用两道原题横向比较加权混合与模型重排。
    </text>
    <text v-else-if="step === 1" x="64" y="660" class="heavy" style="font-size:21.5px">
      已预约题中，条件相反的甲仍排第 1、适用条款乙排第 2；相关性高不等于业务条件适用。
    </text>
    <text v-else x="64" y="660" class="accent heavy" style="font-size:21.5px">
      本组 n = 2 下三配置目标名次相同（Hit@1 = 1/2，Hit@3 = 2/2）；检索覆盖与回答正确须分项核验。
    </text>
    <text x="64" y="692" class="source" style="font-size:15.5px">
      证据来源：历史 B 库召回测试原图（p17-rerank-settings / p17-rerank-reserved.jpg 及另 4 份配置原图核对）；独立于 P16–P18 教学算例。
    </text>
  </svg>
</template>
