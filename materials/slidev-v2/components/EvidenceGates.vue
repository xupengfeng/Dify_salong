<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import DialogueShot from './DialogueShot.vue'
import FlowArrow from './FlowArrow.vue'
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const cases = [
  { result: '3 段，含适用条款', route: 'ELSE', steps: 7, answer: '按表一第 2 行指引申请' },
  { result: '空数组 []', route: 'IF', steps: 6, answer: '直接回复，跳过回答模型' },
  { result: '2 段，逾期条款与标题', route: 'ELSE', steps: 7, answer: '条件不符，拒绝套用' },
]
const branch = computed(() => cases[step.value].route)
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="程序判空与模型核对条款的分工，检索失败单独处理">
    <title>条件判空分支与条款适用性判定</title>
    <desc>检索返回{{ cases[step].result }}，{{ cases[step].answer }}。</desc>

    <DialogueAvatar speaker="user" x="64" y="145"/>
    <text x="116" y="175" class="heavy" style="font-size:26px">普通图书还没到期，也没人预约，我在哪里续借？</text>
    <line x1="64" y1="197" x2="1216" y2="197" class="fine"/>

    <!-- Each branch runs directly into its destination. Keep all labels inside the nodes. -->
    <g>
      <rect x="64" y="254" width="108" height="62" rx="7" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>
      <text x="118" y="292" text-anchor="middle" class="heavy" style="font-size:21px">知识检索</text>
      <FlowArrow :points="[[178, 285], [200, 285]]" :head="11" :weight="3" color="var(--blue)"/>
      <path d="M320 211L434 285L320 359L206 285Z" stroke-linejoin="round"
            fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <text x="320" y="279" text-anchor="middle" class="heavy" style="font-size:21px">结果为空吗？</text>
      <text x="320" y="303" text-anchor="middle" class="p32-mono">result is empty</text>

      <g v-for="(route, i) in ['IF', 'ELSE']" :key="route" :transform="'translate(0 ' + (254 + 62 * i) + ')'">
        <FlowArrow :points="[[396, 0], [460, 0]]" :color="branch === route ? 'var(--blue)' : '#94A3B8'"
                   :weight="branch === route ? 4 : 2" :head="branch === route ? 14 : 11"/>
        <rect x="467" y="-25" width="291" height="50" rx="7"
              :fill="branch === route ? 'var(--tint)' : '#FFFFFF'"
              :stroke="branch === route ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.6"/>
        <text x="483" y="7" style="font-size:19px" :class="branch === route ? 'accent heavy' : 'hint'">
          {{ i === 0 ? 'IF　空数组，直接回复' : 'ELSE　非空，模型核对条款' }}
        </text>
      </g>
      <FlowArrow :points="[[118, 322], [118, 383], [221, 383]]" color="#B42318" :weight="2.4" dash="6 4"/>
      <text x="236" y="390" style="font-size:19px;fill:#B42318" class="heavy">调用失败</text>
      <text x="332" y="390" style="font-size:19px">按节点失败策略处理，不进入判空分支。</text>
    </g>

    <g>
      <text x="64" y="458" class="heavy" style="font-size:23px">同一问题的三种检索结果</text>
      <text x="758" y="457" text-anchor="end" class="hint" style="font-size:17px">知识库和改写句不同，无法单独判断阈值的影响</text>
      <path d="M64 478H758" stroke="#66758A" stroke-width="1.6"/>
      <g class="hint" style="font-size:19px">
        <text x="76" y="509">检索结果</text>
        <text x="338" y="509">执行分支</text><text x="488" y="509">处理方式</text>
      </g>
      <g v-for="(c, i) in cases" :key="c.result" :transform="'translate(0 ' + (522 + 50 * i) + ')'">
        <rect v-if="i === step" x="64" width="694" height="50" fill="var(--tint)"/>
        <path d="M64 0H758" class="fine"/>
        <g style="font-size:20px" :class="{ 'p32-active': i === step }">
          <text x="76" y="32" class="heavy">{{ c.result }}</text>
          <text x="338" y="32">{{ c.route }}，{{ c.steps }} 步</text>
          <text x="488" y="32">{{ c.answer }}</text>
        </g>
      </g>
      <path d="M64 672H758" class="fine"/>
    </g>

    <line x1="770" y1="223" x2="770" y2="672" class="fine"/>
    <g transform="translate(0 30)">
      <g v-if="step === 0">
        <text x="794" y="211" class="accent heavy" style="font-size:22px">找到适用条款，按原文作答</text>
        <!-- Crop 358×327 -> 394×360, scale 1.10x -->
        <rect x="820" y="226" width="396" height="362" rx="7" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <DialogueShot file="p32-base.jpg" x="821" y="227" :width="394" :crop="[0, 277, 358, 327]"
                      :assistant-y="420" alt="找到适用条款时的工作流步骤及回答"/>
        <text x="958" y="616" text-anchor="end" class="hint" style="font-size:18px">返回 #3/#4/#5 非空</text>
        <FlowArrow :points="[[970, 609], [999, 609]]" :head="10" kind="block"/>
        <text x="1011" y="616" class="hint" style="font-size:18px">按表一第 2 行给出入口</text>
      </g>

      <g v-else-if="step === 1">
        <text x="794" y="211" class="accent heavy" style="font-size:22px">检索成功，返回空数组</text>
        <!-- Tighter crop on 输出 { "result": [] } (308×92 -> 386×115, scale 1.25x, +40% larger!) -->
        <rect x="802" y="221" width="388" height="117" rx="6" fill="#181B20" stroke="var(--blue)" stroke-width="1.2"/>
        <svg x="803" y="222" width="386" height="115" viewBox="14 6 308 92" overflow="hidden">
          <image href="/practicum/p32-empty.jpg" width="336" height="346"/>
        </svg>

        <text x="794" y="366" class="accent heavy" style="font-size:16.5px">第 6 步执行「直接回复 4」</text>
        <!-- Two crops of the same run keep all six nodes and enlarge the actual reply. -->
        <LabShot file="p32-empty-run.jpg" x="858" y="380" :width="276" :crop="[20, 134, 316, 220]"
                 alt="空数组分支共执行六个节点，最后一步为直接回复 4"/>
        <DialogueShot file="p32-empty-run.jpg" x="822" y="584" :width="376" :crop="[12, 367, 332, 48]"
                      :assistant-y="382" alt="检索结果为空时的直接回复"/>
      </g>

      <g v-else>
        <text x="794" y="211" class="accent heavy" style="font-size:22px">检索到两段，都不适用</text>

        <text x="794" y="242" class="hint heavy" style="font-size:17px">片段 #2　逾期条款</text>
        <!-- #2 overdue 352×86 -> 396×97, scale 1.13x -->
        <rect x="797" y="251" width="398" height="99" rx="5" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="798" y="252" width="396" height="97" viewBox="0 0 352 86" overflow="hidden">
          <image href="/practicum/p32-limit-only.jpg" width="352" height="86"/>
        </svg>

        <text x="794" y="376" class="hint heavy" style="font-size:17px">片段 #1　文档标题</text>
        <!-- #1 title 352×62 -> 396×70, scale 1.13x -->
        <rect x="797" y="383" width="398" height="72" rx="5" fill="#181B20" stroke="#94A3B8" stroke-width="1"/>
        <svg x="798" y="384" width="396" height="70" viewBox="0 0 352 62" overflow="hidden">
          <image href="/practicum/p32-limit-title.jpg" width="352" height="62"/>
        </svg>

        <!-- Model rejection answer 356×180 -> 346×175, centered cleanly with zero clip -->
        <rect x="822" y="465" width="348" height="177" rx="6" fill="#181B20" stroke="var(--blue)" stroke-width="1.3"/>
        <DialogueShot file="p32-limit-run.jpg" x="823" y="466" :width="346" :crop="[0, 400, 356, 180]"
                      :assistant-y="419" alt="助手指出检索到的条款不适用"/>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .p32-mono { font: 600 18px Consolas, var(--sans); fill: var(--blue); }
.lecture .lesson-figure .p32-active text { fill: var(--blue); font-weight: 650; }
</style>
