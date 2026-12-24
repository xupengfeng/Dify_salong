<script setup>
import FlowArrow from './FlowArrow.vue'
import SketchBracket from './SketchBracket.vue'
import { useSlideContext } from '@slidev/client'
import { rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()

const rows = Object.values(rules).sort((a, b) => a.row - b.row)
const rowY = rowNum => 232 + (rowNum - 1) * 49
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="借阅指南原表指代追溯、块长与重叠局限及文档治理到自定义分段与索引的转换图">
    <title>文档治理、指代补全与分段机制</title>
    <desc v-if="step === 0">展示 L1 表一第 3 行被孤立切出后，服务对象仅写“同上”，出现语义缺口。</desc>
    <desc v-else-if="step === 1">向上相邻重叠一行覆盖至第 2 行，服务对象仍为“同上”，说明 Overlap 不能保证跨行指代完整。</desc>
    <desc v-else-if="step === 2">继续向上追溯至第 1 行“普通图书”，揭示块长过短丢条件、过长混入相反规则的权衡。</desc>
    <desc v-else>区分文档治理、本课自定义分段与建立索引三环节，并将补全后的 L1 清洗稿甲、乙独立片段与原表行号对齐。</desc>

    <!-- ==================== UPPER ZONE: ORIGINAL L1 TABLE & MOVING BOUNDARY BRACKETS ==================== -->
    <g>
      <text x="64" y="176" class="heavy" style="font-size:22px">第一节　普通图书续借条件（表一）</text>

      <!-- Left dynamic chunk / overlap / trace bracket (x=64..158) -->
      <g v-if="step === 0">
        <SketchBracket :x="156" :top="333" :bottom="377"/>
        <rect x="64" y="339" width="74" height="32" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="101" y="361" text-anchor="middle" class="accent heavy" style="font-size:16px">孤立段</text>
      </g>
      <g v-else-if="step === 1">
        <!-- Nine dashes and eight gaps keep both tips and the midpoint inked. -->
        <SketchBracket :x="156" :top="284" :bottom="377" stroke-width="2.8" pathLength="102" stroke-dasharray="6 6"/>
        <rect x="64" y="294" width="76" height="68" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="102" y="321" text-anchor="middle" class="accent heavy" style="font-size:16px">重叠</text>
        <text x="102" y="347" text-anchor="middle" class="accent" style="font-size:16px">一行</text>
      </g>
      <g v-else-if="step === 2">
        <SketchBracket :x="156" :top="235" :bottom="377"/>
        <rect x="64" y="282" width="76" height="48" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="102" y="303" text-anchor="middle" class="accent heavy" style="font-size:15.5px">跨两行</text>
        <text x="102" y="323" text-anchor="middle" class="accent" style="font-size:15px">才闭合</text>
      </g>
      <g v-else>
        <text x="110" y="313" text-anchor="middle" class="heavy" style="font-size:19px">片段甲</text>
        <text x="110" y="362" text-anchor="middle" class="accent heavy" style="font-size:19px">片段乙</text>
      </g>

      <!-- Table outer container (x=162..1216, width=1054) -->
      <rect x="162" y="190" width="1054" height="190" rx="8" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
      <!-- Table header bar -->
      <path d="M163 198Q163 191 170 191H1208Q1215 191 1215 198V232H163Z" fill="#F3F5F8"/>
      <line x1="162" y1="232" x2="1216" y2="232" stroke="#66758A" stroke-width="1.8"/>

      <!-- Column headers -->
      <text x="198" y="219" text-anchor="middle" class="hint heavy" style="font-size:18.5px">行号</text>
      <text x="254" y="219" class="hint heavy" style="font-size:18.5px">服务对象</text>
      <text x="458" y="219" class="hint heavy" style="font-size:18.5px">当前状态</text>
      <text x="802" y="219" class="hint heavy" style="font-size:18.5px">办理方式</text>

      <!-- Table rows (exact L1 guide-original.md alignment) -->
      <g v-for="entry in rows" :key="entry.row">
        <line v-if="entry.row > 1" x1="162" :y1="rowY(entry.row)" x2="1216" :y2="rowY(entry.row)" stroke="#E2E8F0" stroke-width="1.3"/>

        <!-- Row highlight backgrounds -->
        <rect v-if="step === 0 && entry.row === 3" x="163" :y="rowY(3) + 1" width="1052" height="47" fill="var(--tint)"/>
        <rect v-else-if="step === 1 && entry.row >= 2" x="163" :y="rowY(entry.row) + 1" width="1052" height="47"
              :fill="entry.row === 2 ? '#F8FAFC' : 'var(--tint)'"/>
        <rect v-else-if="step === 2 && entry.row === 1" x="163" :y="rowY(1) + 1" width="1052" height="47" fill="var(--tint)"/>
        <rect v-else-if="step === 3 && entry.row === 3" x="163" :y="rowY(3) + 1" width="1052" height="47" fill="#F8FAFC"/>

        <!-- Visible row content vs omitted rows -->
        <template v-if="step >= 3 - entry.row">
          <text x="198" :y="rowY(entry.row) + 32" text-anchor="middle" style="font-size:20.5px"
                :class="step === 3 && entry.row === 3 ? 'accent heavy' : 'heavy'">{{ entry.row }}</text>
          <text x="254" :y="rowY(entry.row) + 32" style="font-size:21px"
                :class="entry.row === 1 && step >= 2 ? 'accent heavy' : entry.row > 1 ? 'heavy' : ''">
            {{ entry.row === 1 ? entry.subject : '同上' }}
          </text>

          <!-- Missing referent / unresolved cue pill inside subject col -->
          <g v-if="step === 0 && entry.row === 3">
            <rect x="310" :y="rowY(3) + 11" width="114" height="27" rx="13.5" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.4"/>
            <text x="367" :y="rowY(3) + 30" text-anchor="middle" class="accent heavy" style="font-size:15.5px">缺服务对象</text>
          </g>

          <text x="458" :y="rowY(entry.row) + 32" style="font-size:20.5px">{{ entry.state }}</text>
          <text x="802" :y="rowY(entry.row) + 32" style="font-size:20.5px">{{ entry.action }}</text>
        </template>
        <template v-else>
          <text x="198" :y="rowY(entry.row) + 32" text-anchor="middle" class="source" style="font-size:19px">—</text>
          <text x="254" :y="rowY(entry.row) + 32" class="source" style="font-size:19px">
            …（{{ step === 0 ? '未落入该孤立片段' : '仍未落入相邻重叠范围' }}）
          </text>
        </template>
      </g>

      <!-- Each elbow points back to the visible subject in the same column. -->
      <FlowArrow v-if="step === 1" :points="[[308, 355], [380, 355], [380, 306], [308, 306]]"
                 color="var(--blue)" :head="11"/>
      <g v-if="step >= 2" :stroke="step === 2 ? 'var(--blue)' : '#66758A'" stroke-width="2" fill="none">
        <FlowArrow :points="[[308, 355], [390, 355], [390, 257], [350, 257]]"
                   :color="step === 2 ? 'var(--blue)' : 'var(--line)'"/>
        <path d="M308 306H390" stroke-width="2.5"/>
        <circle cx="390" cy="306" r="3" :fill="step === 2 ? 'var(--blue)' : 'var(--line)'"/>
      </g>
    </g>

    <!-- ==================== LOWER ZONE: STEP 0 — SEMANTIC GAP DIAGNOSIS ==================== -->
    <g v-if="step === 0">
      <text x="162" y="468" class="heavy" style="font-size:28px">只看第 3 行，“同上”指的是哪类图书？</text>
      <text x="162" y="526" style="font-size:23px">读者的借阅状态和办理方式都在这一行，书种却写在前面的行里。</text>
      <text x="162" y="606" class="accent heavy" style="font-size:24px">向上多保留一行，能补回书种吗？</text>
    </g>

    <!-- ==================== LOWER ZONE: STEP 1 — OVERLAP BOUNDARY & LIMITATION ==================== -->
    <g v-else-if="step === 1">
      <rect x="64" y="406" width="1152" height="202" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>

      <!-- Left visual: Chunk overlap window diagram (G3-R02 explicit row-level analogy badge) -->
      <text x="86" y="438" class="hint heavy" style="font-size:18.5px">相邻重叠（Overlap）窗口</text>
      <rect x="314" y="418" width="212" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="420" y="436" text-anchor="middle" class="accent heavy" style="font-size:15.5px">按行示意（非参数值）</text>
      <rect x="86" y="458" width="256" height="72" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>
      <text x="176" y="491" text-anchor="middle" class="heavy" style="font-size:17.5px">前一段（含行 2）</text>
      <text x="176" y="516" text-anchor="middle" class="hint" style="font-size:16px">服务对象：同上</text>

      <rect x="266" y="458" width="256" height="72" rx="8" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 4"/>
      <rect x="266" y="459" width="76" height="70" fill="var(--tint)" opacity="0.85"/>
      <text x="304" y="490" text-anchor="middle" class="accent heavy" style="font-size:16px">重叠区</text>
      <text x="304" y="513" text-anchor="middle" class="accent" style="font-size:15.5px">行 2</text>
      <text x="432" y="491" text-anchor="middle" class="accent heavy" style="font-size:17.5px">当前段（行 3）</text>
      <text x="432" y="516" text-anchor="middle" class="accent" style="font-size:16px">服务对象：同上</text>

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
      <rect x="64" y="406" width="524" height="140" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
      <rect x="84" y="424" width="114" height="28" rx="14" fill="#FFFFFF" stroke="#66758A" stroke-width="1.3"/>
      <text x="141" y="444" text-anchor="middle" class="heavy" style="font-size:16.5px">块长过短</text>
      <text x="84" y="486" class="heavy" style="font-size:21px">丢失前置条件与指代源头</text>
      <text x="84" y="520" class="hint" style="font-size:18.5px">须跨两行追至第 1 行才见“普通图书”。</text>

      <!-- Center trade-off double arrow -->
      <path d="M614 469L627 457V464H653V457L666 469L653 481V474H627V481Z"
            stroke="var(--blue)" stroke-width="2" stroke-linejoin="round" fill="var(--tint)"/>
      <text x="640" y="508" text-anchor="middle" class="hint" style="font-size:16px">块长权衡</text>

      <rect x="692" y="406" width="524" height="140" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
      <rect x="712" y="424" width="114" height="28" rx="14" fill="#FFFFFF" stroke="#66758A" stroke-width="1.3"/>
      <text x="769" y="444" text-anchor="middle" class="heavy" style="font-size:16.5px">块长过长</text>
      <text x="712" y="486" class="heavy" style="font-size:21px">混入条件相反的业务规则</text>
      <text x="712" y="520" class="hint" style="font-size:18.5px">逾期、无人预约、已被预约三条规则挤入同段。</text>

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
      <text x="82" y="427" class="accent heavy" style="font-size:21px">文档治理</text>
      <text x="82" y="461" style="font-size:18px">清洗原文，补全“同上”，保留节表行号</text>

      <FlowArrow :points="[[495, 439], [513, 439]]" color="var(--blue)" kind="chevron" :head="14"/>

      <rect x="520" y="396" width="456" height="86" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
      <text x="538" y="427" class="heavy" style="font-size:21px">自定义分段（Chunking）</text>
      <text x="538" y="461" style="font-size:18px">本例优先按 ===CHUNK=== 切分，超长再切</text>

      <FlowArrow :points="[[983, 439], [1001, 439]]" kind="chevron" :head="14"/>

      <rect x="1008" y="396" width="208" height="86" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
      <text x="1026" y="427" class="heavy" style="font-size:21px">建立索引</text>
      <text x="1026" y="461" style="font-size:18px">向量索引与词项索引</text>

      <!-- Aligned Cleaned Independent Fragments (from existing guide-clean.md) -->
      <text x="64" y="533" class="heavy" style="font-size:21px">清洗后的片段能否独立读懂？</text>
      <g v-for="(id, i) in ['甲', '乙']" :key="id" :transform="`translate(0 ${575 + i * 62})`">
        <path d="M64 -26H1216" class="fine"/>
        <text x="110" y="12" text-anchor="middle" class="heavy" style="font-size:19px">片段{{ id }}</text>
        <text x="198" y="12" text-anchor="middle" class="hint" style="font-size:19px">第 {{ rules[id].row }} 行</text>
        <text x="254" y="12" class="accent heavy" style="font-size:21px">{{ rules[id].subject }}</text>
        <text x="458" y="12" style="font-size:20.5px">{{ rules[id].state }}</text>
        <text x="802" y="12" style="font-size:20.5px">{{ rules[id].action }}</text>
      </g>
    </g>
  </svg>
</template>
