<script setup>
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()

// Local scores for explaining ranking only. Never read from the P16 vectors or the lab runs.
const pool = ['乙', '甲', '丙']
const scores = { 甲: 0.94, 乙: 0.76, 丙: 0.31 }
const ranked = [...pool].sort((a, b) => scores[b] - scores[a])
const topK = 2
const threshold = computed(() => step.value === 3 ? 0.85 : null)
const below = id => threshold.value !== null && scores[id] < threshold.value
// Each setting starts from the whole library return, independent of the previous click.
const output = computed(() => ranked.filter(id => !below(id)).slice(0, topK))
const scale = 282
const row = i => 383 + i * 83
</script>

<template>
  <p class="scope">单库检索示例 · 高质量索引</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="跟踪已预约条款乙的排序和筛选">
    <title>跟踪乙从候选到应用检索节点的路径</title>
    <desc>左侧按问题和片段配对打分，右侧对照相同条数限制下分数阈值对结果的影响。</desc>
    <text x="64" y="184" class="heavy" style="font-size: 27px">{{ question }}</text>

    <text x="64" y="251" class="heavy" style="font-size: 29px">库内检索</text>
    <text x="635" y="249" class="hint" text-anchor="end">混合检索可选加权融合或模型重排</text>
    <path class="line" d="M64 274H635"/>
    <text x="64" y="316" class="hint">候选集合 · 无序</text>
    <g v-for="(id, i) in pool" :key="id" :transform="`translate(64 ${row(i)})`">
      <text class="heavy" :class="{ accent: step >= 1 && id === '乙' }" style="font-size: 29px">{{ id }}</text>
      <text x="50" style="font-size: 24px">{{ rules[id].brief }}</text>
    </g>
    <g v-if="step === 0">
      <text x="693" y="251" class="heavy" style="font-size: 29px">两种排序方法</text>
      <path class="line" d="M693 274H1216"/>
      <text x="693" y="352" class="heavy" style="font-size: 26px">加权融合</text>
      <text x="693" y="401" style="font-size: 24px">按权重合并向量和关键词的相关性信号。</text>
      <text x="693" y="480" class="heavy" style="font-size: 26px">模型重排</text>
      <text x="693" y="529" style="font-size: 24px">重排模型对问题和每个候选重新打分。</text>
      <text x="64" y="670" class="heavy" style="font-size: 26px">重排只对已有候选评分，无法补回检索遗漏的条款。</text>
    </g>
    <g v-else>
      <text x="635" y="316" class="hint" text-anchor="end">Rerank 示例得分</text>
      <g v-for="(id, i) in ranked" :key="id">
        <path :d="`M231 ${row(pool.indexOf(id)) - 10} C300 ${row(pool.indexOf(id)) - 10},318 ${row(i) - 10},388 ${row(i) - 10}`"
              :class="id === '乙' ? 'emphasis' : 'line'"/>
        <text x="412" :y="row(i)" class="hint">第 {{ i + 1 }} 名</text>
        <g class="heavy" style="font-size: 29px">
          <text x="504" :y="row(i)" :class="{ accent: id === '乙' }">{{ id }}</text>
          <text x="635" :y="row(i)" :class="{ accent: id === '乙' }" text-anchor="end">{{ scores[id] }}</text>
        </g>
      </g>
      <text x="64" y="608" class="hint">问题与每个片段分别配对，按相关性得分排序。</text>
      <text x="693" y="251" class="heavy" style="font-size: 29px">应用检索节点</text>
      <path class="line" d="M693 274H1216"/>
    </g>

    <g v-if="step === 1">
      <text x="693" y="370" class="heavy" style="font-size: 26px">分数阈值决定哪些候选达标。</text>
      <text x="693" y="438" class="heavy" style="font-size: 26px">Top K 限制最多返回几条。</text>
      <text x="693" y="518" style="font-size: 23px">召回测试用于观察检索结果。</text>
      <text x="693" y="559" style="font-size: 23px">应用实际传了什么，要查节点的输出。</text>
    </g>
    <g v-if="step >= 2">
      <text x="693" y="316" style="font-size: 23px">Top K = {{ topK }}</text>
      <text v-if="threshold === null" x="1035" y="316" text-anchor="middle" style="font-size: 23px">阈值关闭</text>
      <g v-else :transform="`translate(${777 + scale * threshold} 0)`">
        <text y="316" text-anchor="middle" class="accent heavy" style="font-size: 23px">阈值 {{ threshold }}</text>
        <path d="M0 335V566" class="emphasis" stroke-dasharray="7 6"/>
      </g>
      <g v-for="(id, i) in ranked" :key="id" :transform="`translate(693 ${row(i)})`">
        <text class="heavy" :class="{ accent: id === '乙' }" style="font-size: 29px">{{ id }}</text>
        <rect x="84" y="-21" :width="scale * scores[id]" height="21"
              :fill="id === '乙' ? 'var(--blue)' : output.includes(id) ? 'var(--ink)' : 'var(--rule)'"/>
        <text x="523" text-anchor="end" :class="{ 'accent heavy': id === '乙' }" style="font-size: 23px">
          {{ output.includes(id) ? '保留' : below(id) ? '低于阈值' : '名次超出 K' }}
        </text>
      </g>
      <text x="693" y="608" class="heavy" style="font-size: 24px">节点输出 {{ output.length }} 条　{{ output.join('、') }}</text>
    </g>
    <g class="heavy" style="font-size: 26px">
      <text v-if="step === 2" x="64" y="670">Top K 为 2，关闭阈值时保留甲和乙。开启 0.85 的阈值后，乙还能留下吗？</text>
      <text v-if="step === 3" x="64" y="670">乙在检索节点被过滤了。甲只适用于无人预约的书，不能据此作答。</text>
    </g>
  </svg>
</template>
