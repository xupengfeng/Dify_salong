<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const libs = [
  {
    name: 'A 库',
    setup: '原表 · 向量检索',
    file: '17-a.jpg',
    chunk: 'Chunk-07',
    scoreLabel: '向量展示分 0.81',
    sourceFile: 'guide-original.md',
    transcript: [
      '| 2 | 同上 | 未到期且无人预约 |',
      '在“我的借阅”中选择“申请续借”。',
    ],
    focusWord: '同上',
    ok: false,
    badge: '× 缺独立书种',
    verdict: '需回看原表第 1 行确认书种',
  },
  {
    name: 'A′ 库',
    setup: '清洗稿 · 向量检索',
    file: 'p17-a-prime.jpg',
    chunk: 'Chunk-03',
    scoreLabel: '向量展示分 0.81',
    sourceFile: 'guide-clean.md',
    transcript: [
      '第一节，表一第 2 行。服务对象：普通图书。',
      '当前状态：未到期且无人预约。',
      '办理方式：在“我的借阅”中选择“申请续借”。',
    ],
    focusWord: '普通图书',
    ok: true,
    badge: '✓ 单段完整',
    verdict: '含完整书种与条件，可独立引用',
  },
  {
    name: 'B 库',
    setup: '清洗稿 · 混合检索',
    file: '17-b.jpg',
    chunk: 'Chunk-03',
    scoreLabel: '混合展示分 0.73',
    sourceFile: 'guide-clean.md',
    transcript: [
      '第一节，表一第 2 行。服务对象：普通图书。',
      '当前状态：未到期且无人预约。',
      '办理方式：在“我的借阅”中选择“申请续借”。',
    ],
    focusWord: '普通图书',
    ok: true,
    badge: '✓ 单段完整',
    verdict: '含完整书种与条件，可独立引用',
  },
]

const colX = i => 64 + i * 392
</script>

