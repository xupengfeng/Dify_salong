<script setup>
import { computed, useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const arrowId = 'p08-flow-' + useId()
const blueArrowId = 'p08-blue-' + useId()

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
  <p v-if="step < 2" class="scope">公开编码器对照</p>
  <p v-else class="scope">自回归生成机制 · 教学示意</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="Token 编码边界对照与自回归概率生成连续机制图">
    <title>Token 编码与自回归生成机制</title>
    <desc v-if="step === 0">展示“无人预约”四个汉字作为待切分原始输入，引导估计不同编码器的 Token 切分数量。</desc>
    <desc v-else-if="step === 1">同一短语“无人预约”在对齐边界下对比 cl100k_base 的 4 个单元与 o200k_base 的 2 个单元。</desc>
    <desc v-else>展示已有前缀经词表 logits、正温度 Softmax 转为候选概率分布、解码选择并接回前缀重算下一步的连续自回归机制。</desc>
    <defs>
      <marker :id="arrowId" markerWidth="11" markerHeight="10" refX="10" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="blueArrowId" markerWidth="11" markerHeight="10" refX="10" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== PHASE 1 (STEPS 0–1): TOKEN ENCODING COMPARISON ==================== -->
    <g v-if="step < 2">
      <text x="64" y="178" class="heavy" style="font-size:25px">
        分词器将文本切分为 Token 单元，各单元映射至词表中的唯一编号。
      </text>

      <!-- Step 0: Neutral question framing (left-to-right causal flow: raw text -> tokens -> model) -->
      <g v-if="step === 0">
        <!-- Left: 4-character aligned raw phrase box -->
        <rect x="84" y="252" width="600" height="162" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.8"/>
        <text x="384" y="286" text-anchor="middle" class="hint" style="font-size:20px">待切分短语（4 个汉字 · 同一原始输入）</text>
        <g v-for="(c, j) in chars" :key="c">
          <rect :x="126 + j * 134" y="304" width="114" height="84" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
          <text :x="183 + j * 134" y="365" text-anchor="middle" class="heavy" style="font-size:52px">{{ c }}</text>
        </g>

        <!-- Arrow 1: Raw text -> Unknown token count -->
        <path d="M692 332H764" class="line" stroke-dasharray="6 4" :marker-end="`url(#${arrowId})`"/>
        <text x="728" y="317" text-anchor="middle" class="source" style="font-size:17.5px">切分编码</text>

        <rect x="772" y="294" width="176" height="76" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="1.8" stroke-dasharray="6 5"/>
        <text x="860" y="341" text-anchor="middle" class="heavy hint" style="font-size:28px">? 个 Token</text>

        <!-- Arrow 2 -> Restrained reuse of G1 LLM concept asset on entry screen only -->
        <path d="M956 332H1024" class="line" stroke-dasharray="6 4" :marker-end="`url(#${arrowId})`"/>
        <text x="990" y="317" text-anchor="middle" class="source" style="font-size:17.5px">送入模型</text>
        <image href="/art/p39-llm.png" x="1036" y="274" width="144" height="118" preserveAspectRatio="xMidYMid meet"/>

        <text x="640" y="486" text-anchor="middle" class="heavy" style="font-size:29px">
          同一短语“无人预约”，会对应几个 Token 单元？
        </text>
        <text x="640" y="534" text-anchor="middle" class="hint" style="font-size:21px">
          不同词表与编码器的切分粒度不同（可按词、子词或 UTF-8 字节单元切分）。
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
          <text x="1070" y="92" text-anchor="middle" class="accent" style="font-size:17.5px">本例切分为四个单元</text>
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
          <text x="1070" y="92" text-anchor="middle" class="hint" style="font-size:17.5px">本例合并为两个单元</text>
        </g>

        <text x="64" y="596" class="heavy" style="font-size:25px">
          字符数相同，不同编码器的切分粒度与 Token 数量仍存在差异。
        </text>
      </g>

      <text x="64" y="680" class="source" style="font-size:18.5px">
        tiktoken 0.12.0 公开编码对照 · {{ step === 1 ? 'T1–T4 / T1–T2 为本例位置编号（非真实词表 ID）；' : '' }}仅统计短语本身，不代表课堂模型实际分词与计费。
      </text>
    </g>

    <!-- ==================== PHASE 2 (STEPS 2–4): CONTINUOUS AUTOREGRESSIVE MECHANISM ==================== -->
    <g v-else>
      <!-- 1. Five-stage pipeline + autoregressive prefix feedback arc -->
      <g>
        <g v-for="(st, i) in stages" :key="st.label">
          <path v-if="i > 0"
                :d="`M${stages[i - 1].x + stages[i - 1].w} 174H${st.x - 2}`"
                :stroke="st.active(step) && stages[i - 1].active(step) ? 'var(--blue)' : '#66758A'"
                :stroke-width="st.active(step) && stages[i - 1].active(step) ? 2.8 : 2.1"
                fill="none" :marker-end="`url(#${st.active(step) && stages[i - 1].active(step) ? blueArrowId : arrowId})`"/>
          <rect :x="st.x" y="152" :width="st.w" height="44" rx="8"
                :fill="st.active(step) ? 'var(--tint)' : '#FFFFFF'"
                :stroke="st.active(step) ? 'var(--blue)' : '#66758A'"
                :stroke-width="st.active(step) ? 2.2 : 1.6"/>
          <text :x="st.cx" y="182" text-anchor="middle" style="font-size:20.5px"
                :class="st.active(step) ? 'accent heavy' : 'heavy'">{{ st.label }}</text>
        </g>

        <!-- Autoregressive loopback: 解码选择 -> 已有前缀 -->
        <path d="M1125 196V214Q1125 224 1115 224H162Q152 224 152 214V199"
              :stroke="step === 3 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 3 ? 2.8 : 1.8"
              :stroke-dasharray="step === 3 ? 'none' : '6 4'"
              fill="none" :marker-end="`url(#${step === 3 ? blueArrowId : arrowId})`"/>
        <rect x="498" y="211" width="284" height="25" rx="12.5"
              :fill="step === 3 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === 3 ? 'var(--blue)' : '#CFD7E2'" stroke-width="1.2"/>
        <text x="640" y="229" text-anchor="middle" style="font-size:16.5px"
              :class="step === 3 ? 'accent heavy' : 'hint'">接回前缀，重算下一步条件分布</text>
      </g>

      <!-- 2. Live Tokenized Prefix Strip (stable across steps 2–4) -->
      <g>
        <rect x="64" y="248" width="1152" height="82" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
        <text x="84" y="274" class="hint heavy" style="font-size:18px">
          已有前缀序列 x<tspan style="font-size:14px" dy="3">&lt;t</tspan><tspan dy="-3">（逐步接回更新）</tspan>
        </text>
        <text x="84" y="314" class="heavy" style="font-size:31px">小周检查投影设备，截止时间</text>

        <!-- Step 2: Open prediction slot 1 (no answer leak) -->
        <g v-if="step === 2">
          <rect x="504" y="280" width="66" height="42" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="537" y="311" text-anchor="middle" class="accent heavy" style="font-size:26px">?</text>
          <text x="586" y="310" class="accent heavy" style="font-size:19.5px">← 第 1 步预测位（先计算分布，再解码选择）</text>
        </g>

        <!-- Step 3: Token "未" appended into prefix, opening slot 2 -->
        <g v-else-if="step === 3">
          <rect x="504" y="280" width="52" height="42" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
          <text x="530" y="312" text-anchor="middle" class="accent heavy" style="font-size:30px">未</text>
          <rect x="566" y="280" width="76" height="42" rx="7" fill="#FFFFFF" stroke="#66758A" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="604" y="311" text-anchor="middle" class="hint heavy" style="font-size:26px">?</text>
          <text x="658" y="310" class="accent heavy" style="font-size:19.5px">← 选出“未”接回前缀，重算第 2 步分布</text>
        </g>

        <!-- Step 4: Token "明确" selected and appended -->
        <g v-else>
          <rect x="504" y="280" width="52" height="42" rx="7" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
          <text x="530" y="312" text-anchor="middle" class="heavy" style="font-size:30px">未</text>
          <rect x="564" y="280" width="84" height="42" rx="7" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.4"/>
          <text x="606" y="312" text-anchor="middle" class="accent heavy" style="font-size:30px">明确</text>
          <text x="664" y="310" class="accent heavy" style="font-size:19.5px">← 继而选出“明确”并接回序列</text>
        </g>
      </g>

      <!-- 3A. Left Scientific Panel: Logits -> Softmax -> Candidate Probability Distribution (R08 + R14) -->
      <g>
        <rect x="64" y="346" width="522" height="296" rx="10" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>
        <text x="84" y="379" class="heavy" style="font-size:20.5px">
          {{ step === 2 ? '第 1 步选择前的候选分布' : step === 3 ? '第 2 步选择前的候选分布（重算）' : '第 2 步选择前的候选分布' }}
        </text>
        <rect x="444" y="357" width="126" height="27" rx="13.5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="507" y="376" text-anchor="middle" class="hint" style="font-size:16.5px">仅示部分候选</text>

        <!-- Column headers -->
        <text x="84" y="416" class="hint" style="font-size:17px">候选 Token</text>
        <text x="208" y="416" text-anchor="middle" class="hint" style="font-size:17.5px">logits</text>
        <text x="252" y="416" class="hint" style="font-size:17.5px">Softmax 分布（条长示意）</text>
        <line x1="84" y1="426" x2="566" y2="426" stroke="#E2E8F0" stroke-width="1.4"/>
        <line x1="238" y1="426" x2="238" y2="594" stroke="#CBD5E1" stroke-width="1.6"/>

        <!-- Candidate rows (VS01: neutral uniform visual emphasis before selection in steps 2 & 3, while bar lengths still differ) -->
        <g v-for="(c, i) in candidates" :key="c.word" :transform="`translate(0 ${460 + i * 48})`">
          <text x="84" y="7" style="font-size:24px"
                :class="step === 4 && i === 0 ? 'accent heavy' : 'heavy'">{{ c.word }}</text>
          <text x="208" y="6" text-anchor="middle" class="tok-math-sm"
                :class="{ accent: step === 4 && i === 0 }">{{ c.logit }}</text>
          <rect x="252" y="-12" :width="c.width" height="22" rx="4"
                :fill="step === 4 && i === 0 ? 'var(--blue)' : '#66758A'"/>
          <text v-if="step === 4 && i === 0" :x="252 + c.width + 12" y="6" class="accent heavy" style="font-size:18.5px">← 选出</text>
        </g>

        <!-- R08 ellipsis row reminding audience of full vocabulary -->
        <text x="84" y="592" class="hint" style="font-size:20px">…</text>
        <text x="208" y="592" text-anchor="middle" class="hint" style="font-size:19px">…</text>
        <text x="252" y="592" class="source" style="font-size:18px">词表其余候选（完整词表归一化）</text>

        <text x="84" y="627" class="source" style="font-size:18px">条长为教学示意，非 DeepSeek 实测概率。</text>
      </g>

      <!-- 3B. Right Scientific Panel: D03 Callout-Annotated Formulas & Probability vs. Factuality -->
      <g>
        <rect x="606" y="346" width="610" height="296" rx="10" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>

        <!-- Step 2: Annotated Softmax Formula -->
        <g v-if="step === 2">
          <text x="630" y="381" class="heavy" style="font-size:22.5px">词表打分经正温度 Softmax 转为分布</text>

          <rect x="630" y="398" width="562" height="162" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.4"/>
          <!-- Callout annotations (D03 p.22 style, pointed dead-center on z_i, tau, p_i) -->
          <text x="872" y="424" text-anchor="middle" class="hint" style="font-size:17.5px">词表原始打分</text>
          <path d="M872 429V445" stroke="#66758A" stroke-width="1.6" fill="none" :marker-end="`url(#${arrowId})`"/>

          <text x="1092" y="424" text-anchor="middle" class="accent heavy" style="font-size:17.5px">正温度参数</text>
          <path d="M1078 430L1052 465" stroke="#0033FF" stroke-width="1.6" fill="none" :marker-end="`url(#${blueArrowId})`"/>

          <g class="tok-math">
            <text x="656" y="492" style="font-size:31px">p<tspan style="font-size:20px" dy="6">i</tspan><tspan dy="-6"> =</tspan></text>
            <text x="862" y="468" text-anchor="middle" style="font-size:29px">exp(z<tspan style="font-size:19px" dy="5">i</tspan><tspan dy="-5"> / τ)</tspan></text>
            <path d="M736 481H988" stroke="#141923" stroke-width="2.2"/>
            <text x="862" y="517" text-anchor="middle" style="font-size:29px">Σ<tspan style="font-size:19px" dy="5">j</tspan><tspan dy="-5"> exp(z</tspan><tspan style="font-size:19px" dy="5">j</tspan><tspan dy="-5"> / τ)</tspan></text>
            <text x="1006" y="492" style="font-size:27px">,　τ &gt; 0</text>
          </g>

          <text x="688" y="548" text-anchor="middle" class="accent heavy" style="font-size:17.5px">候选概率</text>
          <path d="M674 528V505" stroke="#0033FF" stroke-width="1.6" fill="none" :marker-end="`url(#${blueArrowId})`"/>

          <text x="630" y="592" style="font-size:20.5px">z 为给定前缀的原始打分；温度 τ 调节分布陡峭程度，</text>
          <text x="630" y="624" style="font-size:20.5px">与采样、截断等解码策略共同决定实际选出的 Token。</text>
        </g>

        <!-- Step 3: Annotated Autoregressive Chain Rule -->
        <g v-else-if="step === 3">
          <text x="630" y="381" class="heavy" style="font-size:22.5px">选出“未”接回前缀，联合概率按链式分解</text>

          <rect x="630" y="398" width="562" height="150" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.4"/>
          <text x="928" y="424" text-anchor="middle" class="accent heavy" style="font-size:17.5px">第 t 步待选 Token</text>
          <path d="M928 430V455" stroke="#0033FF" stroke-width="1.6" fill="none" :marker-end="`url(#${blueArrowId})`"/>

          <g class="tok-math">
            <text x="676" y="487" style="font-size:31px">P(x<tspan style="font-size:20px" dy="6">1:T</tspan><tspan dy="-6">) =</tspan></text>
            <text x="846" y="451" text-anchor="middle" style="font-size:19px">T</text>
            <text x="846" y="492" text-anchor="middle" style="font-size:40px">∏</text>
            <text x="846" y="517" text-anchor="middle" style="font-size:19px">t=1</text>
            <text x="886" y="487" style="font-size:31px">P(x<tspan style="font-size:20px" dy="6">t</tspan><tspan dy="-6"> | x</tspan><tspan style="font-size:20px" dy="6">&lt;t</tspan><tspan dy="-6">)</tspan></text>
          </g>

          <text x="1038" y="537" text-anchor="middle" class="hint" style="font-size:17.5px">已更新的前缀序列</text>
          <path d="M1018 518L984 498" stroke="#66758A" stroke-width="1.6" fill="none" :marker-end="`url(#${arrowId})`"/>

          <rect x="630" y="560" width="562" height="36" rx="6" fill="var(--tint)"/>
          <text x="646" y="585" class="accent heavy" style="font-size:20.5px">下一步重算条件分布：P(xₜ | …截止时间未)</text>
          <text x="630" y="625" style="font-size:20.5px">前缀更新后，词表内所有候选的条件概率分布均重新计算。</text>
        </g>

        <!-- Step 4: Probability vs Factuality Engineering Boundary -->
        <g v-else>
          <text x="630" y="382" class="heavy" style="font-size:23.5px">继而选出“明确”——核对概率与事实边界</text>

          <rect x="630" y="402" width="562" height="68" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
          <text x="650" y="431" class="accent heavy" style="font-size:21px">续写“未明确”</text>
          <text x="650" y="458" style="font-size:19.5px">与会议原文“时间还没定”保持一致。</text>

          <rect x="630" y="484" width="562" height="68" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5 4"/>
          <text x="650" y="512" class="heavy" style="font-size:20px">若从原始前缀“截止时间”另一路续写“周五前”</text>
          <text x="650" y="540" class="hint" style="font-size:18.5px">非追加“未”后同一步候选；连贯但归属小林，须核原文。</text>

          <rect x="630" y="570" width="5" height="54" rx="2.5" fill="var(--blue)"/>
          <text x="650" y="594" class="accent heavy" style="font-size:22.5px">语言生成概率与事实正确率分属不同维度。</text>
          <text x="650" y="622" class="hint" style="font-size:19px">高概率不保证事实正确，须由任务指令与原文证据约束。</text>
        </g>
      </g>

      <text x="64" y="680" class="source" style="font-size:19px">
        示例续写按 o200k_base 切分；示意分布独立于课堂 DeepSeek 实测概率与计费。
      </text>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .tok-codec { font: 650 24px Consolas, monospace; fill: #141923; }
.lecture .lesson-figure .tok-unit { font: 650 17px Consolas, monospace; }
.lecture .lesson-figure .tok-math text { font-family: "Cambria Math", "STIX Two Math", Georgia, serif; fill: var(--ink); }
.lecture .lesson-figure .tok-math-sm { font-family: "Cambria Math", "STIX Two Math", Georgia, serif; font-size: 21px; fill: #485568; }
</style>
