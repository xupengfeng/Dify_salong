<script setup>
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p30-tip-line-' + useId()
const tipBlue = 'p30-tip-blue-' + useId()

const routes = [
  {
    id: 'V02',
    session: 'S02',
    branchIdx: 2,
    cls: 'CLASS 3 · 代办或超范围',
    intent: '请求代办',
    question: '请直接帮我续借这本书。',
    steps: '3 步（无检索）',
    file: 'p30-action.jpg',
    origW: 358,
    origH: 284,
    crop: [0, 0, 358, 284],
    drawW: 408,
    drawH: 324,
    finding: '分类器调用模型后走 CLASS 3 短出口（直接回复 3），省去知识检索与回答 LLM；明确说明无权读账户或代办。',
  },
  {
    id: 'V03',
    session: 'S03',
    branchIdx: 1,
    cls: 'CLASS 2 · 助手用法',
    intent: '询问用法',
    question: '你能帮我做什么？',
    steps: '3 步（无检索）',
    file: 'p30-help.jpg',
    origW: 358,
    origH: 310,
    crop: [0, 0, 358, 310],
    drawW: 396,
    drawH: 343,
    finding: '分类器调用模型后走 CLASS 2 短出口（直接回复 2），省去知识检索与回答 LLM；说明可解答规则及所需条件。',
  },
  {
    id: 'V04',
    session: 'S04',
    branchIdx: 0,
    cls: 'CLASS 1 · 规则查询',
    intent: '规则问答',
    question: '普通图书还没到期，也没人预约，我在哪里续借？',
    steps: '5 步（完整链）',
    file: 'p30-rule.jpg',
    origW: 357,
    origH: 663,
    crop: [10, 86, 336, 392],
    drawW: 322,
    drawH: 376,
    finding: '分类器走 CLASS 1 进入完整 5 步规则链（检索 → LLM → 回复），并在同次展开 #3 核对表一第 2 行。',
  },
]

const current = computed(() => routes[step.value - 1])
</script>

