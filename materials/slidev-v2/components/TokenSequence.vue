<script setup>
import FlowArrow from './FlowArrow.vue'
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const chars = ['无', '人', '预', '约']
const charX = [450, 582, 714, 846]

// Bar lengths are illustrative only, not actual DeepSeek inference probabilities or billing metrics.
const rounds = [
  [
    { word: '未', logit: 'z₁', width: 212 },
    { word: '周', logit: 'z₂', width: 156 },
    { word: '待', logit: 'z₃', width: 84 },
  ],
  [
    { word: '明确', logit: "z'₁", width: 232 },
    { word: '定', logit: "z'₂", width: 118 },
    { word: '知', logit: "z'₃", width: 64 },
  ],
]
const candidates = computed(() => rounds[step.value === 2 ? 0 : 1])

const stages = [
  { label: '已有前缀', x: 64, w: 176, cx: 152, active: s => s === 3 },
  { label: '词表 logits (z)', x: 292, w: 194, cx: 389, active: s => s === 2 },
  { label: '正温度 Softmax', x: 538, w: 204, cx: 640, active: s => s === 2 },
  { label: '候选概率分布', x: 794, w: 188, cx: 888, active: s => s === 2 || s === 4 },
  { label: '解码选择', x: 1034, w: 182, cx: 1125, active: s => s === 3 || s === 4 },
]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="Token 编码边界对照与自回归概率生成连续机制图">
    <title>Token 编码与自回归生成机制</title>
    <desc v-if="step === 0">展示“无人预约”四个汉字作为待切分原始输入，引导估计不同编码器的 Token 切分数量。</desc>
    <desc v-else-if="step === 1">同一短语“无人预约”在对齐边界下对比 cl100k_base 的 4 个单元与 o200k_base 的 2 个单元。</desc>
    <desc v-else>展示已有前缀经词表 logits、正温度 Softmax 转为候选概率分布、解码选择并接回前缀重算下一步的连续自回归机制。</desc>

    <!-- ==================== PHASE 1 (STEPS 0–1): TOKEN ENCODING COMPARISON ==================== -->
    <g v-if="step < 2">
      <text x="64" y="178" class="heavy" style="font-size:25px">
        分词器将文本切分为 Token，再按词表为每个 Token 编号。
      </text>

      <!-- Step 0: Neutral question framing (left-to-right causal flow: raw text -> tokens -> model) -->
      <g v-if="step === 0">
        <!-- Left: 4-character aligned raw phrase box -->
        <rect x="84" y="252" width="600" height="162" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.8"/>
        <text x="384" y="286" text-anchor="middle" class="hint" style="font-size:20px">待切分的四个汉字</text>
        <g v-for="(c, j) in chars" :key="c">
          <rect :x="126 + j * 134" y="304" width="114" height="84" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
          <text :x="183 + j * 134" y="365" text-anchor="middle" class="heavy" style="font-size:52px">{{ c }}</text>
        </g>

        <!-- Arrow 1: Raw text -> Unknown token count -->
        <FlowArrow :points="[[694, 336], [762, 336]]" kind="outline" :head="13" :weight="2"/>
        <text x="728" y="317" text-anchor="middle" class="source" style="font-size:17.5px">切分编码</text>

        <rect x="772" y="294" width="176" height="76" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="1.8" stroke-dasharray="6 5"/>
        <text x="860" y="341" text-anchor="middle" class="heavy hint" style="font-size:28px">? 个 Token</text>

        <!-- Arrow 2 -> Restrained reuse of G1 LLM concept asset on entry screen only -->
        <FlowArrow :points="[[958, 336], [1022, 336]]" kind="outline" :head="13" :weight="2"/>
        <text x="990" y="317" text-anchor="middle" class="source" style="font-size:17.5px">送入模型</text>
        <image href="/art/p39-llm.png" x="1036" y="274" width="144" height="118" preserveAspectRatio="xMidYMid meet"/>

        <text x="640" y="486" text-anchor="middle" class="heavy" style="font-size:29px">
          “无人预约”会切成几个 Token？
        </text>
        <text x="640" y="534" text-anchor="middle" class="hint" style="font-size:21px">
          编码器可以按词、子词或 UTF-8 字节切分。
        </text>
      </g>

      <!-- Step 1: Vertically aligned dual-encoder boundary ruler -->
      <g v-else>
        <!-- Shared top original-character ruler -->
        <text x="84" y="242" class="hint heavy" style="font-size:20px">同一原文对齐</text>
        <rect x="384" y="210" width="528" height="44" rx="8" fill="#F8FAFC" stroke="#DCE3EE" stroke-width="1.4"/>
        <g v-for="(c, j) in chars" :key="'ruler-' + c">
          <text :x="charX[j]" y="241" text-anchor="middle" class="hint heavy" style="font-size:24px">{{ c }}</text>
          <line v-if="j > 0" :x1="384 + j * 132" y1="210" :x2="384 + j * 132" y2="520"
                stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="4 4"/>
        </g>

        <!-- Row 1: cl100k_base -> 4 tokens -->
        <g transform="translate(0 282)">
          <rect x="84" y="6" width="256" height="62" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>
          <text x="212" y="46" text-anchor="middle" class="tok-codec">cl100k_base</text>

          <g v-for="(c, j) in chars" :key="'c100-' + c">
            <rect :x="392 + j * 132" y="4" width="116" height="66" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
            <text :x="charX[j]" y="52" text-anchor="middle" class="heavy accent" style="font-size:38px">{{ c }}</text>
            <text :x="charX[j]" y="92" text-anchor="middle" class="accent tok-unit">T{{ j + 1 }}</text>
          </g>

          <rect x="952" y="6" width="236" height="62" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
          <text x="1070" y="47" text-anchor="middle" class="heavy accent" style="font-size:28px">4 个 Token</text>
        </g>

        <!-- Row 2: o200k_base -> 2 tokens -->
        <g transform="translate(0 416)">
          <rect x="84" y="6" width="256" height="62" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>
          <text x="212" y="46" text-anchor="middle" class="tok-codec">o200k_base</text>

          <rect x="392" y="4" width="248" height="66" rx="8" fill="#FFFFFF" stroke="#141923" stroke-width="2.2"/>
          <text x="516" y="52" text-anchor="middle" class="heavy" style="font-size:38px">无人</text>
          <text x="516" y="92" text-anchor="middle" class="hint tok-unit">T1</text>

          <rect x="656" y="4" width="248" height="66" rx="8" fill="#FFFFFF" stroke="#141923" stroke-width="2.2"/>
          <text x="780" y="52" text-anchor="middle" class="heavy" style="font-size:38px">预约</text>
          <text x="780" y="92" text-anchor="middle" class="hint tok-unit">T2</text>

          <rect x="952" y="6" width="236" height="62" rx="8" fill="#F8FAFC" stroke="#141923" stroke-width="1.8"/>
          <text x="1070" y="47" text-anchor="middle" class="heavy" style="font-size:28px">2 个 Token</text>
        </g>

        <text x="64" y="596" class="heavy" style="font-size:25px">
          同一段文字，换一种编码器，Token 数量就可能改变。
        </text>
      </g>

    </g>

    <!-- Keep the encoding example in view while explaining the generation loop. -->
    <g v-else transform="translate(0 38)">
      <text x="64" y="132" style="font-size:24px" class="heavy">“无人预约”</text>
      <text x="254" y="132" class="tok-codec">cl100k_base</text>
      <g v-for="(c, j) in chars" :key="c">
        <rect :x="430 + 38 * j" y="107" width="34" height="34" rx="4" fill="var(--tint)"/>
        <text :x="447 + 38 * j" y="132" text-anchor="middle" class="accent heavy" style="font-size:22px">{{ c }}</text>
      </g>
      <text x="602" y="132" class="heavy" style="font-size:21px">4 个 Token</text>
      <path d="M734 108V140" class="fine"/>
      <text x="766" y="132" class="tok-codec">o200k_base</text>
      <g v-for="(c, j) in ['无人', '预约']" :key="c">
        <rect :x="924 + 76 * j" y="107" width="72" height="34" rx="4" fill="var(--tint)"/>
        <text :x="960 + 76 * j" y="132" text-anchor="middle" class="accent heavy" style="font-size:22px">{{ c }}</text>
      </g>
      <text x="1096" y="132" class="heavy" style="font-size:21px">2 个 Token</text>

      <!-- 1. Five-stage pipeline + autoregressive prefix feedback arc -->
      <g>
        <g v-for="(st, i) in stages" :key="st.label">
          <FlowArrow v-if="i > 0" :points="[[st.x - 36, 174], [st.x - 16, 174]]" kind="chevron"
                     :head="13" :color="st.active(step) && stages[i - 1].active(step) ? 'var(--blue)' : 'var(--line)'"/>
          <rect :x="st.x" y="152" :width="st.w" height="44" rx="8"
                :fill="st.active(step) ? 'var(--tint)' : '#FFFFFF'"
                :stroke="st.active(step) ? 'var(--blue)' : '#66758A'"
                :stroke-width="st.active(step) ? 2.2 : 1.6"/>
          <text :x="st.cx" y="182" text-anchor="middle" style="font-size:20.5px"
                :class="st.active(step) ? 'accent heavy' : 'heavy'">{{ st.label }}</text>
        </g>

        <!-- Autoregressive loopback: 解码选择 -> 已有前缀 (sweeping pen arc matching P07/P39) -->
        <g fill="none" :stroke="step === 3 ? 'var(--blue)' : 'var(--line)'"
           :stroke-width="step === 3 ? 3 : 2.1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M1125 200 C1126 221 1118 228 1084 229 C810 234 468 234 192 229 C159 228 151 221 152 203"
                :stroke-dasharray="step === 3 ? null : '7 6'"/>
          <path d="M143.5 213.5 Q148.5 208 152 202.5 Q155.5 208 160.5 213.5"/>
        </g>
      </g>

      <!-- 2. Live Tokenized Prefix Strip (stable across steps 2–4) -->
      <g>
        <rect x="64" y="248" width="1152" height="82" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
        <text x="84" y="274" class="hint heavy" style="font-size:18px">
          每选出一个 Token，就把它接回前缀，再计算下一步概率
        </text>
        <text x="84" y="314" class="heavy" style="font-size:31px">小周检查投影设备，截止时间</text>

        <!-- Step 2: Open prediction slot 1 (no answer leak) -->
        <g v-if="step === 2">
          <rect x="504" y="280" width="66" height="42" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="537" y="311" text-anchor="middle" class="accent heavy" style="font-size:26px">?</text>
          <text x="586" y="310" class="accent heavy" style="font-size:19.5px">第 1 步，预测第一个 Token</text>
        </g>

        <!-- Step 3: Token "未" appended into prefix, opening slot 2 -->
        <g v-else-if="step === 3">
          <rect x="504" y="280" width="52" height="42" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
          <text x="530" y="312" text-anchor="middle" class="accent heavy" style="font-size:30px">未</text>
          <rect x="566" y="280" width="76" height="42" rx="7" fill="#FFFFFF" stroke="#66758A" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="604" y="311" text-anchor="middle" class="hint heavy" style="font-size:26px">?</text>
          <text x="658" y="310" class="accent heavy" style="font-size:19.5px">选出“未”后，重新计算下一步概率</text>
        </g>

        <!-- Step 4: Token "明确" selected and appended -->
        <g v-else>
          <rect x="504" y="280" width="52" height="42" rx="7" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
          <text x="530" y="312" text-anchor="middle" class="heavy" style="font-size:30px">未</text>
          <rect x="564" y="280" width="84" height="42" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.4"/>
          <text x="606" y="312" text-anchor="middle" class="accent heavy" style="font-size:30px">明确</text>
          <text x="664" y="310" class="accent heavy" style="font-size:19.5px">第 2 步，选出“明确”</text>
        </g>
      </g>

      <!-- 3A. Left Scientific Panel: Logits -> Softmax -> Candidate Probability Distribution (R08 + R14) -->
      <g>
        <rect x="64" y="346" width="522" height="296" rx="10" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
        <text x="84" y="379" class="heavy" style="font-size:20.5px">
          {{ step === 2 ? '第 1 步选择前的候选分布' : step === 3 ? '第 2 步选择前的候选分布（重算）' : '第 2 步选择前的候选分布' }}
        </text>
        <!-- Column headers -->
        <text x="84" y="416" class="hint" style="font-size:17px">候选 Token</text>
        <text x="208" y="416" text-anchor="middle" class="hint" style="font-size:17.5px">logits</text>
        <text x="252" y="416" class="hint" style="font-size:17.5px">Softmax 概率分布</text>
        <line x1="84" y1="426" x2="566" y2="426" stroke="#E2E8F0" stroke-width="1.4"/>
        <line x1="238" y1="426" x2="238" y2="618" stroke="#CBD5E1" stroke-width="1.6"/>

        <!-- Candidate rows (VS01: neutral uniform visual emphasis before selection in steps 2 & 3, while bar lengths still differ) -->
        <g v-for="(c, i) in candidates" :key="c.word" :transform="`translate(0 ${466 + i * 50})`">
          <text x="84" y="7" style="font-size:24px"
                :class="step === 4 && i === 0 ? 'accent heavy' : 'heavy'">{{ c.word }}</text>
          <text x="208" y="6" text-anchor="middle" class="tok-math-sm"
                :class="{ accent: step === 4 && i === 0 }">{{ c.logit }}</text>
          <rect x="252" y="-12" :width="c.width" height="22" rx="4"
                :fill="step === 4 && i === 0 ? 'var(--blue)' : '#66758A'"/>
        </g>

        <!-- R08 ellipsis row reminding audience of full vocabulary -->
        <text x="84" y="612" class="hint" style="font-size:20px">…</text>
        <text x="208" y="612" text-anchor="middle" class="hint" style="font-size:19px">…</text>
        <text x="252" y="612" class="source" style="font-size:18px">其余候选也参与计算</text>

      </g>

      <!-- 3B. Right Scientific Panel: D03 Callout-Annotated Formulas & Probability vs. Factuality -->
      <g>
        <rect x="606" y="346" width="610" height="296" rx="10" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>

        <!-- Step 2: Annotated Softmax Formula -->
        <g v-if="step === 2">
          <text x="630" y="381" class="heavy" style="font-size:22.5px">词表打分经正温度 Softmax 转为分布</text>

          <rect x="630" y="398" width="562" height="162" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.4"/>
          <!-- Callout annotations (D03 p.22 style, subtle pen leader lines anchored dead-center on z_i, tau, p_i) -->
          <text x="864" y="424" text-anchor="middle" class="hint" style="font-size:17.5px">词表原始打分</text>
          <path d="M862.5 429.5Q865.5 434.8 864 440" fill="none" stroke="var(--line)" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="864" cy="440" r="3.2" fill="var(--line)"/>

          <text x="1046" y="424" text-anchor="middle" class="accent heavy" style="font-size:17.5px">正温度参数</text>
          <path d="M1044.5 429.5C1048 439 1047.5 449 1046 459" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="1046" cy="459" r="3.2" fill="var(--blue)"/>

          <g class="tok-math">
            <text x="656" y="492" style="font-size:31px">p<tspan style="font-size:20px" dy="6">i</tspan><tspan dy="-6"> =</tspan></text>
            <text x="862" y="468" text-anchor="middle" style="font-size:29px">exp(z<tspan style="font-size:19px" dy="5">i</tspan><tspan dy="-5"> / τ)</tspan></text>
            <path d="M736 481H988" stroke="#141923" stroke-width="2.2"/>
            <text x="862" y="517" text-anchor="middle" style="font-size:29px">Σ<tspan style="font-size:19px" dy="5">j</tspan><tspan dy="-5"> exp(z</tspan><tspan style="font-size:19px" dy="5">j</tspan><tspan dy="-5"> / τ)</tspan></text>
            <text x="1006" y="492" style="font-size:27px">,　τ &gt; 0</text>
          </g>

          <text x="677" y="548" text-anchor="middle" class="accent heavy" style="font-size:17.5px">候选概率</text>
          <path d="M673.5 526Q668 517 669 507" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="669" cy="507" r="3.2" fill="var(--blue)"/>

          <text x="630" y="592" style="font-size:20.5px">温度 τ 调节分布的陡峭程度。解码时，采样和截断</text>
          <text x="630" y="624" style="font-size:20.5px">等策略也会影响最后选出的 Token。</text>
        </g>

        <!-- Step 3: Annotated Autoregressive Chain Rule -->
        <g v-else-if="step === 3">
          <text x="630" y="381" class="heavy" style="font-size:22.5px">选出“未”接回前缀，联合概率按链式分解</text>

          <rect x="630" y="398" width="562" height="150" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.4"/>
          <text x="928" y="424" text-anchor="middle" class="accent heavy" style="font-size:17.5px">第 t 步待选 Token</text>
          <path d="M926.5 429.5Q930.5 440 928 451" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="928" cy="451" r="3.2" fill="var(--blue)"/>

          <g class="tok-math">
            <text x="676" y="487" style="font-size:31px">P(x<tspan style="font-size:20px" dy="6">1:T</tspan><tspan dy="-6">) =</tspan></text>
            <text x="846" y="451" text-anchor="middle" style="font-size:19px">T</text>
            <text x="846" y="492" text-anchor="middle" style="font-size:40px">∏</text>
            <text x="846" y="517" text-anchor="middle" style="font-size:19px">t=1</text>
            <text x="886" y="487" style="font-size:31px">P(x<tspan style="font-size:20px" dy="6">t</tspan><tspan dy="-6"> | x</tspan><tspan style="font-size:20px" dy="6">&lt;t</tspan><tspan dy="-6">)</tspan></text>
          </g>

          <text x="987" y="537" text-anchor="middle" class="hint" style="font-size:17.5px">已更新的前缀序列</text>
          <path d="M983 516Q977.5 509 978 502" fill="none" stroke="var(--line)" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="978" cy="502" r="3.2" fill="var(--line)"/>

          <rect x="630" y="560" width="562" height="36" rx="6" fill="var(--tint)"/>
          <text x="646" y="585" class="accent heavy" style="font-size:20.5px">下一步重算条件分布：P(xₜ | …截止时间未)</text>
          <text x="630" y="625" style="font-size:20.5px">前缀更新后，词表内所有候选的条件概率分布均重新计算。</text>
        </g>

        <!-- Step 4: Probability vs Factuality Engineering Boundary -->
        <g v-else>
          <text x="630" y="382" class="heavy" style="font-size:23.5px">生成概率再高，也要核对原文</text>
          <text x="630" y="430" class="hint">会议记录</text>
          <text x="770" y="430" style="font-size:22px">小周检查投影设备，时间还没定。</text>
          <path d="M630 453H1192" class="fine"/>
          <text x="630" y="497" class="accent heavy" style="font-size:25px">未明确</text>
          <text x="770" y="497" style="font-size:22px">原文没给出日期，这样填写符合原意。</text>
          <path d="M630 522H1192" class="fine"/>
          <text x="630" y="567" class="heavy" style="font-size:25px">周五前</text>
          <text x="770" y="567" style="font-size:22px">从“截止时间”开始也可以这样续写，</text>
          <text x="770" y="606" style="font-size:22px">但周五前要完成任务的是小林。</text>
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .tok-codec { font: 650 24px Consolas, monospace; fill: #141923; }
.lecture .lesson-figure .tok-unit { font: 650 17px Consolas, monospace; }
.lecture .lesson-figure .tok-math text { font-family: "Cambria Math", "STIX Two Math", Georgia, serif; fill: var(--ink); }
.lecture .lesson-figure .tok-math-sm { font-family: "Cambria Math", "STIX Two Math", Georgia, serif; font-size: 21px; fill: #485568; }
</style>
