<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipBlue = 'p33-tip-blue-' + useId()
const tipGreen = 'p33-tip-green-' + useId()
</script>

<template>
  <p class="scope">实验五 · V14 同次预览（S12）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="V14 同轮答复中的申请续借与核对到期日两项结论分别连线对应表一第 2 行与第二节原图">
    <title>跨段多依据回答与原文核验</title>
    <desc v-if="step === 0">首态左置 V14 同轮完整答复原图（p33-cross.jpg），用蓝色编号 ① 连线配对右侧展开的片段 #3（表一第 2 行，p33-apply.jpg），明确其仅支撑申请续借入口及三项前提。</desc>
    <desc v-else>第二态同步揭示绿色编号 ② 连线配对片段 #5（第二节，p33-date.jpg），将同轮答复中的两项结论逐项对应至同文件两处原文，保留 #4/#5 界面同显 0.64 但实测五位小数不同与相反条款不适用备查。</desc>
    <defs>
      <marker :id="tipBlue" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#0033FF"/>
      </marker>
      <marker :id="tipGreen" markerWidth="10" markerHeight="9" refX="9" refY="4.5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L9.5 4.5L0 8.2Z" fill="#11673E"/>
      </marker>
    </defs>

    <!-- ==================== FIXED TOP TWO-PART QUESTION BANNER ==================== -->
    <g>
      <rect x="64" y="144" width="122" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="125" y="164" text-anchor="middle" class="accent heavy" style="font-size:15px">V14 · 双任务</text>
      <text x="198" y="167" class="heavy" style="font-size:21.5px">
        普通图书还没到期，也没人预约。<tspan class="accent">① 在哪里申请续借？</tspan>
        <tspan dx="6" :style="{ fill: step ? '#11673E' : '#485568' }">② 提交后在哪里核对到期日？</tspan>
      </text>
    </g>

    <!-- ==================== LEFT PANEL: FIXED V14 SAME-RUN ANSWER SCREENSHOT ==================== -->
    <g>
      <rect x="64" y="188" width="414" height="436" rx="11" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="82" y="214" class="heavy" style="font-size:17px">V14 同轮答复原图（含两项结论）</text>
      <text x="462" y="213" text-anchor="end" class="source" style="font-size:13.5px">p33-cross.jpg</text>

      <!-- Native image crop (357×379 -> 342×363, exact aspect ratio) -->
      <rect x="79" y="224" width="344" height="365" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
      <svg x="80" y="225" width="342" height="363" viewBox="0 0 357 379" overflow="hidden">
        <image href="/practicum/p33-cross.jpg" width="357" height="393"/>
      </svg>

      <!-- External numbered claim anchors aligned with Bullet 1 (y=432) and Bullet 2 (y=495) — ZERO overlap on image -->
      <circle cx="446" cy="432" r="14" fill="#0033FF"/>
      <text x="446" y="437" text-anchor="middle" style="font-size:15px; fill:#FFFFFF" class="heavy">1</text>

      <circle cx="446" cy="498" r="14" :fill="step ? '#11673E' : '#CBD5E1'"/>
      <text x="446" y="503" text-anchor="middle" style="font-size:15px; fill:#FFFFFF" class="heavy">2</text>

      <!-- Single-file citation caution below image -->
      <text x="80" y="611" class="hint heavy" style="font-size:13.5px">
        单文件标签 guide-clean.md 不可替代逐项原文核验
      </text>
    </g>

    <!-- ==================== EXPLICIT ITEM-BY-ITEM PAIRING CONNECTORS (ZERO TEXT CROSSING) ==================== -->
    <!-- Connector ①: Claim 1 (460, 432) -> Upper Right Clause #3 (564, 294) -->
    <path d="M460 432H512V294H560" class="emphasis" :marker-end="`url(#${tipBlue})`"/>

    <!-- Connector ②: Claim 2 (460, 498) -> Lower Right Clause #5 (564, 498) -->
    <path v-if="step" d="M460 498H560" stroke="#11673E" stroke-width="3.2" fill="none" :marker-end="`url(#${tipGreen})`"/>

    <!-- ==================== RIGHT UPPER CARD: CLAIM ① -> #3 TABLE 1 ROW 2 ==================== -->
    <g>
      <rect x="564" y="188" width="652" height="202" rx="11" fill="#FFFFFF"
            :stroke="!step ? 'var(--blue)' : '#94A3B8'" :stroke-width="!step ? 2 : 1.5"/>

      <rect x="582" y="201" width="126" height="26" rx="13" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.2"/>
      <text x="645" y="219" text-anchor="middle" class="accent heavy" style="font-size:14.5px">① 申请续借依据</text>
      <text x="720" y="220" class="heavy" style="font-size:17.5px">#3 · 第一节 表一第 2 行（0.75062）</text>
      <text x="1200" y="219" text-anchor="end" class="source" style="font-size:13.5px">p33-apply.jpg</text>

      <!-- Native image crop (354×105 -> 438×130, exact ratio) -->
      <rect x="581" y="236" width="440" height="132" rx="6" fill="#181B20" stroke="var(--blue)" stroke-width="1.2"/>
      <svg x="582" y="237" width="438" height="130" viewBox="0 40 354 105" overflow="hidden">
        <image href="/practicum/p33-apply.jpg" width="354" height="145"/>
      </svg>

      <!-- Side concise checklist next to #3 screenshot -->
      <text x="1038" y="264" class="accent heavy" style="font-size:15.5px">三项条件吻合</text>
      <text x="1038" y="290" class="hint" style="font-size:14.5px">✓ 普通图书</text>
      <text x="1038" y="314" class="hint" style="font-size:14.5px">✓ 尚未到期</text>
      <text x="1038" y="338" class="hint" style="font-size:14.5px">✓ 无人预约</text>
      <text x="1038" y="366" class="heavy" style="font-size:14px">→ 我的借阅·申请续借</text>

      <text x="582" y="384" class="source" style="font-size:13.5px">
        仅支撑第一项“申请续借”入口；不包含提交后如何核对到期日。
      </text>
    </g>

    <!-- ==================== RIGHT LOWER CARD: CLAIM ② -> #5 SECTION 2 (OR STEP 0 PLACEHOLDER) ==================== -->
    <g v-if="step === 0">
      <rect x="564" y="406" width="652" height="218" rx="11" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="6 5"/>
      <text x="890" y="486" text-anchor="middle" class="hint heavy" style="font-size:20px">待核对子任务 ②：提交后在哪里核对到期日？</text>
      <text x="890" y="524" text-anchor="middle" class="source" style="font-size:16px">
        表一第 2 行仅规定申请入口，不能用来替代第二节的到期日核对依据。
      </text>
      <text x="890" y="558" text-anchor="middle" class="source" style="font-size:15px">
        提示：即使显示同一文件名 guide-clean.md，也须分别核对两处原文。
      </text>
    </g>

    <g v-else>
      <rect x="564" y="406" width="652" height="218" rx="11" fill="#FFFFFF" stroke="#11673E" stroke-width="2"/>

      <rect x="582" y="419" width="126" height="26" rx="13" fill="#F0FDF4" stroke="#11673E" stroke-width="1.2"/>
      <text x="645" y="437" text-anchor="middle" style="font-size:14.5px; fill:#11673E" class="heavy">② 核对日期依据</text>
      <text x="720" y="438" class="heavy" style="font-size:17.5px">#5 · 第二节（0.63607）</text>
      <text x="1200" y="437" text-anchor="end" class="source" style="font-size:13.5px">p33-date.jpg</text>

      <!-- Native image (352×82 -> 438×102, exact ratio) -->
      <rect x="581" y="454" width="440" height="104" rx="6" fill="#181B20" stroke="#11673E" stroke-width="1.2"/>
      <svg x="582" y="455" width="438" height="102" viewBox="0 0 352 82" overflow="hidden">
        <image href="/practicum/p33-date.jpg" width="352" height="82"/>
      </svg>

      <!-- Side concise checklist next to #5 screenshot -->
      <text x="1038" y="484" style="font-size:15.5px; fill:#11673E" class="heavy">第二项结论核验</text>
      <text x="1038" y="512" class="heavy" style="font-size:14.5px">→ 打开“借阅记录”</text>
      <text x="1038" y="538" class="hint" style="font-size:14.5px">查看到期日是否更新</text>

      <!-- Audit reserve note: #4 vs #5 both display 0.64 on UI, opposite clause excluded, guide != execution -->
      <rect x="582" y="567" width="616" height="46" rx="7" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="594" y="587" class="hint" style="font-size:13.5px">
        <tspan class="heavy">实测备查：</tspan>同轮 #4（表一第 3 行相反，0.63625，不适用）与 #5（0.63607）界面均显 0.64；
      </text>
      <text x="594" y="606" class="source" style="font-size:13.5px">
        不可凭单一文件名推断两项皆对；提供入口指引不代表续借业务已完成。
      </text>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & FOOTER ==================== -->
    <text v-if="step === 0" x="64" y="660" class="heavy" style="font-size:21px">
      表一第 2 行仅支撑申请入口，核对到期日须另行核验第二节原文。
    </text>
    <text v-else x="64" y="660" class="accent heavy" style="font-size:21px">
      同轮答复的两项结论须分别连回同文件的两段原文；入口指引不代表个人账户已更新。
    </text>
    <text x="64" y="692" class="source" style="font-size:15.5px">
      证据来源：本机 Dify 1.18.0 十节点预览 V14（S12 · p33-cross / apply / date.jpg 与 runs.json 脱敏记录）。
    </text>
  </svg>
</template>