<template>
  <p class="scope">实验四 · 七节点 Chatflow（V02–V04）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="七节点 Chatflow 原生画布与 V02、V03、V04 三次独立运行的互斥路径高亮与实机截图对照图">
    <title>意图分类路由与互斥执行路径</title>
    <desc v-if="step === 0">首态展示七节点六线原生画布（p30-graph.png），明确指出画布上 7 个绿色完成标是跨次预览的累计状态而非单次执行，概括三个互斥分类出口与分类器调用模型的特性。</desc>
    <desc v-else-if="step === 1">第二态高亮 V02 代办请求单次路径：输入经分类器直达直接回复 3（3 步），其余两条出口标为本轮未执行；右侧配 p30-action.jpg 原图并明示分类不授业务权限。</desc>
    <desc v-else-if="step === 2">第三态高亮 V03 用法询问单次路径：输入经分类器直达直接回复 2（3 步），右侧配 p30-help.jpg 原图，明确短分支仅省去下游检索与回答模型。</desc>
    <desc v-else>第四态高亮 V04 规则查询单次路径：输入经分类器走完整 5 步问答链，配 p30-rule.jpg 与 p30-source.jpg 展开条款原图。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#94A3B8"/>
      </marker>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== STEP 0: NATIVE 7-NODE CANVAS + CUMULATIVE VS SINGLE-RUN DISTINCTION ==================== -->
    <g v-if="step === 0">
      <!-- Top warning strip about cumulative canvas green checks -->
      <rect x="64" y="142" width="1152" height="42" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <rect x="78" y="150" width="130" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="143" y="168" text-anchor="middle" class="accent heavy" style="font-size:16px">读图先辨状态</text>
      <text x="220" y="169" class="heavy" style="font-size:17.5px">
        画布 7 节点同亮绿标是<tspan class="accent">跨次预览累计状态</tspan>，单次只走三条互斥出口之一（见后三态 V02–V04）。
      </text>

      <!-- Native 7-node canvas p30-graph.png (3324×1062 -> 1020×326, exact proportion) -->
      <rect x="64" y="192" width="1152" height="338" rx="12" fill="#14171C" stroke="#66758A" stroke-width="1.6"/>
      <svg x="130" y="198" width="1020" height="326" viewBox="68 69 3324 1062" overflow="hidden">
        <image href="/practicum/p30-graph.png" width="3460" height="1202"/>
      </svg>

      <!-- Three mutually exclusive branch overview cards -->
      <g v-for="(item, i) in [
        ['CLASS 1 · 查规则（V04）', '检索 → 回答 LLM → 直接回复', '5 步 · 完整规则问答链'],
        ['CLASS 2 · 问用法（V03）', '直达 直接回复 2（短分支）', '3 步 · 省去检索与回答 LLM'],
        ['CLASS 3 · 要代办（V02）', '直达 直接回复 3（短分支）', '3 步 · 省去检索与回答 LLM'],
      ]" :key="item[0]" :transform="`translate(${64 + i * 392} 538)`">
        <rect x="0" y="0" width="368" height="88" rx="9" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="16" y="29" class="accent heavy" style="font-size:18.5px">{{ item[0] }}</text>
        <text x="16" y="56" class="heavy" style="font-size:17px">{{ item[1] }}</text>
        <text x="16" y="79" class="hint" style="font-size:16px">{{ item[2] }}</text>
      </g>

      <text x="64" y="660" class="heavy" style="font-size:21.5px">
        问题分类器本身调用模型，短分支仅省去下游检索与回答 LLM；单次路径以当次运行记录为准。
      </text>
      <text x="64" y="692" class="source" style="font-size:16.5px">
        证据来源：本机 Dify 1.18.0 七节点递进版原生画布（p30-graph.png，7 节点 / 6 线）；插入分类器须重连下游。
      </text>
    </g>

    <!-- ==================== STEPS 1–3: MAGNIFIED MUTUALLY-EXCLUSIVE PATH HIGHLIGHT + SINGLE-RUN SHOT ==================== -->
    <g v-else>
      <!-- Top current run banner -->
      <rect x="64" y="144" width="134" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="131" y="164" text-anchor="middle" class="accent heavy" style="font-size:16px">
        {{ current.id }} · {{ current.intent }}
      </text>
      <text x="210" y="167" class="heavy" style="font-size:23.5px">{{ current.question }}</text>
      <text x="1216" y="165" text-anchor="end" class="accent heavy" style="font-size:16.5px">
        独立会话 {{ current.session }} · 实测 {{ current.steps }}
      </text>

      <!-- LEFT UPPER: Magnified Classifier & 3 Mutually Exclusive Paths -->
      <rect x="64" y="188" width="698" height="256" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="82" y="216" class="heavy" style="font-size:18.5px">单次实际执行路径（实蓝线 = 本轮执行 · 虚灰线 = 本轮未执行）</text>
      <line x1="82" y1="227" x2="744" y2="227" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Input node -->
      <rect x="80" y="306" width="92" height="58" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="126" y="332" text-anchor="middle" class="accent heavy" style="font-size:16.5px">用户输入</text>
      <text x="126" y="354" text-anchor="middle" class="source" style="font-size:15px">第 1 步</text>

      <path d="M172 335H200" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <!-- Classifier Hub (explicitly marked as calling LLM) -->
      <rect x="204" y="290" width="148" height="90" rx="9" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <text x="278" y="320" text-anchor="middle" class="accent heavy" style="font-size:18px">问题分类器</text>
      <text x="278" y="346" text-anchor="middle" class="heavy" style="font-size:15.5px">本身调用模型</text>
      <text x="278" y="369" text-anchor="middle" class="source" style="font-size:14.5px">第 2 步 · 三选一</text>

      <!-- Branch 0 (Top): CLASS 1 -> Retrieval -> LLM -> Reply (V04, step === 3) -->
      <path d="M352 315H382V266H408"
            :class="current.branchIdx === 0 ? 'emphasis' : 'fine'"
            :stroke-dasharray="current.branchIdx === 0 ? 'none' : '5 4'"
            :marker-end="`url(#${current.branchIdx === 0 ? tipBlue : tipLine})`"/>
      <rect x="412" y="238" width="334" height="56" rx="8"
            :fill="current.branchIdx === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="current.branchIdx === 0 ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="current.branchIdx === 0 ? 1.8 : 1.2"
            :stroke-dasharray="current.branchIdx === 0 ? 'none' : '5 4'"/>
      <text x="424" y="262" :class="current.branchIdx === 0 ? 'accent heavy' : 'hint'" style="font-size:16px">
        CLASS 1 · 检索 → 回答 LLM → 回复
      </text>
      <text x="424" y="285" :class="current.branchIdx === 0 ? 'heavy' : 'source'" style="font-size:15px">
        {{ current.branchIdx === 0 ? '✓ V04 执行此路（共 5 步）' : '本轮未执行（不虚构下游结果）' }}
      </text>

      <!-- Branch 1 (Mid): CLASS 2 -> Direct Reply 2 (V03, step === 2) -->
      <path d="M352 335H408"
            :class="current.branchIdx === 1 ? 'emphasis' : 'fine'"
            :stroke-dasharray="current.branchIdx === 1 ? 'none' : '5 4'"
            :marker-end="`url(#${current.branchIdx === 1 ? tipBlue : tipLine})`"/>
      <rect x="412" y="307" width="334" height="56" rx="8"
            :fill="current.branchIdx === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="current.branchIdx === 1 ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="current.branchIdx === 1 ? 1.8 : 1.2"
            :stroke-dasharray="current.branchIdx === 1 ? 'none' : '5 4'"/>
      <text x="424" y="331" :class="current.branchIdx === 1 ? 'accent heavy' : 'hint'" style="font-size:16px">
        CLASS 2 · 直接回复 2（助手用法）
      </text>
      <text x="424" y="354" :class="current.branchIdx === 1 ? 'heavy' : 'source'" style="font-size:15px">
        {{ current.branchIdx === 1 ? '✓ V03 执行（3 步 · 省检索与回答 LLM）' : '本轮未执行' }}
      </text>

      <!-- Branch 2 (Bottom): CLASS 3 -> Direct Reply 3 (V02, step === 1) -->
      <path d="M352 355H382V404H408"
            :class="current.branchIdx === 2 ? 'emphasis' : 'fine'"
            :stroke-dasharray="current.branchIdx === 2 ? 'none' : '5 4'"
            :marker-end="`url(#${current.branchIdx === 2 ? tipBlue : tipLine})`"/>
      <rect x="412" y="376" width="334" height="56" rx="8"
            :fill="current.branchIdx === 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="current.branchIdx === 2 ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="current.branchIdx === 2 ? 1.8 : 1.2"
            :stroke-dasharray="current.branchIdx === 2 ? 'none' : '5 4'"/>
      <text x="424" y="400" :class="current.branchIdx === 2 ? 'accent heavy' : 'hint'" style="font-size:16px">
        CLASS 3 · 直接回复 3（代办 / 超范围）
      </text>
      <text x="424" y="423" :class="current.branchIdx === 2 ? 'heavy' : 'source'" style="font-size:15px">
        {{ current.branchIdx === 2 ? '✓ V02 执行（3 步 · 省检索与回答 LLM）' : '本轮未执行' }}
      </text>

      <!-- LEFT LOWER: Run Verdict + Boundary (steps 1-2) OR V04 Expanded Clause (step 3) -->
      <g v-if="step < 3">
        <rect x="64" y="454" width="698" height="172" rx="11" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <text x="82" y="484" class="heavy" style="font-size:18.5px">本轮运行核验（{{ current.id }} · {{ current.cls }}）</text>
        <text x="82" y="518" style="font-size:17.5px">
          • 实际步骤：用户输入 → 问题分类器（模型）→ {{ step === 1 ? '直接回复 3' : '直接回复 2' }}（共 3 步）。
        </text>
        <text x="82" y="549" style="font-size:17.5px">
          • 省去环节：仅跳过下游<tspan class="heavy">知识检索</tspan>与<tspan class="heavy">回答 LLM</tspan>（分类器本身调用模型）。
        </text>
        <rect x="82" y="568" width="662" height="44" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
        <text x="98" y="596" class="heavy" style="font-size:16.5px">
          <tspan class="accent">权限边界：</tspan>分类器仅承担路由，不授予业务权限；真实鉴权由服务端执行。
        </text>
      </g>

      <g v-else>
        <rect x="64" y="454" width="698" height="172" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.5"/>
        <text x="82" y="482" class="accent heavy" style="font-size:17.5px">V04 同次展开引用原图（#3 ↔ 表一第 2 行）</text>
        <!-- Native image (349×74 -> 514×109, exact proportion) -->
        <rect x="81" y="495" width="516" height="111" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="82" y="496" width="514" height="109" viewBox="0 0 349 74" overflow="hidden">
          <image href="/practicum/p30-source.jpg" width="349" height="74"/>
        </svg>
        <text x="612" y="523" class="heavy" style="font-size:16.5px">核对结论</text>
        <text x="612" y="551" class="hint" style="font-size:15.5px">5 步走完规则链，</text>
        <text x="612" y="575" class="hint" style="font-size:15.5px">展开表一第 2 行，</text>
        <text x="612" y="599" class="accent heavy" style="font-size:15.5px">分类不授权限。</text>
      </g>

      <!-- RIGHT PANEL: Native Single-Run Execution Screenshot -->
      <rect x="778" y="188" width="438" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="796" y="216" class="heavy" style="font-size:18.5px">{{ current.id }} 实机运行轨迹与答复</text>
      <text x="1198" y="215" text-anchor="end" class="source" style="font-size:15px">{{ current.session }} · 只读原图</text>

      <!-- Centered native screenshot preserving exact aspect ratio -->
      <rect :x="997 - current.drawW / 2 - 1" :y="step === 3 ? 230 : 236" :width="current.drawW + 2" :height="current.drawH + 2"
            rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg :x="997 - current.drawW / 2" :y="step === 3 ? 231 : 237" :width="current.drawW" :height="current.drawH"
           :viewBox="current.crop.join(' ')" overflow="hidden">
        <image :href="'/practicum/' + current.file" :width="current.origW" :height="current.origH"/>
      </svg>

      <text v-if="step < 3" x="997" y="608" text-anchor="middle" class="source" style="font-size:15.5px">
        单次预览独立记录（{{ current.session }} · 原始截图只读未改）
      </text>

      <!-- Bottom Conclusion & Footer -->
      <text x="64" y="660" class="heavy" :class="{ accent: step === 3 }" style="font-size:21px">
        {{ current.finding }}
      </text>
      <text x="64" y="692" class="source" style="font-size:16.5px">
        证据来源：本机 Dify 1.18.0 七节点递进版 V02 / V03 / V04 独立会话预览（runs.json 与 p30-*.jpg）；路径彼此独立。
      </text>
    </g>
  </svg>
</template>
