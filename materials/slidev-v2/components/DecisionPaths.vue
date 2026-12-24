<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const guardrails = [
  ['目标达成', '返回候选，交给用户确认'],
  ['预算用完或候选耗尽', '停止查询'],
  ['缺少权限', '停止操作并移交处理'],
  ['连续调用失败', '转交人工处理'],
]

const conclusions = [
  '两种方案都能调用日历。谁来决定下一步？',
  '在 Workflow 中，规则或模型分类结果决定走哪条预设分支。',
  'Agent 根据用户答复或工具返回的结果，在授权范围内选择下一步。',
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="预设编排决策树与 Agent 受控反馈闭环的并列对比及四类停止移交条件">
    <title>预设编排与 Agent 动态决策机制</title>
    <desc v-if="step === 0">设计示例（未接真实日历或实测 Agent）：共同目标为 A301 已占用后同段另找 6 人间，左右以同等视觉权重并置预设路径与受控动态决策。</desc>
    <desc v-else-if="step === 1">展开左侧 Workflow 预设决策树：确定性规则或模型分类在既定出口路由，固定查询 B302；查询成功且状态有效时按空闲或已占用走互斥出口，调用失败或无有效状态则走异常出口告知未知并按预设异常处理。</desc>
    <desc v-else-if="step === 2">展开右侧 Agent 受控反馈闭环：在授权只读工具与步数预算内循环决策、调工具并观察反馈，同时将向用户补问与工具调用明确区分。</desc>
    <desc v-else>集中呈现达成目标、预算耗尽、缺权限与持续失败四类停止与移交护栏，强调按任务选择最小必要方案。</desc>

    <DialogueAvatar speaker="user" x="64" y="144"/>
    <text x="116" y="174" class="heavy" style="font-size:25px">A301 已占用，想在同一时段再找一间 6 人会议室。</text>

    <!-- ==================== LEFT PANEL: WORKFLOW · PRESET DECISION TREE ==================== -->
    <g>
      <rect x="64" y="196" width="562" height="336" rx="12" fill="#FFFFFF"
            :stroke="step === 1 ? 'var(--blue)' : '#CFD7E2'"
            :stroke-width="step === 1 ? 2 : 1.6"/>

      <!-- Left Panel Header (equal weight with right in step 0) -->
      <text x="84" y="232" class="heavy" :class="{ accent: step === 1 }" style="font-size:23px">Workflow　开发者预设路径</text>
      <text x="84" y="266" class="hint" style="font-size:18px">可用模型、工具与循环，后续动作由开发者事先编排。</text>

      <!-- Step 0 neutral overview (strictly symmetric with right panel) -->
      <g v-if="step === 0">
        <rect x="96" y="308" width="498" height="196" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="345" y="364" text-anchor="middle" class="heavy" style="font-size:22px">按预先定义的路径分支执行</text>
        <text x="345" y="408" text-anchor="middle" style="font-size:19px">预先指定备选房间 B302，</text>
        <text x="345" y="444" text-anchor="middle" style="font-size:19px">按确定性规则或分类结果走既定出口。</text>
        <text x="345" y="482" text-anchor="middle" class="source" style="font-size:16px">路径明确可审计 · 易于控制成本与边界</text>
      </g>

      <!-- Steps 1–3: Exact Preset Decision Tree (+ compact exception exit consistent with P19) -->
      <g v-else>
        <!-- Top preset router + fixed tool query node -->
        <rect x="86" y="286" width="518" height="52" rx="9"
              :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 1 ? 2 : 1.5"/>
        <text x="345" y="309" text-anchor="middle" class="heavy" :class="{ accent: step === 1 }" style="font-size:19px">
          查询指定的 6 人会议室 B302
        </text>
        <text x="345" y="330" text-anchor="middle" class="hint" style="font-size:15.5px">
          查询成功后按返回状态选择分支
        </text>

        <path d="M345 342V358" :class="step === 1 ? 'emphasis' : 'line'"/>
        <FlowArrow v-for="x in [206, 484]" :key="x" :points="[[345, 358], [x, 358], [x, 397]]"
                   :color="step === 1 ? 'var(--blue)' : 'var(--line)'" :head="13" :weight="step === 1 ? 3.5 : 2.5"/>
        <path d="M345 348L355 358L345 368L335 358Z" :fill="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
        <text x="224" y="386" style="font-size:18px" :class="step === 1 ? 'accent heavy' : 'heavy'">空闲</text>
        <text x="466" y="386" text-anchor="end" style="font-size:18px" :class="step === 1 ? 'accent heavy' : 'heavy'">已占用</text>

        <rect x="92" y="404" width="228" height="58" rx="9" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
        <text x="206" y="429" text-anchor="middle" class="heavy" style="font-size:19px">推荐 B302</text>
        <text x="206" y="452" text-anchor="middle" class="hint" style="font-size:17px">请用户确认</text>
        <rect x="370" y="404" width="228" height="58" rx="9" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
        <text x="484" y="429" text-anchor="middle" class="heavy" style="font-size:19px">告知 B302 已占用</text>
        <text x="484" y="452" text-anchor="middle" class="hint" style="font-size:17px">结束查询</text>

        <text x="345" y="506" text-anchor="middle" class="hint" style="font-size:18px">
          <tspan class="heavy">异常分支</tspan>　调用失败或无有效返回时，告知状态未知。
        </text>
      </g>
    </g>

    <!-- ==================== RIGHT PANEL: AGENT · CONTROLLED FEEDBACK LOOP ==================== -->
    <g>
      <rect x="654" y="196" width="562" height="336" rx="12" fill="#FFFFFF"
            :stroke="step === 2 ? 'var(--blue)' : '#CFD7E2'"
            :stroke-width="step === 2 ? 2 : 1.6"/>

      <!-- Right Panel Header (equal weight with left in step 0) -->
      <text x="674" y="232" class="heavy" :class="{ accent: step === 2 }" style="font-size:23px">Agent　模型根据反馈选择下一步</text>
      <text x="674" y="266" class="hint" style="font-size:18px">限定目标、只读工具和步数预算，模型不能自行扩权。</text>

      <!-- Steps 0–1 neutral overview (strictly symmetric with left in step 0) -->
      <g v-if="step < 2">
        <rect x="686" y="308" width="498" height="196" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="935" y="364" text-anchor="middle" class="heavy" style="font-size:22px">在受控约束内依反馈选下一步</text>
        <text x="935" y="408" text-anchor="middle" style="font-size:19px">限定目标、授权工具集与步数预算，</text>
        <text x="935" y="444" text-anchor="middle" style="font-size:19px">运行时依结果决定继续查询、补问或停止。</text>
        <g class="source" style="font-size:17px" text-anchor="middle">
          <text x="762" y="482">决策</text>
          <text x="870" y="482">工具调用</text>
          <text x="995" y="482">观察反馈</text>
          <text x="1112" y="482">再决策</text>
          <FlowArrow v-for="x in [798, 923, 1048]" :key="x" :points="[[x, 476], [x + 12, 476]]" kind="chevron" :head="8"/>
        </g>
      </g>

      <!-- Steps 2–3: Exact Controlled Feedback Loop (R12-inspired: Human clarification SEPARATE from Tool loop) -->
      <g v-else>
        <!-- Left satellite node: User Clarification (explicitly NOT a tool execution) -->
        <rect x="668" y="316" width="134" height="90" rx="9" fill="#F8FAFC" stroke="#66758A" stroke-width="1.5" stroke-dasharray="5 4"/>
        <DialogueAvatar speaker="user" x="690" y="326" :size="38"/>
        <text x="757" y="352" text-anchor="middle" class="heavy" style="font-size:19px">用户</text>
        <text x="735" y="385" text-anchor="middle" class="hint" style="font-size:16px">补充需求</text>

        <!-- Subtle opposing curved hand-drawn feedback loop: LLM <-> User (solid clarify / dashed reply) -->
        <g fill="none" :stroke="step === 2 ? 'var(--blue)' : 'var(--line)'" stroke-linecap="round" stroke-linejoin="round">
          <path d="M856 341.5Q832 332 809 341" :stroke-width="step === 2 ? 3 : 2.3"/>
          <path d="M819 333.5C815.5 336.8 812 339.2 808.5 341C812.4 342.4 816 344.8 820 347.5" :stroke-width="step === 2 ? 3 : 2.3"/>
          <path d="M808 384.5Q832 394 855 385" stroke-dasharray="6 6" :stroke-width="step === 2 ? 3 : 2.3"/>
          <path d="M845 378.5C848.5 381.4 852 383.5 855.5 385C851.8 387.2 848.2 389.8 844.5 392.8" :stroke-width="step === 2 ? 3 : 2.3"/>
        </g>
        <text x="832" y="324" text-anchor="middle" class="hint" style="font-size:17px">追问</text>
        <text x="832" y="415" text-anchor="middle" class="hint" style="font-size:17px">答复</text>

        <!-- Center decision hub: LLM Decision (kept crisp and aligned) -->
        <rect x="862" y="314" width="144" height="94" rx="10"
              :fill="step === 2 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === 2 ? 'var(--blue)' : '#141923'"
              :stroke-width="step === 2 ? 2.2 : 1.7"/>
        <text x="934" y="352" text-anchor="middle" class="heavy" :class="{ accent: step === 2 }" style="font-size:20px">决策（LLM）</text>
        <text x="934" y="379" text-anchor="middle" class="hint" style="font-size:16px">依当前证据</text>
        <text x="934" y="400" text-anchor="middle" class="hint" style="font-size:16px">选下一步行动</text>

        <!-- Right tool execution node (authorized read-only tool set, kept crisp) -->
        <rect x="1072" y="316" width="132" height="90" rx="9"
              :fill="step === 2 ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === 2 ? 'var(--blue)' : '#66758A'" stroke-width="1.6"/>
        <text x="1138" y="348" text-anchor="middle" class="heavy" style="font-size:18.5px">授权工具</text>
        <text x="1138" y="374" text-anchor="middle" class="hint" style="font-size:15.5px">查其他 6 人间</text>
        <text x="1138" y="396" text-anchor="middle" class="source" style="font-size:15px">仅限只读权限</text>

        <!-- Subtle opposing curved hand-drawn feedback loop: LLM <-> Authorized Tool (solid call / dashed feedback) -->
        <g fill="none" :stroke="step === 2 ? 'var(--blue)' : 'var(--line)'" stroke-linecap="round" stroke-linejoin="round">
          <path d="M1012 341.5Q1039 331.5 1065 341" :stroke-width="step === 2 ? 3 : 2.3"/>
          <path d="M1054.5 333.5C1058.2 336.8 1061.8 339.2 1065.5 341C1061.6 342.4 1057.8 344.8 1054 347.5" :stroke-width="step === 2 ? 3 : 2.3"/>
          <path d="M1066 384.5Q1039 394.5 1013 385" stroke-dasharray="6 6" :stroke-width="step === 2 ? 3 : 2.3"/>
          <path d="M1023.5 378.5C1019.8 381.4 1016.2 383.5 1012.5 385C1016.4 387.2 1020 389.8 1023.8 392.8" :stroke-width="step === 2 ? 3 : 2.3"/>
        </g>
        <text x="1039" y="324" text-anchor="middle" style="font-size:17px"
              :class="step === 2 ? 'accent heavy' : 'hint'">调用</text>
        <text x="1039" y="415" text-anchor="middle" style="font-size:17px"
              :class="step === 2 ? 'accent heavy' : 'hint'">反馈</text>

        <!-- Softened vertical hand-drawn stop / handoff exit downward from Decision -->
        <g fill="none" :stroke="step === 3 ? 'var(--blue)' : 'var(--line)'" stroke-linecap="round" stroke-linejoin="round">
          <path d="M934 414C933.2 428 934.6 441 934 454.5" :stroke-width="step === 3 ? 3.2 : 2.4"/>
          <path d="M926.2 444.5C929.2 448.2 931.8 451.8 934 455.2C936.4 451.8 939 448.2 942 444.5" :stroke-width="step === 3 ? 3.2 : 2.4"/>
        </g>
        <text x="956" y="440" style="font-size:16px" :class="step === 3 ? 'accent heavy' : 'hint'">满足停止 / 移交条件</text>

        <rect x="808" y="462" width="252" height="48" rx="9"
              :fill="step === 3 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === 3 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 3 ? 2 : 1.5"/>
        <text x="934" y="492" text-anchor="middle" class="heavy" :class="{ accent: step === 3 }" style="font-size:18px">
          返回候选 / 停止 / 转人工
        </text>
      </g>
    </g>

    <text v-if="step < 3" x="64" y="609" class="heavy" style="font-size:24px">{{ conclusions[step] }}</text>
    <g v-else>
      <text x="64" y="580" class="accent heavy" style="font-size:22px">Agent 在什么情况下停止或移交？</text>
      <path d="M64 596H1216" class="fine"/>
      <g v-for="([title, desc], i) in guardrails" :key="title" :transform="`translate(${64 + i * 294} 630)`">
        <text class="heavy" style="font-size:20px">{{ title }}</text>
        <text y="33" class="hint" style="font-size:19px">{{ desc }}</text>
      </g>
    </g>
  </svg>
</template>
