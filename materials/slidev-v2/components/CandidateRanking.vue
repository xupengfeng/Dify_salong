<script setup>
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'
import { question, rules } from '../data/loanRules'

const { $clicks: step } = useSlideContext()
const arrowId = 'p18-layer-' + useId()
const blueArrowId = 'p18-blue-' + useId()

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
const rowY = i => 414 + i * 68
const barRowY = i => 394 + i * 58
</script>

<template>
  <p class="scope">单库高质量索引 · 教学设定分</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="知识库内检索与应用知识检索节点两层处理架构、候选排序变化及同尺度 Top K 与阈值筛选图">
    <title>重排评分、Top K 与阈值筛选机制</title>
    <desc v-if="step === 0">上部标识两层运行时处理与独立召回测试入口（K04）；主体展示来自 P17 的无序候选并区分库内加权融合与模型重排两种选择。</desc>
    <desc v-else-if="step === 1">展示模型对查询与候选成对打分后的排序变化（甲 0.94、乙 0.76、丙 0.31），并说明单库高质量索引下应用检索节点的筛选职责。</desc>
    <desc v-else-if="step === 2">按同一 0–1 数值刻度尺执行应用检索节点 Top K=2、阈值关闭筛选，保留甲、乙，丙因名次超出 K 被筛除。</desc>
    <desc v-else>仍从同一库返回列表重新筛选，开启节点阈值 0.85 后仅保留甲，本题适用条款乙因 0.76 低于阈值被截断。</desc>
    <defs>
      <marker :id="arrowId" markerWidth="11" markerHeight="10" refX="10" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="blueArrowId" markerWidth="11" markerHeight="10" refX="10" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== SHARED PROBLEM BANNER ==================== -->
    <g>
      <rect x="64" y="152" width="90" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="109" y="170" text-anchor="middle" class="accent heavy" style="font-size:15.5px">本课问题</text>
      <text x="166" y="173" class="heavy" style="font-size:24px">{{ question }}</text>
    </g>

    <!-- ==================== TOP K04 ARCHITECTURE BAR: 2 RUNTIME LAYERS + DETACHED OBSERVATION PANEL ==================== -->
    <g transform="translate(0 190)">
      <rect x="64" y="0" width="230" height="42" rx="7"
            :fill="step <= 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step <= 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step <= 1 ? 2 : 1.5"/>
      <text x="179" y="27" text-anchor="middle" style="font-size:18.5px"
            :class="step <= 1 ? 'accent heavy' : 'heavy'">① 知识库内检索</text>
      <path d="M294 21H332" :class="step === 1 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 1 ? blueArrowId : arrowId})`"/>

      <rect x="336" y="0" width="248" height="42" rx="7"
            :fill="step >= 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 2 : 1.5"/>
      <text x="460" y="27" text-anchor="middle" style="font-size:18.5px"
            :class="step >= 2 ? 'accent heavy' : 'heavy'">② 应用知识检索节点</text>
      <path d="M584 21H622" class="line" :marker-end="`url(#${arrowId})`"/>

      <rect x="626" y="0" width="166" height="42" rx="7" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <text x="709" y="27" text-anchor="middle" style="font-size:18.5px" class="heavy">回答模型</text>

      <!-- Detached non-serial observation panel (K04) -->
      <rect x="822" y="0" width="394" height="42" rx="7" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 4"/>
      <text x="1019" y="27" text-anchor="middle" class="hint" style="font-size:17.5px">
        独立观察入口：召回测试面板（不参与运行）
      </text>
    </g>

    <!-- ==================== LEFT ZONE: LAYER 1 — LIBRARY RETRIEVAL & RERANK ==================== -->
    <g>
      <rect x="64" y="248" width="568" height="366" rx="12" fill="#FFFFFF"
            :stroke="step <= 1 ? 'var(--blue)' : '#CFD7E2'" :stroke-width="step <= 1 ? 1.8 : 1.5"/>

      <text x="84" y="282" class="heavy" :class="{ accent: step <= 1 }" style="font-size:21.5px">① 知识库内检索</text>
      <text x="612" y="281" text-anchor="end" class="hint" style="font-size:17px">召回、合并与库内配置排序</text>
      <line x1="84" y1="296" x2="612" y2="296" stroke="#DCE3EE" stroke-width="1.5"/>

      <!-- Column headers -->
      <text x="84" y="328" class="hint heavy" style="font-size:17.5px">承接 P17 候选（无序）</text>
      <text v-if="step >= 1" x="612" y="328" text-anchor="end" class="hint heavy" style="font-size:17.5px">
        成对打分排序（教学示例分）
      </text>

      <!-- Unordered candidate identity cards (x=84..282) -->
      <g v-for="(id, i) in pool" :key="'pool-' + id" :transform="`translate(84 ${rowY(i) - 28})`">
        <rect x="0" y="0" width="204" height="50" rx="8" fill="#F8FAFC"
              :stroke="id === '乙' ? '#141923' : '#CBD5E1'" :stroke-width="id === '乙' ? 1.8 : 1.3"/>
        <text x="18" y="33" class="heavy" style="font-size:23px">{{ id }}</text>
        <text x="52" y="32" style="font-size:18px" :class="{ heavy: id === '乙' }">{{ rules[id].brief }}</text>
        <!-- Explicit text badge marking business-applicable clause 乙 WITHOUT relying on blue color -->
        <rect v-if="id === '乙'" x="132" y="13" width="62" height="24" rx="12" fill="#141923"/>
        <text v-if="id === '乙'" x="163" y="30" text-anchor="middle" style="font-size:13.5px; fill:#FFFFFF" class="heavy">本题适用</text>
      </g>

      <!-- Step 0: Reminder inside left box that scores are not computed yet -->
      <g v-if="step === 0">
        <rect x="312" y="386" width="286" height="178" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="455" y="432" text-anchor="middle" class="heavy" style="font-size:19.5px">尚未排序</text>
        <text x="455" y="468" text-anchor="middle" class="hint" style="font-size:17.5px">重排仅给已有候选重新排序</text>
        <text x="455" y="500" text-anchor="middle" class="hint" style="font-size:17.5px">若某条款未在召回阶段进入候选，</text>
        <text x="455" y="532" text-anchor="middle" class="heavy" style="font-size:18px">重排无法将其补回。</text>
      </g>

      <!-- Steps 1–3: Bump-chart rank transition lines + ranked scores -->
      <g v-else>
        <g v-for="(id, i) in ranked" :key="'rank-' + id">
          <!-- Smooth bump curve from pool slot to ranked slot -->
          <path :d="`M288 ${rowY(pool.indexOf(id)) - 3} C334 ${rowY(pool.indexOf(id)) - 3}, 346 ${rowY(i) - 3}, 394 ${rowY(i) - 3}`"
                :stroke="step === 1 && id === '乙' ? 'var(--blue)' : '#66758A'"
                :stroke-width="step === 1 && id === '乙' ? 3 : 2" fill="none"/>

          <!-- Ranked item card (x=398..612) -->
          <rect x="398" :y="rowY(i) - 28" width="214" height="50" rx="8"
                :fill="step === 1 && id === '乙' ? 'var(--tint)' : '#FFFFFF'"
                :stroke="step === 1 && id === '乙' ? 'var(--blue)' : '#CBD5E1'"
                :stroke-width="step === 1 && id === '乙' ? 2 : 1.4"/>
          <text x="414" :y="rowY(i) + 4" class="hint" style="font-size:17px">第 {{ i + 1 }} 名</text>
          <text x="486" :y="rowY(i) + 5" class="heavy" :class="{ accent: step === 1 && id === '乙' }" style="font-size:23px">{{ id }}</text>
          <text x="598" :y="rowY(i) + 5" text-anchor="end" class="rank-num"
                :class="{ accent: step === 1 && id === '乙' }">{{ scores[id].toFixed(2) }}</text>
        </g>

        <text x="84" y="596" class="source" style="font-size:16.5px">
          相关性高分（甲 0.94）≠ 业务适用（乙 · 已被预约）；两项分属不同任务。
        </text>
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
        <rect x="696" y="400" width="482" height="30" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
        <text x="710" y="421" class="accent heavy" style="font-size:16.5px">权重用于相关性分数融合，不是按比例分配候选条数配额。</text>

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
        <text x="696" y="486" class="heavy" style="font-size:19.5px">排查与观察边界（K04 · 逐项核验链）</text>
        <text x="696" y="518" class="hint" style="font-size:17.5px">• 召回测试面板仅用于独立调试，不进入运行链路。</text>
        <text x="696" y="549" style="font-size:17px" class="heavy">• 核验链：节点输出 → 变量绑定 → 模板引用 → 模型实际输入</text>
        <text x="712" y="578" class="hint" style="font-size:16.5px">以节点输出核查候选，须继续核对绑定、引用与实际消息。</text>
      </g>

      <!-- STEPS 2–3: UNIFIED-SCALE BAR CHART FOR TOP K & SCORE THRESHOLD FILTERING -->
      <g v-else>
        <text x="676" y="282" class="accent heavy" style="font-size:21.5px">② 应用知识检索节点 · 筛选</text>
        <text x="1194" y="281" text-anchor="end" class="source" style="font-size:16.5px">
          {{ step === 2 ? '基于同一库返回列表' : '仍基于同一库返回列表重筛' }}
        </text>
        <line x1="676" y1="296" x2="1194" y2="296" stroke="#DCE3EE" stroke-width="1.5"/>

        <!-- Active parameter pills (VS04: blue marks ONLY the parameter currently changing/evaluated) -->
        <rect x="676" y="310" width="154" height="32" rx="16"
              :fill="step === 2 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.5"/>
        <text x="753" y="332" text-anchor="middle" style="font-size:17.5px"
              :class="step === 2 ? 'accent heavy' : 'heavy'">节点 Top K = {{ topK }}</text>

        <rect x="846" y="310" width="212" height="32" rx="16"
              :fill="step === 3 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 3 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.5"/>
        <text x="952" y="332" text-anchor="middle" style="font-size:17.5px"
              :class="step === 3 ? 'accent heavy' : 'hint heavy'">
          {{ threshold === null ? '节点分数阈值：关闭' : `节点分数阈值：${threshold.toFixed(2)}` }}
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
        <g v-for="(id, i) in ranked" :key="'bar-' + id" :transform="`translate(0 ${barRowY(i)})`">
          <!-- Candidate label + applicable badge -->
          <text x="676" y="5" class="heavy" style="font-size:23px">{{ id }}</text>
          <text x="712" y="4" class="source" style="font-size:16px">{{ id === '乙' ? '适用' : '' }}</text>

          <!-- Score bar -->
          <rect :x="barOriginX" y="-17" :width="scale * scores[id]" height="24" rx="4"
                :fill="output.includes(id) ? '#141923' : '#CBD5E1'"
                :stroke="step === 3 && id === '乙' ? 'var(--blue)' : 'none'"
                :stroke-width="step === 3 && id === '乙' ? 2 : 0"
                :stroke-dasharray="step === 3 && id === '乙' ? '5 3' : 'none'"/>
          <!-- Direct score value left-aligned inside bar so decimals stay aligned and clear of the 0.85 threshold line -->
          <text :x="barOriginX + 10" y="1" text-anchor="start"
                :style="{ fontSize: '15.5px', fill: output.includes(id) ? '#FFFFFF' : '#485568' }" class="heavy">
            {{ scores[id].toFixed(2) }}
          </text>

          <!-- Filter verdict (explicitly distinguishes 低于阈值 vs 超出 Top K) -->
          <text x="1194" y="4" text-anchor="end" style="font-size:18px"
                :class="step === 3 && id === '乙' ? 'accent heavy' : output.includes(id) ? 'heavy' : 'hint'">
            {{ output.includes(id) ? '保留' : below(id) ? '低于阈值' : '超出 Top K' }}
          </text>
        </g>

        <!-- Step 2: Horizontal Top K = 2 cutoff guide between row 2 (乙) and row 3 (丙) -->
        <g v-if="step === 2">
          <line x1="676" y1="477" x2="1194" y2="477" stroke="var(--blue)" stroke-width="2" stroke-dasharray="6 5"/>
          <rect x="944" y="464" width="132" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
          <text x="1010" y="482" text-anchor="middle" class="accent heavy" style="font-size:15px">Top K = 2 截断</text>
        </g>

        <!-- Step 3: Exact vertical threshold line at 0.85 on the shared 0–1 scale -->
        <g v-if="threshold !== null">
          <line :x1="barOriginX + scale * threshold" y1="356" :x2="barOriginX + scale * threshold" y2="542"
                stroke="var(--blue)" stroke-width="2.6" stroke-dasharray="6 5"/>
          <text :x="barOriginX + scale * threshold" y="560" text-anchor="middle" class="accent heavy" style="font-size:15.5px">
            0.85
          </text>
        </g>

        <!-- Node output summary bar (G3-R04 explicit boundary between node output and actual LLM input) -->
        <rect x="676" y="574" width="518" height="30" rx="6" :fill="step === 3 ? 'var(--tint)' : '#F8FAFC'"/>
        <text v-if="step === 2" x="690" y="595" class="heavy" style="font-size:17.5px">
          节点输出 {{ output.length }} 条：{{ output.join('、') }}（待经变量绑定与模板传入模型）
        </text>
        <text v-else x="690" y="595" class="accent heavy" style="font-size:16.5px">
          节点仅输出甲；如按配置传入回答模型，候选依据只剩甲
        </text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & ISOLATION QUALIFIER ==================== -->
    <g class="heavy" style="font-size:22px">
      <text v-if="step === 0" x="64" y="658">
        重排仅作用于已有候选集合；召回阶段遗漏的条款无法靠重排补回。
      </text>
      <text v-else-if="step === 1" x="64" y="658">
        相关性排序与业务条件核对分属不同任务；库内排序后由应用检索节点继续筛选。
      </text>
      <text v-else-if="step === 2" x="64" y="658">
        Top K = 2、阈值关闭时保留甲、乙；若对同一库返回开启 0.85 节点阈值，乙是否仍可送达？
      </text>
      <text v-else x="64" y="658" class="accent">
        乙（0.76）因低于 0.85 阈值被筛除；目标证据可能在召回、排序、筛选或输入任一环节流失。
      </text>
    </g>
    <text x="64" y="692" class="source" style="font-size:17px">
      教学设定分数（非事实正确概率或实测模型分），与 P16 余弦值、P17 假设集合及 P28/P31 实测数据严格隔离。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .rank-num { font: 700 22px var(--digits); font-variant-numeric: tabular-nums; }
.lecture .lesson-figure .rank-tick { font: 600 15.5px var(--digits); font-variant-numeric: tabular-nums; fill: #586578; }
</style>
