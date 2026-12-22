<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()

// Teaching scores ONLY (isolated from P16 cosine, P17 hypothetical sets, and P28/P31 actual lab runs).
const pool = ['乙', '甲', '丙']
const scores = { 甲: 0.94, 乙: 0.76, 丙: 0.31 }
const ranked = [...pool].sort((a, b) => scores[b] - scores[a]) // ['甲', '乙', '丙']
const topK = 2
const threshold = computed(() => (step.value === 3 ? 0.85 : null))
const below = id => threshold.value !== null && scores[id] < threshold.value

// Both step 2 and step 3 re-filter from the SAME library-return ranked list independently.
const output = computed(() => ranked.filter(id => !below(id)).slice(0, topK))

// Unified 0.00 -> 1.00 horizontal numeric scale for bars & threshold line (x0 = 780, width = 300px)
const barOriginX = 780
const scale = 300
const ticks = [0, 0.5, 1.0]
// Share a single vertical center across the unsorted pool, ranked rows and bars.
const rowY = i => 389 + i * 58
function rankPath(id, index) {
  const y = rowY(pool.indexOf(id)), target = rowY(index)
  return `M302 ${y}C344 ${y},356 ${target},398 ${target}`
}
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="知识库内检索与应用知识检索节点两层处理架构、候选排序变化及同尺度 Top K 与阈值筛选图">
    <title>重排评分、Top K 与阈值筛选机制</title>
    <desc v-if="step === 0">上部标识两层运行时处理与独立召回测试入口（K04）；主体展示来自 P17 的无序候选并区分库内加权融合与模型重排两种选择。</desc>
    <desc v-else-if="step === 1">展示模型对查询与候选成对打分后的排序变化（甲 0.94、乙 0.76、丙 0.31），并说明单库高质量索引下应用检索节点的筛选职责。</desc>
    <desc v-else-if="step === 2">按同一 0–1 数值刻度尺执行应用检索节点 Top K=2、阈值关闭筛选，保留甲、乙，丙因名次超出 K 被筛除。</desc>
    <desc v-else>仍从同一库返回列表重新筛选，开启节点阈值 0.85 后仅保留甲，本题适用条款乙因 0.76 低于阈值被截断。</desc>

    <DialogueAvatar speaker="user" x="64" y="144"/>
    <text x="116" y="174" class="heavy" style="font-size:25px">{{ question }}</text>

    <!-- ==================== TOP K04 ARCHITECTURE BAR: 2 RUNTIME LAYERS ==================== -->
    <g transform="translate(0 190)">
      <rect x="64" y="0" width="230" height="42" rx="7"
            :fill="step <= 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step <= 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step <= 1 ? 2 : 1.5"/>
      <text x="179" y="27" text-anchor="middle" style="font-size:18.5px"
            :class="step <= 1 ? 'accent heavy' : 'heavy'">① 知识库内检索</text>
      <FlowArrow :points="[[306, 21], [324, 21]]" kind="chevron" :head="12"
                 :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>

      <rect x="336" y="0" width="248" height="42" rx="7"
            :fill="step >= 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 2 : 1.5"/>
      <text x="460" y="27" text-anchor="middle" style="font-size:18.5px"
            :class="step >= 2 ? 'accent heavy' : 'heavy'">② 应用知识检索节点</text>
      <FlowArrow :points="[[596, 21], [614, 21]]" kind="chevron" :head="12"/>

      <rect x="626" y="0" width="166" height="42" rx="7" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <text x="709" y="27" text-anchor="middle" style="font-size:18.5px" class="heavy">回答模型</text>
    </g>

    <!-- ==================== LEFT ZONE: LAYER 1 — LIBRARY RETRIEVAL & RERANK ==================== -->
    <g>
      <rect x="64" y="248" width="568" height="366" rx="12" fill="#FFFFFF"
            :stroke="step <= 1 ? 'var(--blue)' : '#CFD7E2'" :stroke-width="step <= 1 ? 1.8 : 1.5"/>

      <text x="84" y="282" class="heavy" :class="{ accent: step <= 1 }" style="font-size:22px">库内召回与排序</text>
      <line x1="84" y1="296" x2="612" y2="296" stroke="#DCE3EE" stroke-width="1.5"/>

      <!-- Column headers -->
      <text x="84" y="330" class="hint heavy" style="font-size:18px">原始候选（无序）</text>
      <text v-if="step >= 1" x="612" y="330" text-anchor="end" class="hint heavy" style="font-size:18px">
        模型重排得分
      </text>

      <!-- Unordered candidate identity cards (x=84..300) -->
      <g v-for="(id, i) in pool" :key="'pool-' + id" :transform="`translate(84 ${rowY(i) - 25})`">
        <rect x="0" y="0" width="216" height="50" rx="8" fill="#F8FAFC"
              :stroke="id === '乙' ? '#141923' : '#CBD5E1'" :stroke-width="id === '乙' ? 1.8 : 1.3"/>
        <text x="16" y="33" class="heavy" style="font-size:23px">{{ id }}</text>
        <text x="48" y="32" style="font-size:18px" :class="{ heavy: id === '乙' }">{{ rules[id].brief }}</text>
        <text v-if="id === '乙'" x="202" y="32" text-anchor="end" class="heavy" style="font-size:17px">适用</text>
      </g>

      <!-- Step 0: Reminder inside left box that scores are not computed yet -->
      <g v-if="step === 0">
        <text x="334" y="427" class="heavy" style="font-size:20px">如果没有召回乙，</text>
        <text x="334" y="469" class="heavy" style="font-size:20px">重排能把它找回来吗？</text>
      </g>

      <!-- Steps 1–3: Bump-chart rank transition lines + ranked scores -->
      <g v-else>
        <g v-for="(id, i) in ranked" :key="'rank-' + id">
          <!-- Leave a white separation at the crossover so the two ranks remain traceable. -->
          <path v-if="id === '乙'" :d="rankPath(id, i)" stroke="white" stroke-width="11" fill="none"/>
          <path :d="rankPath(id, i)" :stroke="id === '乙' ? (step === 1 ? 'var(--blue)' : 'var(--ink)') : '#8A9AB3'"
                :stroke-width="id === '乙' ? 4 : 3" fill="none"/>

          <!-- Ranked item card (x=400..614) -->
          <rect x="400" :y="rowY(i) - 25" width="214" height="50" rx="8"
                :fill="step === 1 && id === '乙' ? 'var(--tint)' : '#FFFFFF'"
                :stroke="step === 1 && id === '乙' ? 'var(--blue)' : '#CBD5E1'"
                :stroke-width="step === 1 && id === '乙' ? 2 : 1.4"/>
          <text x="416" :y="rowY(i) + 4" class="hint" style="font-size:17px">第 {{ i + 1 }} 名</text>
          <text x="488" :y="rowY(i) + 5" class="heavy" :class="{ accent: step === 1 && id === '乙' }" style="font-size:23px">{{ id }}</text>
          <text x="600" :y="rowY(i) + 5" text-anchor="end" class="rank-num"
                :class="{ accent: step === 1 && id === '乙' }">{{ scores[id].toFixed(2) }}</text>
        </g>

        <text x="84" y="592" class="heavy" style="font-size:19px">甲的相关性分数最高，乙才符合预约条件。</text>
      </g>
    </g>

    <!-- ==================== RIGHT ZONE: SORTING OPTIONS (STEP 0) / NODE FILTERING (STEPS 1–3) ==================== -->
    <g>
      <rect x="654" y="248" width="562" height="366" rx="12" fill="#FFFFFF"
            :stroke="step >= 2 ? 'var(--blue)' : '#CFD7E2'" :stroke-width="step >= 2 ? 1.8 : 1.5"/>

      <!-- STEP 0: Two Library-Level Sorting Choices -->
      <g v-if="step === 0">
        <text x="676" y="282" class="heavy" style="font-size:21.5px">库内两种排序方式（二选一配置）</text>
        <line x1="676" y1="296" x2="1194" y2="296" stroke="#DCE3EE" stroke-width="1.5"/>

        <!-- Option A: Weighted Fusion -->
        <rect x="676" y="316" width="518" height="128" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="696" y="349" class="heavy" style="font-size:21px">方式 A · 加权融合（Weighted Score）</text>
        <text x="696" y="384" style="font-size:18.5px">按权重系数将向量项与关键词项合成为综合分。</text>
        <text x="696" y="421" class="accent heavy" style="font-size:18px">权重决定各项得分的贡献，不分配候选条数。</text>

        <!-- Option B: Rerank Model (R18 CrossEncoder pairing concept) -->
        <rect x="676" y="462" width="518" height="132" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="696" y="495" class="heavy" style="font-size:21px">方式 B · 模型重排（Rerank · 成对打分）</text>
        <text x="696" y="530" style="font-size:18.5px">将“查询 + 单条候选”成对送入重排模型计算相关性分。</text>
        <text x="696" y="566" class="hint" style="font-size:17.5px">本例后续步骤以模型重排示意（单库高质量索引教学路径）。</text>
      </g>

      <!-- STEP 1: Layer 2 App Node Explanation -->
      <g v-else-if="step === 1">
        <text x="676" y="282" class="heavy" style="font-size:21.5px">② 应用知识检索节点</text>
        <text x="1194" y="281" text-anchor="end" class="hint" style="font-size:17px">按路径执行筛选与限数</text>
        <line x1="676" y1="296" x2="1194" y2="296" stroke="#DCE3EE" stroke-width="1.5"/>

        <rect x="676" y="320" width="518" height="120" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="696" y="356" class="heavy" style="font-size:20.5px">单库高质量索引教学路径</text>
        <text x="696" y="392" style="font-size:18.5px">• 接收库内返回列表，按节点 Top K 与分数阈值筛选。</text>
        <text x="696" y="424" class="hint" style="font-size:17.5px">• 多库合并并启用重排时，才依配置触发二次重排。</text>

        <rect x="676" y="454" width="518" height="142" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="696" y="490" class="heavy" style="font-size:20px">如何确认条款送到了回答模型？</text>
        <text x="696" y="532" style="font-size:18px">先看节点输出，核对变量绑定和提示模板。</text>
        <text x="696" y="568" style="font-size:18px">再查看本轮模型输入消息中是否包含条款。</text>
      </g>

      <!-- STEPS 2–3: UNIFIED-SCALE BAR CHART FOR TOP K & SCORE THRESHOLD FILTERING -->
      <g v-else>
        <text x="676" y="282" class="accent heavy" style="font-size:22px">应用节点筛选</text>
        <text x="1194" y="281" text-anchor="end" class="hint" style="font-size:18px">同一份库内排序结果</text>
        <line x1="676" y1="296" x2="1194" y2="296" stroke="#DCE3EE" stroke-width="1.5"/>
        <text x="676" y="332" class="heavy" style="font-size:19px">Top K = {{ topK }}</text>
        <text x="1194" y="332" text-anchor="end" style="font-size:19px" class="accent heavy">
          {{ threshold === null ? '关闭分数阈值' : `分数阈值 ${threshold.toFixed(2)}` }}
        </text>

        <!-- Shared 0.00 -> 1.00 numeric scale baseline & vertical grid ticks -->
        <line :x1="barOriginX" y1="358" :x2="barOriginX" y2="540" stroke="#66758A" stroke-width="1.8"/>
        <line :x1="barOriginX" y1="540" :x2="barOriginX + scale" y2="540" stroke="#66758A" stroke-width="1.6"/>
        <g v-for="t in ticks" :key="t">
          <line :x1="barOriginX + t * scale" y1="358" :x2="barOriginX + t * scale" y2="540"
                stroke="#E2E8F0" stroke-width="1.2" :stroke-dasharray="t === 0 ? 'none' : '4 4'"/>
          <text :x="barOriginX + t * scale" y="560" text-anchor="middle" class="rank-tick">{{ t.toFixed(1) }}</text>
        </g>

        <!-- Candidate horizontal bars (strictly proportional to score; dark ink = retained, light gray = filtered out; NEVER blue for high score) -->
        <g v-for="(id, i) in ranked" :key="'bar-' + id" :transform="`translate(0 ${rowY(i)})`">
          <!-- Candidate label + applicable badge -->
          <text x="676" y="5" class="heavy" style="font-size:23px">{{ id }}</text>
          <text x="712" y="4" class="source" style="font-size:16px">{{ id === '乙' ? '适用' : '' }}</text>

          <!-- Score bar -->
          <rect :x="barOriginX" y="-14" :width="scale * scores[id]" height="28" rx="3"
                :fill="output.includes(id) ? '#141923' : '#CBD5E1'"
                :stroke="step === 3 && id === '乙' ? 'var(--blue)' : 'none'"
                :stroke-width="step === 3 && id === '乙' ? 2 : 0"
                :stroke-dasharray="step === 3 && id === '乙' ? '5 3' : 'none'"/>
          <!-- Direct score value left-aligned inside bar so decimals stay aligned and clear of the 0.85 threshold line -->
          <text :x="barOriginX + 10" y="6" text-anchor="start"
                :style="{ fontSize: '17px', fill: output.includes(id) ? '#FFFFFF' : '#485568' }" class="heavy">
            {{ scores[id].toFixed(2) }}
          </text>

          <!-- Filter verdict (explicitly distinguishes 低于阈值 vs 超出 Top K) -->
          <text x="1194" y="4" text-anchor="end" style="font-size:18px"
                :class="step === 3 && id === '乙' ? 'accent heavy' : output.includes(id) ? 'heavy' : 'hint'">
            {{ output.includes(id) ? '保留' : below(id) ? '低于阈值' : '超出 Top K' }}
          </text>
        </g>

        <!-- Step 2: Horizontal Top K = 2 cutoff guide between row 2 (乙) and row 3 (丙) -->
        <line v-if="step === 2" x1="676" :y1="(rowY(1) + rowY(2)) / 2"
              x2="1194" :y2="(rowY(1) + rowY(2)) / 2" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 5"/>

        <!-- Step 3: Exact vertical threshold line at 0.85 on the shared 0–1 scale -->
        <g v-if="threshold !== null">
          <line :x1="barOriginX + scale * threshold" y1="356" :x2="barOriginX + scale * threshold" y2="542"
                stroke="var(--blue)" stroke-width="2.6" stroke-dasharray="6 5"/>
          <text :x="barOriginX + scale * threshold" y="560" text-anchor="middle" class="accent heavy" style="font-size:16px">
            0.85
          </text>
        </g>

        <text x="676" y="592" class="heavy" style="font-size:19px">阈值关闭　保留甲、乙</text>
        <text v-if="step === 3" x="1194" y="592" text-anchor="end" class="accent heavy" style="font-size:19px">
          阈值 {{ threshold.toFixed(2) }}　仅保留甲
        </text>
      </g>
    </g>

    <g class="heavy" style="font-size:23px">
      <text v-if="step === 0" x="64" y="664">重排只对现有候选打分，无法补回漏掉的条款。</text>
      <text v-else-if="step === 1" x="64" y="664">应用的知识检索节点还会对库内返回的候选做筛选。</text>
      <text v-else-if="step === 2" x="64" y="664">如果把分数阈值设为 0.85，乙还会保留吗？</text>
      <text v-else x="64" y="664">乙的得分为 0.76，低于阈值 0.85。<tspan class="accent">符合条件的条款在筛选时被排除了。</tspan></text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .rank-num { font: 700 22px var(--digits); font-variant-numeric: tabular-nums; }
.lecture .lesson-figure .rank-tick { font: 600 15.5px var(--digits); font-variant-numeric: tabular-nums; fill: #586578; }
</style>
