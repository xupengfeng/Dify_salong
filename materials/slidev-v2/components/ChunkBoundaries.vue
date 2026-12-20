<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const upTip = 'p15-up-' + useId()
const upBlue = 'p15-up-blue-' + useId()
const flowTip = 'p15-flow-' + useId()
const flowBlue = 'p15-flow-blue-' + useId()

const rows = Object.values(rules).sort((a, b) => a.row - b.row)
const rowY = rowNum => 232 + (rowNum - 1) * 49
const stageBadges = [
  '状态 1/4 · 孤立取出第 3 行',
  '状态 2/4 · 相邻重叠（按行示意 · 非参数值）',
  '状态 3/4 · 跨两行追溯指代源头（按行示意）',
  '状态 4/4 · 治理补全与分段转换（L1 清洗稿）',
]
</script>

<template>
  <p class="scope">文档治理与 Chunking · L1 借阅指南</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="借阅指南原表指代追溯、块长与重叠局限及文档治理到自定义分段与索引的转换图">
    <title>文档治理、指代补全与分段机制</title>
    <desc v-if="step === 0">展示 L1 表一第 3 行被孤立切出后，服务对象仅写“同上”，出现语义缺口。</desc>
    <desc v-else-if="step === 1">向上相邻重叠一行覆盖至第 2 行，服务对象仍为“同上”，说明 Overlap 不能保证跨行指代完整。</desc>
    <desc v-else-if="step === 2">继续向上追溯至第 1 行“普通图书”，揭示块长过短丢条件、过长混入相反规则的权衡。</desc>
    <desc v-else>区分文档治理、本课自定义分段与建立索引三环节，并将补全后的 L1 清洗稿甲、乙独立片段与原表行号对齐。</desc>
    <defs>
      <marker :id="upTip" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="upBlue" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#0033FF"/>
      </marker>
      <marker :id="flowTip" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="flowBlue" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== UPPER ZONE: ORIGINAL L1 TABLE & MOVING BOUNDARY BRACKETS ==================== -->
    <g>
      <text x="64" y="176" class="heavy" style="font-size:20.5px">L1 原表：第一节 · 普通图书续借条件（表一）</text>
      <text x="1216" y="176" text-anchor="end" class="source" style="font-size:17.5px">{{ stageBadges[step] }}</text>

      <!-- Left dynamic chunk / overlap / trace bracket (x=64..152) -->
      <g v-if="step === 0">
        <path d="M150 333H138V377H150" stroke="var(--blue)" stroke-width="3" fill="none"/>
        <rect x="64" y="339" width="68" height="32" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="98" y="361" text-anchor="middle" class="accent heavy" style="font-size:15.5px">孤立段</text>
      </g>
      <g v-else-if="step === 1">
        <path d="M150 284H138V377H150" stroke="var(--blue)" stroke-width="2.8" stroke-dasharray="6 4" fill="none"/>
        <rect x="64" y="303" width="68" height="54" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="98" y="321" text-anchor="middle" class="accent heavy" style="font-size:14.5px">Overlap</text>
        <text x="98" y="337" text-anchor="middle" class="accent" style="font-size:13.5px">+1行类比</text>
        <text x="98" y="352" text-anchor="middle" class="source" style="font-size:12.5px">非参数值</text>
      </g>
      <g v-else-if="step === 2">
        <path d="M150 235H138V377H150" stroke="var(--blue)" stroke-width="3" fill="none"/>
        <rect x="64" y="284" width="68" height="44" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="98" y="303" text-anchor="middle" class="accent heavy" style="font-size:15px">跨两行</text>
        <text x="98" y="321" text-anchor="middle" class="accent" style="font-size:14.5px">才闭合</text>
      </g>
      <g v-else>
        <!-- Step 3: row-to-fragment correspondence badges -->
        <rect x="64" y="291" width="84" height="30" rx="15" fill="#F8FAFC" stroke="#66758A" stroke-width="1.3"/>
        <text x="106" y="311" text-anchor="middle" class="heavy" style="font-size:15.5px">行2 → 甲</text>
        <rect x="64" y="340" width="84" height="30" rx="15" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="106" y="360" text-anchor="middle" class="accent heavy" style="font-size:15.5px">行3 → 乙</text>
      </g>

      <!-- Table outer container (x=156..1216, width=1060) -->
      <rect x="156" y="190" width="1060" height="190" rx="8" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
      <!-- Table header bar -->
      <path d="M157 198Q157 191 164 191H1208Q1215 191 1215 198V232H157Z" fill="#F3F5F8"/>
      <line x1="156" y1="232" x2="1216" y2="232" stroke="#66758A" stroke-width="1.8"/>

      <!-- Column headers -->
      <text x="194" y="219" text-anchor="middle" class="hint heavy" style="font-size:18.5px">行号</text>
      <text x="252" y="219" class="hint heavy" style="font-size:18.5px">服务对象</text>
      <text x="458" y="219" class="hint heavy" style="font-size:18.5px">当前状态</text>
      <text x="802" y="219" class="hint heavy" style="font-size:18.5px">办理方式</text>

      <!-- Table rows (exact L1 guide-original.md alignment) -->
      <g v-for="entry in rows" :key="entry.row">
        <line v-if="entry.row > 1" x1="156" :y1="rowY(entry.row)" x2="1216" :y2="rowY(entry.row)" stroke="#E2E8F0" stroke-width="1.3"/>

        <!-- Row highlight backgrounds -->
        <rect v-if="step === 0 && entry.row === 3" x="157" :y="rowY(3) + 1" width="1058" height="47" fill="var(--tint)"/>
        <rect v-else-if="step === 1 && entry.row >= 2" x="157" :y="rowY(entry.row) + 1" width="1058" height="47"
              :fill="entry.row === 2 ? '#F8FAFC' : 'var(--tint)'"/>
        <rect v-else-if="step === 2 && entry.row === 1" x="157" :y="rowY(1) + 1" width="1058" height="47" fill="var(--tint)"/>
        <rect v-else-if="step === 3 && entry.row === 3" x="157" :y="rowY(3) + 1" width="1058" height="47" fill="#F8FAFC"/>

        <!-- Visible row content vs omitted rows -->
        <template v-if="step >= 3 - entry.row">
          <text x="194" :y="rowY(entry.row) + 32" text-anchor="middle" style="font-size:20.5px"
                :class="step === 3 && entry.row === 3 ? 'accent heavy' : 'heavy'">{{ entry.row }}</text>
          <text x="252" :y="rowY(entry.row) + 32" style="font-size:21px"
                :class="entry.row === 1 && step >= 2 ? 'accent heavy' : entry.row > 1 ? 'heavy' : ''">
            {{ entry.row === 1 ? entry.subject : '同上' }}
          </text>

          <!-- Missing referent / unresolved cue pill inside subject col -->
          <g v-if="step === 0 && entry.row === 3">
            <rect x="310" :y="rowY(3) + 11" width="114" height="27" rx="13.5" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.4"/>
            <text x="367" :y="rowY(3) + 30" text-anchor="middle" class="accent heavy" style="font-size:15.5px">缺服务对象</text>
          </g>
          <g v-else-if="step === 1 && entry.row === 2">
            <rect x="304" :y="rowY(2) + 11" width="96" height="27" rx="13.5" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.3"/>
            <text x="352" :y="rowY(2) + 30" text-anchor="middle" class="accent heavy" style="font-size:15px">仍未闭合</text>
          </g>

          <text x="458" :y="rowY(entry.row) + 32" style="font-size:20.5px">{{ entry.state }}</text>
          <text x="802" :y="rowY(entry.row) + 32" style="font-size:20.5px">{{ entry.action }}</text>
        </template>
        <template v-else>
          <text x="194" :y="rowY(entry.row) + 32" text-anchor="middle" class="source" style="font-size:19px">—</text>
          <text x="252" :y="rowY(entry.row) + 32" class="source" style="font-size:19px">
            …（{{ step === 0 ? '未落入该孤立片段' : '仍未落入相邻重叠范围' }}）
          </text>
        </template>
      </g>

      <!-- Upward anaphora trace arrows between 同上 -> 同上 -> 普通图书 (fixed column x=416) -->
      <path v-if="step >= 1" d="M416 358V316"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'" :stroke-width="step === 1 ? 2.6 : 2"
            fill="none" :marker-end="`url(#${step === 1 ? upBlue : upTip})`"/>
      <path v-if="step >= 2" d="M416 309V266"
            :stroke="step === 2 ? 'var(--blue)' : '#66758A'" :stroke-width="step === 2 ? 2.6 : 2"
            fill="none" :marker-end="`url(#${step === 2 ? upBlue : upTip})`"/>
    </g>

    <!-- ==================== LOWER ZONE: STEP 0 — SEMANTIC GAP DIAGNOSIS ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="408" width="1152" height="196" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
      <rect x="64" y="408" width="6" height="196" rx="3" fill="var(--blue)"/>
      <text x="96" y="456" class="heavy" style="font-size:25px">
        语义缺口：第 3 行孤立切出后，“同上”丢失上行书种语境。
      </text>
      <text x="96" y="502" style="font-size:21.5px">
        分段边界直接决定单条检索结果所携带的上下文；单读第 3 行无法确认“普通图书”前提。
      </text>
      <rect x="96" y="534" width="844" height="44" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
      <text x="116" y="563" class="accent heavy" style="font-size:19.5px">
        检验：若仅向上设置相邻重叠（Overlap +1 行 · 按行示意，非参数值），能否补回服务对象？
      </text>
    </g>

    <!-- ==================== LOWER ZONE: STEP 1 — OVERLAP BOUNDARY & LIMITATION ==================== -->
    <g v-else-if="step === 1">
      <rect x="64" y="406" width="1152" height="202" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>

      <!-- Left visual: Chunk overlap window diagram (G3-R02 explicit row-level analogy badge) -->
      <text x="86" y="438" class="hint heavy" style="font-size:18.5px">相邻重叠（Overlap）窗口</text>
      <rect x="314" y="418" width="208" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="418" y="436" text-anchor="middle" class="accent heavy" style="font-size:15px">按行示意（非参数值）</text>
      <rect x="86" y="458" width="256" height="72" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>
      <text x="176" y="491" text-anchor="middle" class="heavy" style="font-size:17.5px">前一段（含行 2）</text>
      <text x="176" y="516" text-anchor="middle" class="hint" style="font-size:15.5px">服务对象：同上</text>

      <rect x="266" y="458" width="256" height="72" rx="8" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 4"/>
      <rect x="266" y="459" width="76" height="70" fill="var(--tint)" opacity="0.85"/>
      <text x="304" y="490" text-anchor="middle" class="accent heavy" style="font-size:15.5px">重叠区</text>
      <text x="304" y="512" text-anchor="middle" class="accent" style="font-size:14.5px">行 2</text>
      <text x="432" y="491" text-anchor="middle" class="accent heavy" style="font-size:17.5px">当前段（行 3）</text>
      <text x="432" y="516" text-anchor="middle" class="accent" style="font-size:15.5px">服务对象：同上</text>

      <text x="86" y="564" class="source" style="font-size:17px">相邻重叠带回第 2 行，但仍未触及第 1 行“普通图书”。</text>

      <!-- Vertical divider -->
      <line x1="546" y1="426" x2="546" y2="588" stroke="#E2E8F0" stroke-width="1.5"/>

      <!-- Right takeaway -->
      <text x="576" y="456" class="accent heavy" style="font-size:23.5px">Overlap 是边界缓冲，不能保证语义完整</text>
      <text x="576" y="502" style="font-size:20.5px">• 可保留跨切分点的局部连续文本，缓解句中断裂。</text>
      <text x="576" y="542" style="font-size:20.5px">• 面对跨多行连续“同上”或远离表头的表格行，</text>
      <text x="594" y="576" class="heavy" style="font-size:20.5px">仅靠重叠仍无法可靠补全缺失指代。</text>
    </g>

    <!-- ==================== LOWER ZONE: STEP 2 — CHUNK SIZE TRADE-OFF ==================== -->
    <g v-else-if="step === 2">
      <!-- Two opposing trade-off cards -->
      <rect x="64" y="406" width="540" height="140" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
      <rect x="84" y="424" width="114" height="28" rx="14" fill="#FFFFFF" stroke="#66758A" stroke-width="1.3"/>
      <text x="141" y="444" text-anchor="middle" class="heavy" style="font-size:16.5px">块长过短</text>
      <text x="84" y="486" class="heavy" style="font-size:21px">丢失前置条件与指代源头</text>
      <text x="84" y="520" class="hint" style="font-size:18.5px">须跨两行追至第 1 行才见“普通图书”。</text>

      <!-- Center trade-off double arrow -->
      <text x="640" y="484" text-anchor="middle" class="accent heavy" style="font-size:28px">↔</text>
      <text x="640" y="514" text-anchor="middle" class="hint" style="font-size:16px">块长权衡</text>

      <rect x="676" y="406" width="540" height="140" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
      <rect x="696" y="424" width="114" height="28" rx="14" fill="#FFFFFF" stroke="#66758A" stroke-width="1.3"/>
      <text x="753" y="444" text-anchor="middle" class="heavy" style="font-size:16.5px">块长过长</text>
      <text x="696" y="486" class="heavy" style="font-size:21px">混入条件相反的业务规则</text>
      <text x="696" y="520" class="hint" style="font-size:18.5px">逾期、无人预约、已被预约三条规则挤入同段。</text>

      <!-- Conclusion band -->
      <rect x="64" y="566" width="1152" height="58" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="88" y="603" class="accent heavy" style="font-size:22px">
        工程路径：先完成文档治理（解析、清洗、指代补全与留出处），再配置分段与索引参数。
      </text>
    </g>

    <!-- ==================== LOWER ZONE: STEP 3 — 3-STAGE SEPARATION & CLEANED FRAGMENTS ==================== -->
    <g v-else>
      <!-- 3-Stage Separation Ribbon: Governance -> Custom Chunking -> Indexing -->
      <rect x="64" y="396" width="424" height="86" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="82" y="426" class="accent heavy" style="font-size:19.5px">① 文档治理（分段前）</text>
      <text x="82" y="454" style="font-size:16.5px">解析、清洗噪声、展开“同上”指代</text>
      <text x="82" y="474" class="hint" style="font-size:16px">并保留节 / 表 / 行出处（不靠参数自动补齐）</text>

      <path d="M488 439H516" class="emphasis" :marker-end="`url(#${flowBlue})`"/>

      <rect x="520" y="396" width="456" height="86" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
      <text x="538" y="426" class="heavy" style="font-size:19.5px">② 分段 Chunking（本课自定义路径）</text>
      <text x="538" y="454" style="font-size:16.5px">===CHUNK=== 优先划界，块长上限与重叠控粒度</text>
      <text x="538" y="474" class="hint" style="font-size:16px">参数为控制因素，语义完整性仍须人工检查</text>

      <path d="M976 439H1004" class="line" :marker-end="`url(#${flowTip})`"/>

      <rect x="1008" y="396" width="208" height="86" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
      <text x="1026" y="426" class="heavy" style="font-size:19.5px">③ 建立索引</text>
      <text x="1026" y="454" class="hint" style="font-size:16.5px">为独立片段建立</text>
      <text x="1026" y="474" class="hint" style="font-size:16.5px">向量 / 词项索引</text>

      <!-- Aligned Cleaned Independent Fragments (from existing guide-clean.md) -->
      <text x="64" y="514" class="hint heavy" style="font-size:18px">
        现有 L1 清洗稿产出独立片段（与原表行号对应，已补回服务对象）
      </text>

      <!-- Fragment 甲 (Row 2) -->
      <rect x="64" y="528" width="1152" height="54" rx="9" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
      <text x="90" y="563" class="heavy" style="font-size:25px">甲</text>
      <text x="140" y="562" class="hint" style="font-size:18px">原表第 {{ rules.甲.row }} 行</text>
      <rect x="264" y="540" width="112" height="30" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="320" y="561" text-anchor="middle" class="accent heavy" style="font-size:18.5px">{{ rules.甲.subject }}</text>
      <text x="400" y="562" style="font-size:20px">{{ rules.甲.state }}</text>
      <text x="742" y="562" style="font-size:20px">{{ rules.甲.action }}</text>

      <!-- Fragment 乙 (Row 3) -->
      <rect x="64" y="592" width="1152" height="54" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="90" y="627" class="accent heavy" style="font-size:25px">乙</text>
      <text x="140" y="626" class="accent" style="font-size:18px">原表第 {{ rules.乙.row }} 行</text>
      <rect x="264" y="604" width="112" height="30" rx="6" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.5"/>
      <text x="320" y="625" text-anchor="middle" class="accent heavy" style="font-size:18.5px">{{ rules.乙.subject }}</text>
      <text x="400" y="626" class="heavy" style="font-size:20px">{{ rules.乙.state }}</text>
      <text x="742" y="626" class="heavy" style="font-size:20px">{{ rules.乙.action }}</text>
    </g>

    <!-- ==================== PERSISTENT BOTTOM TECHNICAL BOUNDARY FOOTER ==================== -->
    <text v-if="step < 3" x="64" y="688" class="source" style="font-size:17px">
      原文取自 L1 指南（guide-original.md）；“+1 行”为按行示意（非参数值），实际块长、重叠单位及分段规则按所用配置/版本核验。
    </text>
    <text v-else x="64" y="688" class="source" style="font-size:17.5px">
      改写片段取自现有 L1 清洗稿（guide-clean.md）；“分隔符优先划界”限定本课自定义分段，P27 中 A→A′ 同改清洗与分段不拆分归因。
    </text>
  </svg>
</template>