<template>
  <p class="scope">实验二 · 历史同题召回测试</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="A、A′、B 三库同题首位召回原图证据与原文转录完整性对照图">
    <title>三库同题召回对照与片段完整性</title>
    <desc v-if="step === 0">历史召回测试（固定原题）：同尺度对照同为向量检索的 A 库与 A′ 库首位原图及对应 L1 原文转录，突出“同上”缺书种与“普通图书”补全；A 到 A′ 同改清洗与分段不拆贡献。</desc>
    <desc v-else>并入清洗稿混合检索的 B 库首位原图与转录，确认三库均首位命中同一表一第 2 行；明确向量分 0.81 与混合分 0.73 属不同策略不作跨策略横比。</desc>

    <!-- ==================== FIXED TOP QUESTION BANNER ==================== -->
    <g>
      <rect x="64" y="146" width="118" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="123" y="166" text-anchor="middle" class="accent heavy" style="font-size:15.5px">固定原题</text>
      <text x="194" y="169" class="heavy" style="font-size:24px">普通图书还没到期，也没人预约，我在哪里续借？</text>
      <text x="1216" y="167" text-anchor="end" class="source" style="font-size:15.5px">
        同一目标条款：第一节 · 表一第 2 行
      </text>
    </g>

    <!-- ==================== 3 EQUAL-SCALE EVIDENCE COLUMNS (FIXED SLOTS, ZERO JUMP) ==================== -->
    <g v-for="(lib, i) in libs" :key="lib.file">
      <!-- Active column card (Col 0 & 1 always visible; Col 2 revealed at step 1) -->
      <g v-if="i < step + 2" :transform="`translate(${colX(i)} 192)`">
        <rect x="0" y="0" width="368" height="384" rx="11" fill="#FFFFFF"
              :stroke="(step === 0 && i === 1) || (step === 1 && i === 2) ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="(step === 0 && i === 1) || (step === 1 && i === 2) ? 2 : 1.5"/>

        <!-- Column Header -->
        <text x="16" y="31" class="heavy" :class="{ accent: (step === 0 && i === 1) || (step === 1 && i === 2) }" style="font-size:22px">
          {{ lib.name }}
        </text>
        <text x="76" y="31" class="hint heavy" style="font-size:16.5px">{{ lib.setup }}</text>
        <rect x="278" y="12" width="76" height="25" rx="12.5" fill="#F0FDF4" stroke="#11673E" stroke-width="1.2"/>
        <text x="316" y="29" text-anchor="middle" style="font-size:14px; fill:#11673E" class="heavy">首位命中</text>

        <!-- Equal-scale read-only native screenshot (358×152 -> 344×146, ratio preserved) -->
        <rect x="11" y="45" width="346" height="148" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="12" y="46" width="344" height="146" viewBox="427 48 358 152" overflow="hidden">
          <image :href="'/practicum/' + lib.file" width="795" height="737"/>
        </svg>

        <!-- Identity + non-comparable raw score badge (zero length bars) -->
        <text x="14" y="216" class="heavy" style="font-size:15.5px">{{ lib.chunk }} · 表一第 2 行</text>
        <rect x="218" y="198" width="136" height="24" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="286" y="215" text-anchor="middle" class="hint heavy" style="font-size:14px">{{ lib.scoreLabel }}</text>

        <!-- Verbatim corpus transcription box (fills truncated Dify preview without altering screenshot) -->
        <rect x="12" y="230" width="344" height="94" rx="8"
              :fill="lib.ok ? '#F8FAFC' : '#FEF2F2'"
              :stroke="lib.ok ? '#CBD5E1' : '#FCA5A5'" stroke-width="1.2"/>
        <text x="22" y="249" class="source heavy" style="font-size:13.5px">
          原文转录（{{ lib.sourceFile }} · 补全截断文字）
        </text>
        <template v-if="!lib.ok">
          <text x="22" y="275" style="font-size:15px">
            | 2 | <tspan style="fill:#B42318" class="heavy">同上</tspan> | 未到期且无人预约 |
          </text>
          <text x="22" y="301" style="font-size:15px">在“我的借阅”中选择“申请续借”。</text>
        </template>
        <template v-else>
          <text x="22" y="271" style="font-size:14.5px">
            第一节，表一第 2 行。服务对象：<tspan class="accent heavy">普通图书</tspan>。
          </text>
          <text x="22" y="293" style="font-size:14.5px">当前状态：未到期且无人预约。</text>
          <text x="22" y="314" style="font-size:14.5px">办理方式：在“我的借阅”中选择“申请续借”。</text>
        </template>

        <!-- Semantic completeness verdict strip -->
        <rect x="12" y="334" width="344" height="38" rx="8"
              :fill="lib.ok ? 'var(--tint)' : '#FEF2F2'"
              :stroke="lib.ok ? 'var(--blue)' : '#B42318'" stroke-width="1.3"/>
        <text x="24" y="358" class="heavy" :style="{ fontSize: '15px', fill: lib.ok ? '#0033FF' : '#B42318' }">
          {{ lib.badge }}
        </text>
        <text x="346" y="358" text-anchor="end" style="font-size:14.5px" class="hint">{{ lib.verdict }}</text>
      </g>

      <!-- Step 0 neutral slot placeholder for Column 3 (prevents horizontal shift when revealing B) -->
      <g v-else :transform="`translate(${colX(i)} 192)`">
        <rect x="0" y="0" width="368" height="384" rx="11" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="6 5"/>
        <text x="184" y="168" text-anchor="middle" class="hint heavy" style="font-size:20px">待并入对照：B 库</text>
        <text x="184" y="204" text-anchor="middle" class="source" style="font-size:16px">清洗稿 · 混合检索</text>
        <text x="184" y="236" text-anchor="middle" class="source" style="font-size:15px">先确认 A → A′ 片段语义完整性变化</text>
      </g>
    </g>

    <!-- ==================== EXPERIMENT BOUNDARY STRIP ==================== -->
    <rect x="64" y="588" width="1152" height="40" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.3"/>
    <text v-if="step === 0" x="82" y="614" style="font-size:16.5px">
      <tspan class="heavy">变量边界：</tspan>
      <tspan class="hint">A → A′ 同时变更文档清洗与分段边界，两种因素贡献不作拆分归因；两库同为向量检索（展示分均为 0.81）。</tspan>
    </text>
    <text v-else x="82" y="614" style="font-size:16.5px">
      <tspan class="heavy">比较边界：</tspan>
      <tspan class="hint">A → A′ 同改清洗与分段，不拆贡献；向量分（0.81）与混合分（0.73）属不同策略，</tspan>
      <tspan class="accent heavy">不作跨策略分数横比</tspan><tspan class="hint">，不排优劣。</tspan>
    </text>

    <!-- ==================== BOTTOM CONCLUSION & SOURCE FOOTER ==================== -->
    <text v-if="step === 0" x="64" y="662" class="heavy" style="font-size:21.5px">
      A 与 A′ 首位均命中表一第 2 行；差异在于 A′ 将“普通图书”补回片段，单段具备独立语义。
    </text>
    <text v-else x="64" y="662" class="accent heavy" style="font-size:21.5px">
      三库首位均命中同一表一第 2 行，本题未观测到名次提升；对照核心在于单段能否独立引用。
    </text>
    <text x="64" y="692" class="source" style="font-size:15.5px">
      证据来源：历史召回测试原图（17-a / p17-a-prime / 17-b.jpg，原始截图只读未改）与对应 L1 语料转录（guide-original / guide-clean.md）。
    </text>
  </svg>
</template>
