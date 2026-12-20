<script setup>
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p32-tip-line-' + useId()
const tipBlue = 'p32-tip-blue-' + useId()
const tipRed = 'p32-tip-red-' + useId()

const cases = [
  {
    id: 'V11',
    session: 'S09',
    lib: 'B 库 · 库内阈值关',
    rewrite: '普通图书还没到期且没人预约时，在哪里续借？',
    ret: '非空 3 段（#3/#4/#5）',
    branch: 'ELSE · 7 步',
    isIf: false,
    title: 'V11：程序判非空放行 → 回答 LLM 核对条件按甲作答',
    detail: 'result 非空进入 ELSE；回答模型核对普通图书、未到期、无人预约三项条件，依据表一第 2 行给出申请入口。',
  },
  {
    id: 'V12',
    session: 'S10',
    lib: '原缺项库 · 库内 0.99',
    rewrite: '普通图书还没到期且无人预约时，在哪里续借？',
    ret: '检索成功 · 空数组 []',
    branch: 'IF · 6 步',
    isIf: true,
    title: 'V12：确定性程序判空 → 直接回复 4（仅跳过回答 LLM）',
    detail: '原缺项库库内阈值 0.99 成功返回 []；IF 分支走固定回复 4 仅跳过下游回答 LLM（前置分类与改写仍已执行）。',
  },
  {
    id: 'V13',
    session: 'S11',
    lib: '新缺项库 · 库内阈值关',
    rewrite: '普通图书尚未到期且无人预约时，在哪里续借？',
    ret: '非空 2 段（#2 逾期/#1 标题）',
    branch: 'ELSE · 7 步',
    isIf: false,
    title: 'V13：非空但缺适用依据 → 回答 LLM 语义拒绝套用',
    detail: '新缺项库关阈值返回逾期(#2, 0.61297)与标题(#1, 0.38615)；程序放行至 ELSE，模型识别“未到期”矛盾而拒答。',
  },
]

const current = computed(() => cases[step.value])
</script>

