<script setup>
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const arrowId = 'p18-layer-' + useId()

// Teaching scores only; never mix with P28/P31 actual lab scores.
const pool = ['乙', '甲', '丙']
const scores = { 甲: 0.94, 乙: 0.76, 丙: 0.31 }
const ranked = [...pool].sort((a, b) => scores[b] - scores[a])
const topK = 2
const threshold = computed(() => step.value === 3 ? 0.85 : null)
const below = id => threshold.value !== null && scores[id] < threshold.value
// Each node-filter check starts from the same library return, independent of prior click.
const output = computed(() => ranked.filter(id => !below(id)).slice(0, topK))
const scale = 278
const row = i => 414 + i * 74
</script>

<template>
  <p class="scope">单库高质量索引 · 教学分数（与实测不横比）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="知识库内检索、应用知识检索节点与独立召回测试入口的层次对照">
    <title>检索处理两层次与独立观察入口</title>
    <desc>区分运行时两层次（知识库内检索、应用知识检索节点）下游接回答模型，以及独立的召回测试面板观察入口。</desc>
    <defs>
      <marker :id="arrowId" markerWidth="12" markerHeight="12" refX="11" refY="6" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L12 6L0 12Z" fill="var(--line)"/>
      </marker>
    </defs>

    <text x="64" y="178" class="heavy" style="font-size: 26px">{{ question }}</text>

    <!-- K04 & §3.3: Two runtime layers -> answer LLM; separate non-serial debug panel -->
    <g transform="translate(0 198)">
      <rect x="64" y="0" width="214" height="38" rx="4" :fill="step <= 1 ? 'var(--tint)' : 'var(--paper)'"
            :stroke="step <= 1 ? 'var(--blue)' : 'var(--line)'" stroke-width="1.8"/>
      <text x="171" y="26" text-anchor="middle" style="font-size: 19px" :class="{ 'accent heavy': step <= 1 }">① 知识库内检索</text>
      <path d="M278 19H318" class="line" :marker-end="`url(#${arrowId})`"/>

      <rect x="320" y="0" width="234" height="38" rx="4" :fill="step >= 2 ? 'var(--tint)' : 'var(--paper)'"
            :stroke="step >= 2 ? 'var(--blue)' : 'var(--line)'" stroke-width="1.8"/>
      <text x="437" y="26" text-anchor="middle" style="font-size: 19px" :class="{ 'accent heavy': step >= 2 }">② 应用知识检索节点</text>
      <path d="M554 19H594" class="line" :marker-end="`url(#${arrowId})`"/>

      <rect x="596" y="0" width="186" height="38" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1.8"/>
      <text x="689" y="26" text-anchor="middle" style="font-size: 19px">下游回答模型</text>

      <!-- Detached observation panel (NOT a 3rd serial stage) -->
      <rect x="816" y="0" width="400" height="38" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="1016" y="26" text-anchor="middle" class="hint" style="font-size: 18px">独立观察入口：召回测试面板（不参与运行）</text>
    </g>

    <text x="64" y="286" class="heavy" style="font-size: 27px">① 知识库内检索</text>
    <text x="635" y="284" class="hint" text-anchor="end" style="font-size: 20px">召回、合并，可选加权融合或模型重排</text>
    <path class="line" d="M64 304H635"/>
    <text x="64" y="344" class="hint">候选集合 · 无序</text>
    <g v-for="(id, i) in pool" :key="id" :transform="`translate(64 ${row(i)})`">
      <text class="heavy" :class="{ accent: step >= 1 && id === '乙' }" style="font-size: 28px">{{ id }}</text>
      <text x="48" style="font-size: 23px">{{ rules[id].brief }}</text>
    </g>

    <g v-if="step === 0">
      <text x="693" y="286" class="heavy" style="font-size: 27px">库内两种排序方式</text>
      <path class="line" d="M693 304H1216"/>
      <text x="693" y="368" class="heavy" style="font-size: 25px">加权融合</text>
      <text x="693" y="410" style="font-size: 22px">按设定系数合成向量与关键词综合分。</text>
      <text x="693" y="446" class="accent heavy" style="font-size: 21px">混合检索权重用于相关性分数融合（非条数配额）。</text>
      <text x="693" y="514" class="heavy" style="font-size: 25px">模型重排（Rerank）</text>
      <text x="693" y="556" style="font-size: 22px">重排模型对查询与每条候选配对计算相关性分。</text>
      <text x="64" y="668" class="heavy" style="font-size: 25px">重排仅作用于已有候选集合；召回阶段遗漏的条款须在上游补回。</text>
    </g>

    <g v-else>
      <text x="635" y="344" class="hint" text-anchor="end">Rerank 教学示例分</text>
      <g v-for="(id, i) in ranked" :key="id">
        <path :d="`M226 ${row(pool.indexOf(id)) - 9} C296 ${row(pool.indexOf(id)) - 9},314 ${row(i) - 9},386 ${row(i) - 9}`"
              :class="id === '乙' ? 'emphasis' : 'line'"/>
        <text x="410" :y="row(i)" class="hint">第 {{ i + 1 }} 名</text>
        <g class="heavy" style="font-size: 28px">
          <text x="502" :y="row(i)" :class="{ accent: id === '乙' }">{{ id }}</text>
          <text x="635" :y="row(i)" :class="{ accent: id === '乙' }" text-anchor="end">{{ scores[id] }}</text>
        </g>
      </g>
      <text x="64" y="616" class="hint" style="font-size: 20px">问题与每个片段分别配对，按相关性得分排序。</text>
      <text x="693" y="286" class="heavy" style="font-size: 27px">② 应用知识检索节点</text>
      <path class="line" d="M693 304H1216"/>
    </g>

    <g v-if="step === 1">
      <text x="693" y="376" class="heavy" style="font-size: 24px">分数阈值过滤低分项，Top K 限输出条数。</text>
      <text x="693" y="434" style="font-size: 22px">本例属单库高质量索引路径：节点执行筛选与限数</text>
      <text x="693" y="470" style="font-size: 22px">（多库合并启用重排时方触发二次重排）。</text>
      <text x="693" y="534" class="hint" style="font-size: 21px">召回测试面板作为独立调试观察入口；</text>
      <text x="693" y="568" class="hint" style="font-size: 21px">下游模型实际接收内容以检索节点输出为准。</text>
      <text x="64" y="668" class="heavy" style="font-size: 25px">库内排序完成后，应用检索节点按自身 Top K 与阈值执行二次筛选。</text>
    </g>

    <g v-if="step >= 2">
      <text x="693" y="344" style="font-size: 22px">节点 Top K = {{ topK }}</text>
      <text v-if="threshold === null" x="1035" y="344" text-anchor="middle" style="font-size: 22px">节点阈值关闭</text>
      <g v-else :transform="`translate(${777 + scale * threshold} 0)`">
        <text y="344" text-anchor="middle" class="accent heavy" style="font-size: 22px">节点阈值 {{ threshold }}</text>
        <path d="M0 362V584" class="emphasis" stroke-dasharray="7 6"/>
      </g>
      <g v-for="(id, i) in ranked" :key="id" :transform="`translate(693 ${row(i)})`">
        <text class="heavy" :class="{ accent: id === '乙' }" style="font-size: 28px">{{ id }}</text>
        <rect x="84" y="-20" :width="scale * scores[id]" height="20"
              :fill="id === '乙' ? 'var(--blue)' : output.includes(id) ? 'var(--ink)' : 'var(--rule)'"/>
        <text x="523" text-anchor="end" :class="{ 'accent heavy': id === '乙' }" style="font-size: 22px">
          {{ output.includes(id) ? '保留' : below(id) ? '低于阈值' : '名次超出 K' }}
        </text>
      </g>
      <text x="693" y="616" class="heavy" style="font-size: 23px">节点输出 {{ output.length }} 条：{{ output.join('、') }}</text>
    </g>

    <g class="heavy" style="font-size: 24px">
      <text v-if="step === 2" x="64" y="668">节点 Top K = 2 且阈值关闭时保留甲、乙；若开启 0.85 节点阈值，乙是否仍可送达回答模型？</text>
      <text v-if="step === 3" x="64" y="668">目标条款可能在召回、排序、筛选或模型输入环节流失；业务适用性须依原文条件核验。</text>
    </g>
  </svg>
</template>
