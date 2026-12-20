<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p20-tip-line-' + useId()
const tipBlue = 'p20-tip-blue-' + useId()
const tipStart = 'p20-tip-start-' + useId()
const tipStartBlue = 'p20-tip-start-blue-' + useId()

const guardrails = [
  ['① 达成目标', '找到可用候选后返回确认'],
  ['② 预算 / 候选耗尽', '达步数上限即停止循环'],
  ['③ 缺少权限', '严禁自动扩权，停止移交'],
  ['④ 持续失败', '接口连续异常转人工处理'],
]

const conclusions = [
  '预设编排与动态决策均可调用外部日历，核心差异在于下一步动作由谁决定。',
  '确定性规则与模型分类均在预先定义的出口中选择，后续动作由开发者事先编排。',
  'Agent 在限定工具、权限与预算内经“决策 → 调工具 → 观察反馈”循环选下一步，补问与工具执行分离。',
]
</script>

<template>
  <p class="scope">执行决策 · 设计示例（未接真实日历）</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="预设编排决策树与 Agent 受控反馈闭环的并列对比及四类停止移交条件">
    <title>预设编排与 Agent 动态决策机制</title>
    <desc v-if="step === 0">设计示例（未接真实日历或实测 Agent）：共同目标为 A301 已占用后同段另找 6 人间，左右以同等视觉权重并置预设路径与受控动态决策。</desc>
    <desc v-else-if="step === 1">展开左侧 Workflow 预设决策树：确定性规则或模型分类在既定出口路由，固定查询 B302；查询成功且状态有效时按空闲或已占用走互斥出口，调用失败或无有效状态则走异常出口告知未知并按预设异常处理。</desc>
    <desc v-else-if="step === 2">展开右侧 Agent 受控反馈闭环：在授权只读工具与步数预算内循环决策、调工具并观察反馈，同时将向用户补问与工具调用明确区分。</desc>
    <desc v-else>集中呈现达成目标、预算耗尽、缺权限与持续失败四类停止与移交护栏，强调按任务选择最小必要方案。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#0033FF"/>
      </marker>
      <marker :id="tipStart" markerWidth="11" markerHeight="10" refX="1.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M10.5 0.8L0 5L10.5 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipStartBlue" markerWidth="11" markerHeight="10" refX="1.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M10.5 0.8L0 5L10.5 9.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== TOP SHARED GOAL BANNER ==================== -->
    <g>
      <rect x="64" y="152" width="112" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="120" y="172" text-anchor="middle" class="accent heavy" style="font-size:16px">共同目标</text>
      <text x="190" y="174" class="heavy" style="font-size:24px">A301 已占用，在同一时段另找一间 6 人会议室。</text>
      <text x="1216" y="173" text-anchor="end" class="source" style="font-size:16.5px">
        核心问题：谁决定下一步？
      </text>
    </g>

    <!-- ==================== LEFT PANEL: WORKFLOW · PRESET DECISION TREE ==================== -->
    <g>
      <rect x="64" y="196" width="562" height="336" rx="12" fill="#FFFFFF"
            :stroke="step === 1 ? 'var(--blue)' : '#CFD7E2'"
            :stroke-width="step === 1 ? 2 : 1.6"/>

      <!-- Left Panel Header (equal weight with right in step 0) -->
      <text x="84" y="230" class="heavy" :class="{ accent: step === 1 }" style="font-size:23px">Workflow · 预设路径</text>
      <rect x="444" y="209" width="164" height="26" rx="13"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
      <text x="526" y="227" text-anchor="middle" style="font-size:15px"
            :class="step === 1 ? 'accent heavy' : 'hint heavy'">开发者预先编排</text>

      <!-- Scope clarification strip (Workflow CAN use LLM, tools, preset loops) -->
      <rect x="84" y="246" width="522" height="34" rx="7" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
      <text x="345" y="268" text-anchor="middle" class="hint" style="font-size:15.5px">
        可调用模型、工具与预设循环；关键在下一步出口与动作预先定义
      </text>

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
          预设路由 → 固定查 6 人间 B302
        </text>
        <text x="345" y="330" text-anchor="middle" class="hint" style="font-size:14px">
          确定性规则或模型分类选既定出口（查询成功且状态有效走下两路）
        </text>

        <!-- Mutually exclusive branching lines -->
        <path d="M345 338V358H206V402" :class="step === 1 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 1 ? tipBlue : tipLine})`"/>
        <path d="M345 358H484V402" :class="step === 1 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 1 ? tipBlue : tipLine})`"/>

        <!-- Condition badges on branches (explicitly scoped to valid status) -->
        <rect x="142" y="364" width="128" height="25" rx="12.5" fill="#FFFFFF"
              :stroke="step === 1 ? 'var(--blue)' : '#94A3B8'" stroke-width="1.3"/>
        <text x="206" y="381" text-anchor="middle" style="font-size:14.5px"
              :class="step === 1 ? 'accent heavy' : 'hint heavy'">有效状态：空闲</text>

        <rect x="414" y="364" width="140" height="25" rx="12.5" fill="#FFFFFF"
              :stroke="step === 1 ? 'var(--blue)' : '#94A3B8'" stroke-width="1.3"/>
        <text x="484" y="381" text-anchor="middle" style="font-size:14.5px"
              :class="step === 1 ? 'accent heavy' : 'hint heavy'">有效状态：已占用</text>

        <!-- Mutually exclusive leaf outcomes -->
        <rect x="92" y="405" width="228" height="58" rx="9" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
        <text x="206" y="431" text-anchor="middle" class="heavy" style="font-size:19px">推荐 B302</text>
        <text x="206" y="454" text-anchor="middle" class="hint" style="font-size:15px">交用户确认（出口 A）</text>

        <rect x="370" y="405" width="228" height="58" rx="9" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
        <text x="484" y="431" text-anchor="middle" class="heavy" style="font-size:19px">告知备选已占用</text>
        <text x="484" y="454" text-anchor="middle" class="hint" style="font-size:15px">按既定分支结束（出口 B）</text>

        <!-- Compact 3rd exception exit strip (G4-R02, aligned with P19) -->
        <rect x="84" y="473" width="522" height="50" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/>
        <rect x="94" y="486" width="88" height="24" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="1.2"/>
        <text x="138" y="503" text-anchor="middle" class="heavy" style="font-size:14px">异常出口 C</text>
        <text x="194" y="494" class="heavy" style="font-size:14.5px">调用失败 / 无有效状态 → 告知未知、按预设异常处理</text>
        <text x="194" y="515" class="source" style="font-size:14px">与 P19 一致：不推荐空闲，也不将失败映射为已占用</text>
      </g>
    </g>

    <!-- ==================== RIGHT PANEL: AGENT · CONTROLLED FEEDBACK LOOP ==================== -->
    <g>
      <rect x="654" y="196" width="562" height="336" rx="12" fill="#FFFFFF"
            :stroke="step === 2 ? 'var(--blue)' : '#CFD7E2'"
            :stroke-width="step === 2 ? 2 : 1.6"/>

      <!-- Right Panel Header (equal weight with left in step 0) -->
      <text x="674" y="230" class="heavy" :class="{ accent: step === 2 }" style="font-size:23px">Agent · 动态决策</text>
      <rect x="1034" y="209" width="164" height="26" rx="13"
            :fill="step === 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
      <text x="1116" y="227" text-anchor="middle" style="font-size:15px"
            :class="step === 2 ? 'accent heavy' : 'hint heavy'">运行时动态选择</text>

      <!-- Explicit runtime constraint strip -->
      <rect x="674" y="246" width="522" height="34" rx="7" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>
      <text x="935" y="268" text-anchor="middle" class="hint" style="font-size:15.5px">
        限定目标 · 授权只读工具集 · 权限边界 · 步数/预算（不自动扩权）
      </text>

      <!-- Steps 0–1 neutral overview (strictly symmetric with left in step 0) -->
      <g v-if="step < 2">
        <rect x="686" y="308" width="498" height="196" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="935" y="364" text-anchor="middle" class="heavy" style="font-size:22px">在受控约束内依反馈选下一步</text>
        <text x="935" y="408" text-anchor="middle" style="font-size:19px">限定目标、授权工具集与步数预算，</text>
        <text x="935" y="444" text-anchor="middle" style="font-size:19px">运行时依结果决定继续查询、补问或停止。</text>
        <text x="935" y="482" text-anchor="middle" class="source" style="font-size:16px">决策 → 工具调用 → 观察反馈 → 再决策</text>
      </g>

      <!-- Steps 2–3: Exact Controlled Feedback Loop (R12-inspired: Human clarification SEPARATE from Tool loop) -->
      <g v-else>
        <!-- Left satellite node: User Clarification (explicitly NOT a tool execution) -->
        <rect x="672" y="320" width="124" height="84" rx="9" fill="#F8FAFC" stroke="#66758A" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="734" y="352" text-anchor="middle" class="heavy" style="font-size:18px">用户补问</text>
        <text x="734" y="376" text-anchor="middle" class="source" style="font-size:14.5px">等待用户输入</text>
        <text x="734" y="395" text-anchor="middle" class="source" style="font-size:13.5px">（非工具调用）</text>

        <!-- Bidirectional dashed human interaction line -->
        <path d="M800 362H860" stroke-dasharray="5 4"
              :class="step === 2 ? 'emphasis' : 'line'"
              :marker-start="`url(#${step === 2 ? tipStartBlue : tipStart})`"
              :marker-end="`url(#${step === 2 ? tipBlue : tipLine})`"/>
        <text x="830" y="348" text-anchor="middle" class="hint" style="font-size:14.5px">澄清</text>
        <text x="830" y="384" text-anchor="middle" class="hint" style="font-size:14.5px">答复</text>

        <!-- Center decision hub: LLM Decision -->
        <rect x="864" y="316" width="144" height="92" rx="10"
              :fill="step === 2 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === 2 ? 'var(--blue)' : '#141923'"
              :stroke-width="step === 2 ? 2.2 : 1.7"/>
        <text x="936" y="354" text-anchor="middle" class="heavy" :class="{ accent: step === 2 }" style="font-size:20px">决策（LLM）</text>
        <text x="936" y="380" text-anchor="middle" class="hint" style="font-size:15px">依当前证据</text>
        <text x="936" y="399" text-anchor="middle" class="hint" style="font-size:15px">选下一步行动</text>

        <!-- Right tool execution node (authorized read-only tool set) -->
        <rect x="1078" y="320" width="122" height="84" rx="9"
              :fill="step === 2 ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === 2 ? 'var(--blue)' : '#66758A'" stroke-width="1.6"/>
        <text x="1139" y="352" text-anchor="middle" class="heavy" style="font-size:18px">授权工具</text>
        <text x="1139" y="376" text-anchor="middle" class="hint" style="font-size:14.5px">查其他 6 人间</text>
        <text x="1139" y="395" text-anchor="middle" class="source" style="font-size:13.5px">仅限只读权限</text>

        <!-- Upper loop arrow: Decision -> Tool (Action, solid) -->
        <path d="M1008 340H1074" :class="step === 2 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 2 ? tipBlue : tipLine})`"/>
        <text x="1041" y="326" text-anchor="middle" style="font-size:14.5px"
              :class="step === 2 ? 'accent heavy' : 'hint'">调工具</text>

        <!-- Lower loop arrow: Tool -> Decision (Observation/Feedback, dashed) -->
        <path d="M1078 386H1012" stroke-dasharray="6 4"
              :class="step === 2 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 2 ? tipBlue : tipLine})`"/>
        <text x="1045" y="410" text-anchor="middle" style="font-size:14.5px"
              :class="step === 2 ? 'accent heavy' : 'hint'">观察反馈</text>

        <!-- Stop / Handoff exit downward from Decision -->
        <path d="M936 408V458" :class="step === 3 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 3 ? tipBlue : tipLine})`"/>
        <text x="950" y="440" style="font-size:15px" :class="step === 3 ? 'accent heavy' : 'hint'">满足停止 / 移交条件</text>

        <rect x="810" y="462" width="252" height="48" rx="9"
              :fill="step === 3 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === 3 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 3 ? 2 : 1.5"/>
        <text x="936" y="492" text-anchor="middle" class="heavy" :class="{ accent: step === 3 }" style="font-size:18px">
          返回候选 / 停止 / 转人工
        </text>
      </g>
    </g>

    <!-- ==================== LOWER BAND: COMPARISON SUMMARY (STEPS 0–2) / 4 STOP GUARDRAILS (STEP 3) ==================== -->
    <g v-if="step < 3">
      <rect x="64" y="548" width="1152" height="68" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
      <text x="86" y="576" class="hint heavy" style="font-size:17px">对照边界（衔接 P37 最小必要选型）</text>
      <text v-if="step === 0" x="86" y="604" style="font-size:18.5px">
        两条路线都能调用外部工具；区分点在“路径事先写定”还是“依运行期反馈再决定下一步”。
      </text>
      <text v-else-if="step === 1" x="86" y="604" style="font-size:17.5px">
        左侧 Workflow 适合执行路径明确、流程可审计、需控制成本与边界的任务（含模型节点仍不保证输出确定性）。
      </text>
      <text v-else x="86" y="604" style="font-size:18.5px">
        右侧 Agent 循环受目标、只读工具集、权限与预算约束；向用户补问等待输入，不能画作外部工具执行。
      </text>
    </g>

    <g v-else>
      <rect x="64" y="540" width="1152" height="90" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
      <text x="84" y="566" class="accent heavy" style="font-size:16.5px">四类停止与移交条件（受控闭环必须具备的退出护栏）</text>
      <g v-for="([title, desc], i) in guardrails" :key="title" :transform="`translate(${84 + i * 282} 576)`">
        <rect x="0" y="0" width="268" height="44" rx="7" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
        <text x="12" y="19" class="heavy" style="font-size:15.5px">{{ title }}</text>
        <text x="12" y="38" class="hint" style="font-size:14.5px">{{ desc }}</text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & PERSISTENT SCOPE FOOTER ==================== -->
    <text v-if="step < 3" x="64" y="658" class="heavy" style="font-size:21.5px">{{ conclusions[step] }}</text>
    <text v-else x="64" y="658" class="accent heavy" style="font-size:21.5px">
      按任务选最小必要方案（同 P37）：调工具或多轮对话属基础能力，动态反馈决策才是 Agent 特征。
    </text>
    <text x="64" y="692" class="source" style="font-size:17px">
      设计示例 · 未接真实日历或实测自主 Agent；蓝色仅指当前讲解环节，不表示 Agent 比 Workflow 更优。
    </text>
  </svg>
</template>
