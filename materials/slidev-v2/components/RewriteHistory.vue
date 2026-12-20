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
      <text x="131" y="164" text-anchor="middle" class="accent heavy" style="font-size:16px">同一句追问</text>
      <text x="210" y="167" class="heavy" style="font-size:24px">“那被预约了呢？”</text>
      <text x="1216" y="165" text-anchor="end" class="source" style="font-size:16px">
        检索读 查询改写.text · S05 / S07 / S08 独立不拼接
      </text>
    </g>

    <!-- ==================== LEFT COLUMN: SESSION-ALIGNED COMPARISON ==================== -->
    <g>
      <!-- Card 1: Session S05 · V05 (First new session - FAILED business check) -->
      <rect x="64" y="184" width="698" :height="step === 0 ? 230 : step < 3 ? 104 : 80" rx="10"
            :fill="step === 0 ? '#FEF2F2' : '#FFFFFF'"
            :stroke="step === 0 ? '#B42318' : '#CBD5E1'"
            :stroke-width="step === 0 ? 1.8 : 1.3"/>

      <rect x="78" y="194" width="278" height="26" rx="13" fill="#FFFFFF" stroke="#B42318" stroke-width="1.2"/>
      <text x="217" y="212" text-anchor="middle" style="font-size:15px; fill:#B42318" class="heavy">
        独立会话 S05 · V05（首次无历史）
      </text>
      <text x="748" y="213" text-anchor="end" style="font-size:15.5px; fill:#B42318" class="heavy">
        × 新增未提出任务 · 验收未通过
      </text>

      <!-- V05 Rewrite alignment -->
      <text x="80" y="248" class="hint" style="font-size:16px">送检句：</text>
      <text x="150" y="248" class="heavy" style="font-size:20px">
        图书被预约后预约状态<tspan style="fill:#B42318">如何查询</tspan>？
      </text>

      <template v-if="step === 0">
        <line x1="80" y1="266" x2="746" y2="266" stroke="#FECACA" stroke-width="1.2"/>
        <text x="80" y="298" style="font-size:17.5px">
          • <tspan class="heavy">改写偏差：</tspan>原句只提“被预约”，改写擅自新增“<tspan style="fill:#B42318" class="heavy">如何查询</tspan>”任务。
        </text>
        <text x="80" y="334" style="font-size:17.5px">
          • <tspan class="heavy">答复偏差：</tspan>未先追问书种与到期状态，反而先举例并回应虚增任务。
        </text>
        <text x="80" y="370" style="font-size:17.5px">
          • <tspan class="heavy">关键启示：</tspan>V05 全部 6 步绿灯成功，但业务判断<tspan style="fill:#B42318" class="heavy">未通过</tspan>。
        </text>
        <text x="80" y="402" class="source" style="font-size:15.5px">
          右侧同次取证：实际检索输入与提前举例答复（只读原图）。
        </text>
        <!-- Balanced placeholder for upcoming session comparisons in step 0 -->
        <rect x="64" y="426" width="698" height="200" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="6 5"/>
        <text x="413" y="492" text-anchor="middle" class="hint heavy" style="font-size:20px">后续对比：提示词双处收紧与跨会话复测</text>
        <text x="413" y="532" text-anchor="middle" class="source" style="font-size:16.5px">
          ① 修订后新会话 S07（V08） · 核验不再虚增动作、只追问缺失项
        </text>
        <text x="413" y="566" text-anchor="middle" class="source" style="font-size:16.5px">
          ② 有历史会话 S08（V09 → V10） · 核验历史继承、排序与适用性分离
        </text>
      </template>
      <text v-else-if="step < 3" x="80" y="276" class="source" style="font-size:15px">
        6 步成功但业务未通过：改写擅自新增“如何查询”，答复提前举例未先追问。
      </text>

      <!-- Prompt Revision Strip (visible step >= 1, compact at step >= 2) -->
      <g v-if="step >= 1">
        <rect x="64" :y="step < 3 ? 298 : 270" width="698" :height="step === 1 ? 128 : step === 2 ? 78 : 72" rx="9"
              fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="80" :y="step < 3 ? 321 : 291" class="accent heavy" style="font-size:15.5px">
          两处提示同步收紧（据记录归纳，非完整 Prompt；同步修改不单归因）
        </text>
        <text x="80" :y="step === 1 ? 352 : step === 2 ? 346 : 314" style="font-size:15.5px">
          <tspan class="heavy">① 改写端：</tspan>仅有状态无具体目标时只问指南规定，禁增动作；
        </text>
        <text x="80" :y="step === 1 ? 381 : step === 2 ? 368 : 335" style="font-size:15.5px">
          <tspan class="heavy">② 回答端：</tspan>办理条件不全时只追问缺失项，禁提前作答或举例。
        </text>
        <text v-if="step === 1" x="80" y="412" class="source" style="font-size:15px">
          分类、模型与 B 库未改动；两处提示同时调整，不将改善单归因于其中一处。
        </text>
      </g>

      <!-- Card 2: Session S07 · V08 (Revised new session - PASSED) -->
      <g v-if="step >= 1">
        <rect x="64" :y="step === 1 ? 436 : step === 2 ? 386 : 348" width="698"
              :height="step === 1 ? 190 : step === 2 ? 78 : 68" rx="10"
              :fill="step === 1 ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="step === 1 ? 1.8 : 1.3"/>
        <rect x="78" :y="step === 1 ? 447 : step === 2 ? 395 : 356" width="286" height="26" rx="13"
              fill="#F0FDF4" stroke="#11673E" stroke-width="1.2"/>
        <text x="221" :y="step === 1 ? 465 : step === 2 ? 413 : 374" text-anchor="middle" style="font-size:15px; fill:#11673E" class="heavy">
          独立会话 S07 · V08（修订后无历史）
        </text>
        <text x="748" :y="step === 1 ? 466 : step === 2 ? 413 : 374" text-anchor="end" style="font-size:15px; fill:#11673E" class="heavy">
          ✓ 未新增动作 · 只追问缺失项
        </text>

        <text x="80" :y="step === 1 ? 504 : step === 2 ? 450 : 405" class="hint" style="font-size:16px">送检句：</text>
        <text x="150" :y="step === 1 ? 504 : step === 2 ? 450 : 405" class="heavy"
              :class="{ accent: step === 1 }" style="font-size:19px">
          指南对被预约状态有何规定？
        </text>

        <template v-if="step === 1">
          <text x="80" y="542" style="font-size:17px">
            • <tspan class="heavy">改写收敛：</tspan>不再虚增“如何查询”动作，保持中性的规定查询。
          </text>
          <text x="80" y="575" style="font-size:17px">
            • <tspan class="heavy">答复克制：</tspan>实测答复“<tspan class="accent heavy">请确认这本书是普通图书且尚未到期吗？</tspan>”
          </text>
          <text x="80" y="608" class="source" style="font-size:15px">
            右侧同次取证：修订后实际检索输入与只追问答复（只读原图）。
          </text>
        </template>
      </g>

      <!-- Card 3 (Step 2): Session S08 · V09 -> V10 (With History - Inheritance & Update Alignment) -->
      <g v-if="step === 2">
        <rect x="64" y="474" width="698" height="152" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
        <rect x="78" y="484" width="292" height="26" rx="13" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.2"/>
        <text x="224" y="502" text-anchor="middle" class="accent heavy" style="font-size:15px">
          独立会话 S08 · V09 → V10（有历史）
        </text>
        <text x="748" y="502" text-anchor="end" class="source" style="font-size:15px">
          首次有历史 S06（V06→V07）备查
        </text>

        <!-- V09 -> V10 aligned comparison -->
        <text x="80" y="540" class="hint" style="font-size:16px">V09 首轮原题：</text>
        <text x="192" y="540" style="font-size:17px">
          <tspan class="heavy">普通图书</tspan>
          <tspan class="heavy">还没到期</tspan>，
          <tspan class="hint">也没人预约</tspan>，
          <tspan class="heavy">我在哪里续借？</tspan>
        </text>

        <text x="80" y="574" class="accent heavy" style="font-size:16px">V10 改写送检：</text>
        <text x="192" y="574" class="heavy" style="font-size:18px">
          <tspan style="fill:#11673E">普通图书</tspan>
          <tspan style="fill:#11673E">尚未到期</tspan>但<tspan class="accent">已被预约</tspan>时，
          <tspan style="fill:#11673E">续借应如何办理？</tspan>
        </text>

        <text x="80" y="610" class="hint" style="font-size:15.5px">
          <tspan style="fill:#11673E" class="heavy">绿字 = 继承 V09 书种/到期/续借</tspan>　｜　<tspan class="accent heavy">蓝字 = 本轮追问更新预约状态</tspan>
        </text>
      </g>

      <!-- Card 3 (Step 3): T04 Three-Stage Separation on V10 (Rewrite != Ranking != Business Applicability) -->
      <g v-if="step === 3">
        <rect x="64" y="424" width="698" height="202" rx="10" fill="#FFFFFF" stroke="var(--blue)" stroke-width="2"/>
        <text x="80" y="452" class="accent heavy" style="font-size:17px">
          独立会话 S08 · V10（接 V09 后）：三个独立处理环节须分开（T04）
        </text>
        <line x1="80" y1="463" x2="746" y2="463" stroke="#E2E8F0" stroke-width="1.2"/>

        <!-- Stage 1: Rewrite -->
        <rect x="78" y="474" width="186" height="140" rx="8" fill="#F8FAFC" stroke="#11673E" stroke-width="1.4"/>
        <text x="90" y="498" style="font-size:16px; fill:#11673E" class="heavy">① 查询改写（准）</text>
        <text x="90" y="526" style="font-size:15px">继承书种/未到期，</text>
        <text x="90" y="551" style="font-size:15px">预约状态更新为</text>
        <text x="90" y="576" class="heavy" style="font-size:15px">“已被预约”。</text>
        <text x="90" y="603" class="source" style="font-size:14.5px">变量：查询改写.text</text>

        <path d="M264 544H284" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

        <!-- Stage 2: Retrieval Ranking (exact V10 5-decimal scores from runs.json, column-aligned) -->
        <rect x="288" y="474" width="252" height="140" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5"/>
        <text x="300" y="498" class="accent heavy" style="font-size:16px">② 检索排序（乙仍第 2）</text>
        <text x="300" y="527" style="font-size:15.5px">#3 甲 · 无人预约</text>
        <text x="528" y="527" text-anchor="end" class="p31-num" style="font-size:15.5px">0.77527</text>
        <text x="300" y="554" class="accent heavy" style="font-size:15.5px">#4 乙 · 已被预约</text>
        <text x="528" y="554" text-anchor="end" class="accent heavy p31-num" style="font-size:15.5px">0.69046</text>
        <text x="300" y="580" class="hint" style="font-size:15.5px">#5 第二节</text>
        <text x="528" y="580" text-anchor="end" class="hint p31-num" style="font-size:15.5px">0.56704</text>
        <text x="300" y="604" class="source" style="font-size:14.5px">B 库混合 0.7/0.3 节点返回</text>

        <path d="M540 544H560" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

        <!-- Stage 3: Business Applicability -->
        <rect x="564" y="474" width="184" height="140" rx="8" fill="#F0FDF4" stroke="#11673E" stroke-width="1.5"/>
        <text x="576" y="498" style="font-size:16px; fill:#11673E" class="heavy">③ 条款适用判定</text>
        <text x="576" y="526" class="heavy" style="font-size:15px">核对预约条件，</text>
        <text x="576" y="551" class="heavy" style="font-size:15px">未盲从第 1 名甲，</text>
        <text x="576" y="576" class="accent heavy" style="font-size:15.5px">正确采用第 2 名乙。</text>
        <text x="576" y="603" class="source" style="font-size:14.5px">依据：表一第 3 行</text>
      </g>
    </g>

    <!-- ==================== RIGHT COLUMN: SAME-RUN NATIVE SCREENSHOTS (ENLARGED CROPS, NEVER MIXED) ==================== -->
    <g>
      <rect x="778" y="184" width="438" height="442" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>

      <!-- Step 0 Right: V05 paired screenshots (enlarged crops of p31-new.jpg + p31-first-answer.jpg) -->
      <g v-if="step === 0">
        <text x="794" y="209" class="heavy" style="font-size:17px">V05 同次原图 ①：实际送检输入</text>
        <!-- Tighter crop on 知识检索 + query JSON (318×156 -> 346×170, scale 1.09x) -->
        <rect x="823" y="217" width="348" height="172" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="824" y="218" width="346" height="170" viewBox="16 208 318 156" overflow="hidden">
          <image href="/practicum/p31-new.jpg" width="350" height="367"/>
        </svg>

        <text x="794" y="411" style="font-size:17px; fill:#B42318" class="heavy">V05 同次原图 ②：提前举例答复</text>
        <!-- Tighter crop on answer text with bottom breathing padding (328×258 -> 258×203, scale 0.79x) -->
        <rect x="867" y="418" width="260" height="205" rx="6" fill="#181B20" stroke="#B42318" stroke-width="1.3"/>
        <svg x="868" y="419" width="258" height="203" viewBox="14 328 328 258" overflow="hidden">
          <image href="/practicum/p31-first-answer.jpg" width="356" height="671"/>
        </svg>
      </g>

      <!-- Step 1 Right: V08 paired screenshots (enlarged p31-new2.jpg + p31-clarify.jpg) -->
      <g v-else-if="step === 1">
        <text x="794" y="209" class="accent heavy" style="font-size:17px">V08 同次原图 ①：收紧后送检输入</text>
        <!-- Tighter crop (318×154 -> 364×176, scale 1.14x) -->
        <rect x="814" y="217" width="366" height="178" rx="6" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="815" y="218" width="364" height="176" viewBox="16 206 318 154" overflow="hidden">
          <image href="/practicum/p31-new2.jpg" width="351" height="364"/>
        </svg>

        <text x="794" y="419" style="font-size:17px; fill:#11673E" class="heavy">V08 同次原图 ②：只追问缺失条件</text>
        <!-- Crop 332×182 -> 354×194, scale 1.07x -->
        <rect x="819" y="426" width="356" height="196" rx="6" fill="#181B20" stroke="#11673E" stroke-width="1.3"/>
        <svg x="820" y="427" width="354" height="194" viewBox="12 258 332 182" overflow="hidden">
          <image href="/practicum/p31-clarify.jpg" width="356" height="445"/>
        </svg>
      </g>

      <!-- Step 2 Right: V10 retrieval input screenshot (p31-history2.jpg) -->
      <g v-else-if="step === 2">
        <text x="794" y="212" class="accent heavy" style="font-size:17.5px">V10 同次原图：有历史改写送检</text>
        <!-- Full image 345×380 -> 354×390, scale 1.03x -->
        <rect x="819" y="224" width="356" height="392" rx="7" fill="#181B20" stroke="var(--blue)" stroke-width="1.3"/>
        <svg x="820" y="225" width="354" height="390" viewBox="0 0 345 380" overflow="hidden">
          <image href="/practicum/p31-history2.jpg" width="345" height="380"/>
        </svg>
      </g>

      <!-- Step 3 Right: V10 final answer screenshot (p31-pair2.jpg) + strict score provenance -->
      <g v-else>
        <text x="794" y="212" class="accent heavy" style="font-size:17.5px">V10 同次原图：正确依据乙答复</text>
        <!-- Crop 346×266 -> 386×297, scale 1.12x -->
        <rect x="803" y="222" width="388" height="299" rx="7" fill="#181B20" stroke="var(--blue)" stroke-width="1.4"/>
        <svg x="804" y="223" width="386" height="297" viewBox="6 340 346 266" overflow="hidden">
          <image href="/practicum/p31-pair2.jpg" width="358" height="608"/>
        </svg>

        <!-- Strict score provenance callout -->
        <rect x="794" y="530" width="406" height="86" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="808" y="554" class="heavy" style="font-size:15.5px">V10 分值来源（runs.json 核对）</text>
        <text x="808" y="580" class="hint" style="font-size:15px">
          0.77527 / 0.69046 / 0.56704 为 B 库混合
        </text>
        <text x="808" y="604" class="hint" style="font-size:15px">
          0.7/0.3 应用节点分（非 P18/P28 分）。
        </text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text x="64" y="660" class="heavy" :class="{ accent: step === 3 }" style="font-size:21px">
      {{ findings[step] }}
    </text>
    <text x="64" y="692" class="source" style="font-size:16.5px">
      证据来源：本机 Dify 1.18.0 八节点预览 V05（S05）、V08（S07）、V09→V10（S08）及 runs.json；各会话独立不混拼。
    </text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p31-num { font-family: var(--digits); font-variant-numeric: tabular-nums; }
</style>