<template>
  <p class="scope">实验四 · 十节点 Chatflow（V11–V13）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="V11、V12、V13 三类检索结果的 IF/ELSE 条件分支路径图、三条真实改写句与实机双证对照图">
    <title>条件判空分支与条款适用性判定</title>
    <desc v-if="step === 0">首态聚焦 V11（B 库阈值关）：result 非空走 ELSE（7 步）调用回答 LLM 按表一第 2 行作答，右侧配 p32-base.jpg 原图。</desc>
    <desc v-else-if="step === 1">第二态聚焦 V12（原缺项库库内阈值 0.99）：检索成功返回空数组 [] 触发 IF 确定性判空走直接回复 4（6 步，仅跳过下游回答 LLM），右侧配 p32-empty.jpg 与 p32-empty-run.jpg 双证原图。</desc>
    <desc v-else>第三态聚焦 V13（新缺项库阈值关）：返回逾期条款（0.61297）与标题（0.38615）非空放行至 ELSE（7 步），由回答模型语义拒套用，右侧配 p32-limit-only/title/run.jpg；明确调用失败不自动进入判空路径，并落实 T05 差异边界。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#94A3B8"/>
      </marker>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
      <marker :id="tipRed" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#B42318"/>
      </marker>
    </defs>

    <!-- ==================== FIXED TOP PREMISE BANNER ==================== -->
    <g>
      <rect x="64" y="142" width="1152" height="42" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <rect x="76" y="150" width="96" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="124" y="168" text-anchor="middle" class="accent heavy" style="font-size:14.5px">同一原问</text>
      <text x="184" y="169" class="heavy" style="font-size:18.5px">
        普通图书还没到期，也没人预约，我在哪里续借？
      </text>
      <text x="1202" y="168" text-anchor="end" class="accent heavy" style="font-size:14.5px">
        三次应用节点阈值均关 · 三次检索均成功
      </text>
    </g>

    <!-- ==================== LEFT ZONE: IF/ELSE BRANCH DIAGRAM + 3-RUN TABLE + T05 BOUNDARY ==================== -->
    <g>
      <!-- Upper Left: Exact Conditional Branch Diagram (distinguishing IF, ELSE, and Error-not-in-gate) -->
      <rect x="64" y="194" width="714" height="192" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="80" y="219" class="heavy" style="font-size:16px">
        十节点判空逻辑（程序确定性判空 vs 模型语义核对 vs 运行失败隔离）
      </text>
      <line x1="80" y1="229" x2="762" y2="229" stroke="#E2E8F0" stroke-width="1.2"/>

      <!-- Knowledge Retrieval node -->
      <rect x="80" y="256" width="114" height="58" rx="8" fill="#F8FAFC" stroke="#11673E" stroke-width="1.5"/>
      <text x="137" y="281" text-anchor="middle" class="heavy" style="font-size:15.5px">知识检索</text>
      <text x="137" y="302" text-anchor="middle" style="font-size:13px; fill:#11673E" class="heavy">✓ 三次均成功</text>

      <!-- Separate isolated error branch downward (NOT entering IF/ELSE) -->
      <path d="M137 314V348H188" stroke="#B42318" stroke-width="1.5" stroke-dasharray="4 3" fill="none" :marker-end="`url(#${tipRed})`"/>
      <rect x="192" y="334" width="564" height="42" rx="7" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.2" stroke-dasharray="5 4"/>
      <text x="206" y="352" style="font-size:13.5px; fill:#B42318" class="heavy">
        × 接口调用失败（如报错 / 401）不自动进入上方判空 IF 分支
      </text>
      <text x="206" y="370" class="source" style="font-size:13px">
        判空仅针对“检索成功返回的 result 数组”；运行失败走节点失败策略（详见 P34）。
      </text>

      <!-- Success arrow to IF/ELSE Gate -->
      <path d="M194 285H238" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

      <!-- IF/ELSE Gate -->
      <rect x="242" y="252" width="136" height="66" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
      <text x="310" y="276" text-anchor="middle" class="accent heavy" style="font-size:15.5px">条件分支</text>
      <text x="310" y="295" text-anchor="middle" class="heavy p32-mono">result is empty?</text>
      <text x="310" y="311" text-anchor="middle" class="source" style="font-size:12.5px">确定性程序判定</text>

      <!-- IF Branch (Top, active on V12 step === 1) -->
      <path d="M378 270H424V258H474"
            :class="current.isIf ? 'emphasis' : 'fine'"
            :stroke-dasharray="current.isIf ? 'none' : '5 4'"
            :marker-end="`url(#${current.isIf ? tipBlue : tipLine})`"/>
      <rect x="394" y="242" width="70" height="20" rx="10" fill="#FFFFFF" :stroke="current.isIf ? '#0033FF' : '#CBD5E1'" stroke-width="1.1"/>
      <text x="429" y="256" text-anchor="middle" :class="current.isIf ? 'accent heavy' : 'source'" style="font-size:12.5px">IF: []</text>

      <rect x="478" y="238" width="278" height="38" rx="7"
            :fill="current.isIf ? 'var(--tint)' : '#F8FAFC'"
            :stroke="current.isIf ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="current.isIf ? 1.8 : 1.2"/>
      <text x="490" y="262" :class="current.isIf ? 'accent heavy' : 'hint'" style="font-size:14.5px">
        直接回复 4（6 步 · 仅跳过回答 LLM）
      </text>

      <!-- ELSE Branch (Bottom, active on V11 step === 0 & V13 step === 2) -->
      <path d="M378 300H424V306H474"
            :class="!current.isIf ? 'emphasis' : 'fine'"
            :stroke-dasharray="!current.isIf ? 'none' : '5 4'"
            :marker-end="`url(#${!current.isIf ? tipBlue : tipLine})`"/>
      <rect x="390" y="294" width="76" height="20" rx="10" fill="#FFFFFF" :stroke="!current.isIf ? '#0033FF' : '#CBD5E1'" stroke-width="1.1"/>
      <text x="428" y="308" text-anchor="middle" :class="!current.isIf ? 'accent heavy' : 'source'" style="font-size:12.5px">ELSE:非空</text>

      <rect x="478" y="286" width="278" height="38" rx="7"
            :fill="!current.isIf ? 'var(--tint)' : '#F8FAFC'"
            :stroke="!current.isIf ? 'var(--blue)' : '#CBD5E1'"
            :stroke-width="!current.isIf ? 1.8 : 1.2"/>
      <text x="490" y="310" :class="!current.isIf ? 'accent heavy' : 'hint'" style="font-size:14.5px">
        回答 LLM 核对适用性 → 回复（7 步）
      </text>

      <!-- Lower Left: 3-Run Comparison Matrix WITH actual runs.json rewrite wording (T05) -->
      <rect x="64" y="396" width="714" height="228" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>

      <!-- Table Header -->
      <rect x="76" y="405" width="690" height="28" rx="5" fill="#F1F5F9"/>
      <text x="86" y="424" class="hint heavy" style="font-size:14px">运行</text>
      <text x="138" y="424" class="hint heavy" style="font-size:14px">库实例与库内阈值</text>
      <text x="316" y="424" class="hint heavy" style="font-size:14px">实测改写送检句（runs.json 转录）</text>
      <text x="676" y="424" text-anchor="middle" class="hint heavy" style="font-size:14px">路径</text>

      <!-- 3 Run Rows -->
      <g v-for="(c, i) in cases" :key="c.id" :transform="`translate(76 ${439 + i * 44})`">
        <rect x="0" y="0" width="690" height="39" rx="6"
              :fill="step === i ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === i ? 'var(--blue)' : '#E2E8F0'"
              :stroke-width="step === i ? 1.6 : 1.1"/>
        <text x="10" y="25" class="heavy" :class="{ accent: step === i }" style="font-size:15px">{{ c.id }}</text>
        <text x="62" y="25" :class="step === i ? 'heavy' : 'hint'" style="font-size:14px">{{ c.lib }}</text>
        <text x="240" y="25" :class="step === i ? 'accent heavy' : 'hint'" style="font-size:13.5px">{{ c.rewrite }}</text>
        <rect x="598" y="7" width="84" height="25" rx="12.5"
              :fill="step === i ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === i ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
        <text x="640" y="24" text-anchor="middle" :class="step === i ? 'accent heavy' : 'hint heavy'" style="font-size:13px">
          {{ c.branch }}
        </text>
      </g>

      <!-- T05 Explicit Scientific Boundary Box -->
      <rect x="76" y="574" width="690" height="42" rx="7" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="5 4"/>
      <text x="88" y="592" class="heavy" style="font-size:13.5px">
        对照边界（T05）：原问相同、应用节点阈值均关；但库实例、库内阈值与上表实际改写措辞均存在差异，
      </text>
      <text x="88" y="610" class="source" style="font-size:13px">
        本组仅验证程序判空与模型核对分工，不量化阈值独立效应；缺项库与对照证据宜课前准备。
      </text>
    </g>

    <!-- ==================== RIGHT ZONE: PER-CASE NATIVE SCREENSHOTS ==================== -->
    <g>
      <rect x="794" y="194" width="422" height="430" rx="11" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.6"/>

      <!-- Step 0 (V11): p32-base.jpg -->
      <g v-if="step === 0">
        <text x="812" y="220" class="accent heavy" style="font-size:17px">V11 · B 库正常非空（ELSE · 7 步）</text>
        <text x="1200" y="219" text-anchor="end" class="source" style="font-size:13.5px">p32-base.jpg</text>
        <!-- Crop 358×327 -> 382×349 -->
        <rect x="813" y="232" width="384" height="351" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="814" y="233" width="382" height="349" viewBox="0 277 358 327" overflow="hidden">
          <image href="/practicum/p32-base.jpg" width="358" height="604"/>
        </svg>
        <text x="1005" y="608" text-anchor="middle" class="hint" style="font-size:14px">
          返回 #3/#4/#5 非空 → 回答 LLM 按表一第 2 行给出入口
        </text>
      </g>

      <!-- Step 1 (V12): PAIRED p32-empty.jpg (result: []) + p32-empty-run.jpg (6-step IF path) -->
      <g v-else-if="step === 1">
        <text x="812" y="218" class="accent heavy" style="font-size:15.5px">V12 证据 ①：检索成功返回空数组 []</text>
        <text x="1200" y="217" text-anchor="end" class="source" style="font-size:13px">p32-empty.jpg</text>
        <!-- Crop 336×128 -> 300×114 -->
        <rect x="854" y="225" width="302" height="116" rx="6" fill="#181B20" stroke="var(--blue)" stroke-width="1.2"/>
        <svg x="855" y="226" width="300" height="114" viewBox="0 0 336 128" overflow="hidden">
          <image href="/practicum/p32-empty.jpg" width="336" height="346"/>
        </svg>

        <text x="812" y="362" class="accent heavy" style="font-size:15px">V12 证据 ②：6 步走直接回复 4</text>
        <text x="1200" y="361" text-anchor="end" class="source" style="font-size:13px">p32-empty-run.jpg</text>
        <!-- Crop 356×334 -> 262×246 -->
        <rect x="873" y="369" width="264" height="248" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="874" y="370" width="262" height="246" viewBox="0 85 356 334" overflow="hidden">
          <image href="/practicum/p32-empty-run.jpg" width="356" height="419"/>
        </svg>
      </g>

      <!-- Step 2 (V13): p32-limit-only + p32-limit-title + p32-limit-run (scores kept strictly OUTSIDE images) -->
      <g v-else>
        <text x="812" y="218" class="accent heavy" style="font-size:15.5px">V13 · 非空两段候选与模型拒套用</text>
        <text x="1200" y="217" text-anchor="end" class="source" style="font-size:13px">p32-limit-*.jpg</text>

        <text x="812" y="238" class="hint heavy" style="font-size:13px">候选 #2（逾期条款 · 0.61297）</text>
        <!-- #2 overdue 352×86 -> 364×89 -->
        <rect x="812" y="244" width="366" height="91" rx="5" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="813" y="245" width="364" height="89" viewBox="0 0 352 86" overflow="hidden">
          <image href="/practicum/p32-limit-only.jpg" width="352" height="86"/>
        </svg>

        <text x="812" y="353" class="hint heavy" style="font-size:13px">候选 #1（文档标题 · 0.38615）</text>
        <!-- #1 title 352×62 -> 364×64 -->
        <rect x="812" y="359" width="366" height="66" rx="5" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="813" y="360" width="364" height="64" viewBox="0 0 352 62" overflow="hidden">
          <image href="/practicum/p32-limit-title.jpg" width="352" height="62"/>
        </svg>

        <!-- Model rejection answer 356×180 -> 364×184 -->
        <rect x="812" y="432" width="366" height="186" rx="6" fill="#181B20" stroke="var(--blue)" stroke-width="1.3"/>
        <svg x="813" y="433" width="364" height="184" viewBox="0 400 356 180" overflow="hidden">
          <image href="/practicum/p32-limit-run.jpg" width="356" height="638"/>
        </svg>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text x="64" y="660" class="heavy" :class="{ accent: step === 1 || step === 2 }" style="font-size:20.5px">
      {{ current.title }}
    </text>
    <text x="64" y="692" class="source" style="font-size:15.5px">
      证据来源：本机 Dify 1.18.0 十节点预览 V11（S09）/ V12（S10）/ V13（S11）与 runs.json；原缺项库与新缺项库须课前备好。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p32-mono { font: 700 13.5px Consolas, var(--sans); }
</style>
