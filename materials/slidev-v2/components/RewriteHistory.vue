<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p31-tip-line-' + useId()
const tipBlue = 'p31-tip-blue-' + useId()

const findings = [
  'V05（新会话 S05）擅自新增“如何查询”任务且回复提前举例：流程 6 步成功，但业务验收未通过。',
  '同步收紧两处提示后，V08（新会话 S07）仅问规定并追问缺失项；因同步修改，改善不作单变量归因。',
  '同会话 S08 中，V09 确立书种、未到期与续借目标，V10 继承已知前提并仅更新预约状态。',
  '查询改写、检索排序与条款业务适用性是不同环节：V10 乙仍排第 2，回答依预约条件正确采用乙。',
]
</script>

<template>
  <p class="scope">实验四 · 八节点 Chatflow（V05–V10）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="按会话隔离对齐的 V05、V08 与 V09→V10 多轮查询改写实证对照及三环节分解图">
    <title>多轮追问的查询改写与提示词优化</title>
    <desc v-if="step === 0">首态展示首次新会话 S05（V05）：追问“那被预约了呢？”被改写为“图书被预约后预约状态如何查询？”，擅自新增任务，右侧并置 p31-new.jpg 与 p31-first-answer.jpg 同次原图。</desc>
    <desc v-else-if="step === 1">第二态说明两处提示同步收紧要点（据实验记录归纳，非完整原始 Prompt，不单归因）及修订后新会话 S07（V08）复测结果，右侧并置 p31-new2.jpg 与 p31-clarify.jpg 原图。</desc>
    <desc v-else-if="step === 2">第三态展开独立有历史会话 S08（V09 → V10）：对齐首轮原问与次轮追问的继承项和更新项，右侧配 V10 实际送检图 p31-history2.jpg，并注明首次有历史 S06/V06→V07 备查。</desc>
    <desc v-else>第四态落实 T04：将 V10 拆分为查询改写、检索排序（B 库混合加权分甲 0.77527、乙 0.69046、第二节 0.56704）与条款业务适用性三个独立环节，右侧配 V10 同次答复原图 p31-pair2.jpg。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== FIXED TOP FOLLOW-UP BANNER ==================== -->
    <g>
      <rect x="64" y="144" width="134" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="131" y="164" text-anchor="middle" class="accent heavy" style="font-size:15px">同一句追问</text>
      <text x="210" y="167" class="heavy" style="font-size:24px">“那被预约了呢？”</text>
      <text x="1216" y="165" text-anchor="end" class="source" style="font-size:15px">
        检索改读 查询改写.text · S05 / S07 / S08 属不同会话，互不拼接
      </text>
    </g>

    <!-- ==================== LEFT COLUMN: SESSION-ALIGNED COMPARISON ==================== -->
    <g>
      <!-- Card 1: Session S05 · V05 (First new session - FAILED business check) -->
      <rect x="64" y="186" width="712" :height="step === 0 ? 228 : step < 3 ? 110 : 88" rx="10"
            :fill="step === 0 ? '#FEF2F2' : '#FFFFFF'"
            :stroke="step === 0 ? '#B42318' : '#CBD5E1'"
            :stroke-width="step === 0 ? 1.8 : 1.3"/>

      <rect x="78" y="197" width="262" height="25" rx="12.5" fill="#FFFFFF" stroke="#B42318" stroke-width="1.2"/>
      <text x="209" y="214" text-anchor="middle" style="font-size:14px; fill:#B42318" class="heavy">
        独立会话 S05 · V05（首次无历史）
      </text>
      <text x="760" y="215" text-anchor="end" style="font-size:14.5px; fill:#B42318" class="heavy">
        × 新增未提出任务 · 验收未通过
      </text>

      <!-- V05 Rewrite alignment -->
      <text x="80" y="250" class="hint" style="font-size:15px">送检句：</text>
      <text x="148" y="250" class="heavy" style="font-size:18.5px">
        图书被预约后预约状态<tspan style="fill:#B42318">如何查询</tspan>？
      </text>

      <template v-if="step === 0">
        <line x1="80" y1="268" x2="760" y2="268" stroke="#FECACA" stroke-width="1.2"/>
        <text x="80" y="296" style="font-size:16.5px">
          • <tspan class="heavy">改写偏差：</tspan>原句只提及“被预约”状态，改写却擅自新增“<tspan style="fill:#B42318" class="heavy">如何查询预约状态</tspan>”任务。
        </text>
        <text x="80" y="328" style="font-size:16.5px">
          • <tspan class="heavy">答复偏差：</tspan>未先追问缺失的书种与到期状态，反而先举例作答并回应凭空多出的查询任务。
        </text>
        <text x="80" y="360" style="font-size:16.5px">
          • <tspan class="heavy">关键启示：</tspan>V05 全部 6 步绿灯成功（all_steps_ok = true），但业务判断<tspan style="fill:#B42318" class="heavy">未通过</tspan>。
        </text>
        <text x="80" y="394" class="source" style="font-size:14.5px">
          右图同次取证：p31-new.jpg（实际检索输入）与 p31-first-answer.jpg（同次答复）。
        </text>
        <!-- Balanced placeholder for upcoming session comparisons in step 0 -->
        <rect x="64" y="428" width="712" height="196" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="6 5"/>
        <text x="420" y="494" text-anchor="middle" class="hint heavy" style="font-size:19px">后续对比：提示词双处收紧与跨会话复测</text>
        <text x="420" y="532" text-anchor="middle" class="source" style="font-size:15.5px">
          ① 修订后新会话 S07（V08） · 核验是否不再虚增动作并只追问缺失项
        </text>
        <text x="420" y="564" text-anchor="middle" class="source" style="font-size:15.5px">
          ② 有历史会话 S08（V09 → V10） · 核验历史继承、检索排序与业务适用性分离
        </text>
      </template>
      <text v-else-if="step < 3" x="80" y="280" class="source" style="font-size:14.5px">
        流程 6 步成功但业务未通过：改写擅自新增“如何查询”，答复提前举例未先追问缺失条件。
      </text>

      <!-- Prompt Revision Strip (visible step >= 1, compact at step >= 2) -->
      <g v-if="step >= 1">
        <rect x="64" :y="step < 3 ? 306 : 284" width="712" :height="step === 1 ? 124 : step === 2 ? 78 : 66" rx="9"
              fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="80" :y="step < 3 ? 329 : 305" class="accent heavy" style="font-size:14.5px">
          复测前两处提示同步收紧（据实验记录归纳，非完整原始 Prompt；同步修改不单归因）
        </text>
        <text x="80" :y="step === 1 ? 358 : step === 2 ? 353 : 327" style="font-size:14.5px">
          <tspan class="heavy">① 改写端：</tspan>仅有状态无具体目标时只问指南对该状态的规定，禁增操作；
        </text>
        <text x="80" :y="step === 1 ? 386 : step === 2 ? 375 : 344" style="font-size:14.5px">
          <tspan class="heavy">② 回答端：</tspan>办理条件不全时只追问缺失项，禁提前作答或举例。
        </text>
        <text v-if="step === 1" x="80" y="415" class="source" style="font-size:14px">
          分类、模型与 B 库均未改动；两处提示同时调整，改善贡献不能单独归因于其中一处。
        </text>
      </g>

      <!-- Card 2: Session S07 · V08 (Revised new session - PASSED) -->
      <g v-if="step >= 1">
        <rect x="64" :y="step === 1 ? 442 : step === 2 ? 394 : 360" width="712"
              :height="step === 1 ? 180 : step === 2 ? 78 : 70" rx="10"
              :fill="step === 1 ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="step === 1 ? 1.8 : 1.3"/>
        <rect x="78" :y="step === 1 ? 454 : step === 2 ? 404 : 369" width="274" height="24" rx="12"
              fill="#F0FDF4" stroke="#11673E" stroke-width="1.2"/>
        <text x="215" :y="step === 1 ? 471 : step === 2 ? 421 : 386" text-anchor="middle" style="font-size:13.5px; fill:#11673E" class="heavy">
          独立会话 S07 · V08（修订后无历史）
        </text>
        <text x="760" :y="step === 1 ? 471 : step === 2 ? 421 : 386" text-anchor="end" style="font-size:14px; fill:#11673E" class="heavy">
          ✓ 未新增业务动作 · 只追问缺失项
        </text>

        <text x="80" :y="step === 1 ? 508 : step === 2 ? 454 : 416" class="hint" style="font-size:15px">送检句：</text>
        <text x="148" :y="step === 1 ? 508 : step === 2 ? 454 : 416" class="heavy"
              :class="{ accent: step === 1 }" style="font-size:17.5px">
          指南对被预约状态有何规定？
        </text>

        <template v-if="step === 1">
          <text x="80" y="544" style="font-size:16px">
            • <tspan class="heavy">改写收敛：</tspan>不再虚增“如何查询”动作，保持克制中性的规定查询。
          </text>
          <text x="80" y="574" style="font-size:16px">
            • <tspan class="heavy">答复克制：</tspan>实测答复“<tspan class="accent heavy">请确认这本书是普通图书且尚未到期吗？</tspan>”，仅追问缺失项。
          </text>
          <text x="80" y="606" class="source" style="font-size:14px">
            右图同次取证：p31-new2.jpg（检索输入）与 p31-clarify.jpg（只追问答复）。
          </text>
        </template>
      </g>

      <!-- Card 3 (Step 2): Session S08 · V09 -> V10 (With History - Inheritance & Update Alignment) -->
      <g v-if="step === 2">
        <rect x="64" y="482" width="712" height="142" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
        <rect x="78" y="492" width="278" height="24" rx="12" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
        <text x="217" y="509" text-anchor="middle" class="accent heavy" style="font-size:13.5px">
          独立会话 S08 · V09 → V10（有历史）
        </text>
        <text x="760" y="509" text-anchor="end" class="source" style="font-size:13.5px">
          首次有历史对照 S06（V06→V07）留存台账备查
        </text>

        <!-- V09 -> V10 aligned comparison -->
        <text x="80" y="542" class="hint" style="font-size:14.5px">V09 首轮原题：</text>
        <text x="184" y="542" style="font-size:15.5px">
          <tspan class="heavy">普通图书</tspan>
          <tspan class="heavy">还没到期</tspan>，
          <tspan class="hint">也没人预约</tspan>，
          <tspan class="heavy">我在哪里续借？</tspan>
        </text>

        <text x="80" y="574" class="accent heavy" style="font-size:14.5px">V10 改写送检：</text>
        <text x="184" y="574" class="heavy" style="font-size:16.5px">
          <tspan style="fill:#11673E">普通图书</tspan>
          <tspan style="fill:#11673E">尚未到期</tspan>但<tspan class="accent">已被预约</tspan>时，
          <tspan style="fill:#11673E">续借应如何办理？</tspan>
        </text>

        <text x="80" y="608" class="hint" style="font-size:14.5px">
          条件对齐：<tspan style="fill:#11673E" class="heavy">绿字 = 继承 V09 书种/到期/续借目标</tspan>　｜　<tspan class="accent heavy">蓝字 = 本轮追问覆盖更新预约状态</tspan>
        </text>
      </g>

      <!-- Card 3 (Step 3): T04 Three-Stage Separation on V10 (Rewrite != Ranking != Business Applicability) -->
      <g v-if="step === 3">
        <rect x="64" y="440" width="712" height="184" rx="10" fill="#FFFFFF" stroke="var(--blue)" stroke-width="2"/>
        <text x="80" y="466" class="accent heavy" style="font-size:16px">
          独立会话 S08 · V10（接 V09 原题后）：三个不同处理环节须明确分开（T04）
        </text>
        <line x1="80" y1="477" x2="760" y2="477" stroke="#E2E8F0" stroke-width="1.2"/>

        <!-- Stage 1: Rewrite -->
        <rect x="80" y="488" width="194" height="122" rx="8" fill="#F8FAFC" stroke="#11673E" stroke-width="1.4"/>
        <text x="92" y="510" style="font-size:14.5px; fill:#11673E" class="heavy">① 查询改写（准确）</text>
        <text x="92" y="534" style="font-size:14px">继承书种、未到期与续借，</text>
        <text x="92" y="555" style="font-size:14px">将预约条件更新为“已被</text>
        <text x="92" y="576" style="font-size:14px">预约”，形成独立送检句。</text>
        <text x="92" y="600" class="source" style="font-size:13px">输入变量：查询改写.text</text>

        <path d="M274 548H296" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

        <!-- Stage 2: Retrieval Ranking (exact V10 5-decimal scores from runs.json, column-aligned) -->
        <rect x="300" y="488" width="236" height="122" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
        <text x="312" y="510" class="accent heavy" style="font-size:14.5px">② 检索排序（乙仍第 2）</text>
        <text x="312" y="535" style="font-size:14px">#3 甲 · 无人预约</text>
        <text x="524" y="535" text-anchor="end" class="p31-num" style="font-size:14px">0.77527</text>
        <text x="312" y="559" class="accent heavy" style="font-size:14px">#4 乙 · 已被预约</text>
        <text x="524" y="559" text-anchor="end" class="accent heavy p31-num" style="font-size:14px">0.69046</text>
        <text x="312" y="582" class="hint" style="font-size:14px">#5 第二节</text>
        <text x="524" y="582" text-anchor="end" class="hint p31-num" style="font-size:14px">0.56704</text>
        <text x="312" y="602" class="source" style="font-size:12.5px">B 库混合 0.7/0.3 应用节点返回</text>

        <path d="M536 548H558" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

        <!-- Stage 3: Business Applicability -->
        <rect x="562" y="488" width="198" height="122" rx="8" fill="#F0FDF4" stroke="#11673E" stroke-width="1.5"/>
        <text x="574" y="510" style="font-size:14.5px; fill:#11673E" class="heavy">③ 条款业务适用性</text>
        <text x="574" y="535" class="heavy" style="font-size:14px">回答模型核对预约条件，</text>
        <text x="574" y="557" class="heavy" style="font-size:14px">未盲从第 1 名甲，</text>
        <text x="574" y="579" class="accent heavy" style="font-size:14px">正确采用第 2 名乙。</text>
        <text x="574" y="601" class="source" style="font-size:13px">依据：第一节表一第 3 行</text>
      </g>
    </g>

    <!-- ==================== RIGHT COLUMN: SAME-RUN NATIVE SCREENSHOTS (NEVER MIXED ACROSS SESSIONS) ==================== -->
    <g>
      <rect x="794" y="186" width="422" height="438" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>

      <!-- Step 0 Right: V05 paired screenshots (p31-new.jpg + p31-first-answer.jpg) -->
      <g v-if="step === 0">
        <text x="812" y="212" class="heavy" style="font-size:16.5px">V05 同次原图 ①：实际送检输入</text>
        <text x="1200" y="211" text-anchor="end" class="source" style="font-size:13.5px">p31-new.jpg</text>
        <!-- Crop 350×197 -> 320×180 -->
        <rect x="844" y="220" width="322" height="182" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="845" y="221" width="320" height="180" viewBox="0 170 350 197" overflow="hidden">
          <image href="/practicum/p31-new.jpg" width="350" height="367"/>
        </svg>

        <text x="812" y="424" style="font-size:16px; fill:#B42318" class="heavy">V05 同次原图 ②：提前举例答复</text>
        <text x="1200" y="423" text-anchor="end" class="source" style="font-size:13.5px">p31-first-answer.jpg</text>
        <!-- Crop 356×276 -> 236×183 -->
        <rect x="886" y="432" width="238" height="185" rx="6" fill="#181B20" stroke="#B42318" stroke-width="1.3"/>
        <svg x="887" y="433" width="236" height="183" viewBox="0 326 356 276" overflow="hidden">
          <image href="/practicum/p31-first-answer.jpg" width="356" height="671"/>
        </svg>
      </g>

      <!-- Step 1 Right: V08 paired screenshots (p31-new2.jpg + p31-clarify.jpg) -->
      <g v-else-if="step === 1">
        <text x="812" y="212" class="accent heavy" style="font-size:16.5px">V08 同次原图 ①：收紧后送检输入</text>
        <text x="1200" y="211" text-anchor="end" class="source" style="font-size:13.5px">p31-new2.jpg</text>
        <!-- Crop 351×194 -> 340×188 -->
        <rect x="834" y="220" width="342" height="190" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="835" y="221" width="340" height="188" viewBox="0 170 351 194" overflow="hidden">
          <image href="/practicum/p31-new2.jpg" width="351" height="364"/>
        </svg>

        <text x="812" y="432" style="font-size:16px; fill:#11673E" class="heavy">V08 同次原图 ②：只追问缺失条件</text>
        <text x="1200" y="431" text-anchor="end" class="source" style="font-size:13.5px">p31-clarify.jpg</text>
        <!-- Crop 356×185 -> 340×177 -->
        <rect x="834" y="440" width="342" height="179" rx="6" fill="#181B20" stroke="#11673E" stroke-width="1.3"/>
        <svg x="835" y="441" width="340" height="177" viewBox="0 258 356 185" overflow="hidden">
          <image href="/practicum/p31-clarify.jpg" width="356" height="445"/>
        </svg>
      </g>

      <!-- Step 2 Right: V10 retrieval input screenshot (p31-history2.jpg) -->
      <g v-else-if="step === 2">
        <text x="812" y="214" class="accent heavy" style="font-size:17px">V10 同次原图：有历史改写送检</text>
        <text x="1200" y="213" text-anchor="end" class="source" style="font-size:13.5px">p31-history2.jpg</text>
        <!-- Full image 345×380 -> 342×377 -->
        <rect x="833" y="226" width="344" height="379" rx="7" fill="#181B20" stroke="var(--blue)" stroke-width="1.3"/>
        <svg x="834" y="227" width="342" height="377" viewBox="0 0 345 380" overflow="hidden">
          <image href="/practicum/p31-history2.jpg" width="345" height="380"/>
        </svg>
      </g>

      <!-- Step 3 Right: V10 final answer screenshot (p31-pair2.jpg) + strict score provenance -->
      <g v-else>
        <text x="812" y="214" class="accent heavy" style="font-size:17px">V10 同次原图：正确依据乙答复</text>
        <text x="1200" y="213" text-anchor="end" class="source" style="font-size:13.5px">p31-pair2.jpg</text>
        <!-- Crop 358×268 -> 382×286 -->
        <rect x="813" y="226" width="384" height="288" rx="7" fill="#181B20" stroke="var(--blue)" stroke-width="1.4"/>
        <svg x="814" y="227" width="382" height="286" viewBox="0 340 358 268" overflow="hidden">
          <image href="/practicum/p31-pair2.jpg" width="358" height="608"/>
        </svg>

        <!-- Strict score provenance callout -->
        <rect x="812" y="526" width="386" height="86" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="826" y="550" class="heavy" style="font-size:14.5px">V10 分值来源声明（runs.json 核对）</text>
        <text x="826" y="574" class="hint" style="font-size:13.5px">
          0.77527 / 0.69046 / 0.56704 为 B 库混合加权
        </text>
        <text x="826" y="596" class="hint" style="font-size:13.5px">
          （0.7/0.3）应用节点返回分，非 P18 教学分 / P28 重排分。
        </text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text x="64" y="660" class="heavy" :class="{ accent: step === 3 }" style="font-size:20.5px">
      {{ findings[step] }}
    </text>
    <text x="64" y="692" class="source" style="font-size:15.5px">
      证据来源：本机 Dify 1.18.0 八节点递进版 V05（S05）、V08（S07）、V09→V10（S08）及 runs.json；各会话独立成组不混拼。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p31-num { font-family: var(--digits); font-variant-numeric: tabular-nums; }
</style>
