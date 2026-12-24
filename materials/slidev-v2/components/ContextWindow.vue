<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="以容器边界与信息对象装配表达 Context Window、实际上下文与 Dify Context 字段，并通过教学情景示意与借阅助手配置节选对照">
    <title>上下文组织与容量约束</title>
    <desc v-if="step === 0">用嵌套容器图区分三类概念：外框为 Context Window 容量边界，内部为实际送入模型的消息集合（history 仅表历史消息分组，非独立标准角色），左侧为经模板引用写入现有消息的 Dify Context 配置字段。</desc>
    <desc v-else-if="step < 3">教学情景示意：左侧可用资源区包含会议记录 A 与假设补充记录 B（反事实例子），右侧上下文窗口仅装入系统指令与会议记录 A，记录 B 未被选入本轮消息，不等于因容量超限被截断。</desc>
    <desc v-else>依据配置的借阅助手消息布局示意/节选（非真实 API 完整载荷）：检索结果绑定到节点 Context 字段，经提示模板引用写入系统消息，与历史消息分组和用户输入共同组成实际上下文。</desc>

    <!-- ==================== STEP 0: DIAGRAMMATIC THREE-CONCEPT BLUEPRINT (R09 + D02) ==================== -->
    <g v-if="step === 0">
      <text x="64" y="174" class="heavy" style="font-size:24.5px">
        上下文窗口有多大？这次实际送入了哪些内容？
      </text>

      <!-- Left top: Concept 3 — Dify Context Field (Configuration Slot, outside message roles) -->
      <rect x="64" y="206" width="352" height="224" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <image href="/art/p39-rag.png" x="80" y="220" width="52" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="142" y="246" class="accent heavy" style="font-size:23px">Dify Context 字段</text>
      <text x="142" y="272" class="accent" style="font-size:18px">LLM 节点配置项</text>
      <line x1="82" y1="286" x2="398" y2="286" stroke="#B7CBFF" stroke-width="1.3"/>
      <text x="82" y="317" style="font-size:20px">• 绑定知识检索结果变量</text>
      <text x="82" y="352" style="font-size:20px">• 经提示模板引用写入消息</text>
      <text x="82" y="387" class="heavy" style="font-size:20px">• 沿用已有的消息角色</text>
      <text x="82" y="416" class="accent" style="font-size:17.5px">未在模板中引用则不进入消息</text>

      <!-- Left bottom: Progressive K02 three-state cue -->
      <rect x="64" y="450" width="352" height="134" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
      <image href="/art/p39-llm.png" x="80" y="466" width="52" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="142" y="497" class="heavy" style="font-size:21.5px">资料如何发挥作用</text>
      <text x="82" y="538" class="heavy" style="font-size:19.5px">先确认资料进入了本轮消息，</text>
      <text x="82" y="568" class="hint" style="font-size:19px">再核对回答是否用对了资料。</text>

      <!-- Right outer container: Concept 1 — Context Window (single-line subtle pen frame matching P04) -->
      <path d="M510 200.2 C740 199.1 974 201.0 1204 200.1 Q1215.8 200.2 1216 212
               C1216.9 332 1215.1 452 1216 572 Q1215.8 583.8 1204 584
               C974 584.9 740 583.1 510 584 Q498.2 583.8 498 572
               C497.1 452 498.8 332 498 212 Q498.2 200.2 510 200.2 Z"
            fill="#FFFFFF" stroke="#66758A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="518" y="233" class="heavy" style="font-size:22.5px">Context Window（上下文窗口）</text>

      <!-- Right inner tray: Concept 2 — Actual Context (Assembled Messages) -->
      <rect x="518" y="250" width="678" height="254" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
      <text x="536" y="279" class="heavy" style="font-size:21px">实际上下文（Actual Context）</text>
      <text x="1178" y="279" text-anchor="end" class="hint" style="font-size:18px">本轮真正送入模型的消息集合</text>

      <!-- Role Block 1: system (+ embedded Context injection slot) -->
      <rect x="536" y="294" width="642" height="58" rx="8" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <rect x="548" y="308" width="90" height="30" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
      <text x="593" y="329" text-anchor="middle" class="ctx-role">system</text>
      <text x="652" y="330" style="font-size:20px" class="heavy">系统指令</text>
      <rect x="756" y="304" width="408" height="38" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="960" y="330" text-anchor="middle" class="accent heavy" style="font-size:19px">+ 模板引用的 Context 检索资料</text>

      <!-- Message Group 2: history (group of prior messages, NOT a standalone standard API role) -->
      <rect x="536" y="362" width="642" height="42" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5 3"/>
      <rect x="548" y="370" width="90" height="26" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
      <text x="593" y="388" text-anchor="middle" class="hint heavy" style="font-size:15.5px">历史分组</text>
      <text x="652" y="390" style="font-size:18.5px">过往 user / assistant 消息（分组示意，非独立标准角色）</text>

      <!-- Role Block 3: user -->
      <rect x="536" y="412" width="642" height="42" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4"/>
      <rect x="548" y="420" width="90" height="26" rx="6" fill="#F1F5F9"/>
      <text x="593" y="438" text-anchor="middle" class="ctx-role">user</text>
      <text x="652" y="440" style="font-size:19.5px">本轮用户输入（当前问题与指令）</text>

      <!-- Role Block 4: tool / other -->
      <rect x="536" y="462" width="642" height="34" rx="7" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3" stroke-dasharray="5 4"/>
      <rect x="548" y="467" width="90" height="24" rx="5" fill="#F1F5F9"/>
      <text x="593" y="484" text-anchor="middle" class="ctx-role">tool …</text>
      <text x="652" y="485" class="hint" style="font-size:18.5px">工具返回等其他适用信息（常见角色示例）</text>

      <!-- Output reservation cutoff band (R09 capacity boundary) -->
      <path d="M500 518H1214V572Q1214 582 1204 582H510Q500 582 500 572Z" fill="var(--tint)"/>
      <line x1="500" y1="518" x2="1214" y2="518" stroke="#66758A" stroke-width="1.8" stroke-dasharray="6 5"/>
      <text x="857" y="558" text-anchor="middle" class="hint" style="font-size:19px">
        输出预留区（示意 · 输入/输出容量限制以具体模型和接口为准）
      </text>

      <!-- Explicit reference arrow from Dify Context -> system message embedded slot -->
      <path d="M498 310V336 M518 306V340" stroke="white" stroke-width="6"/>
      <path d="M426 325 C460 318.5 495 318.5 527 323
               M514 314.5 Q520.5 319.5 527.5 323 Q520.5 326.5 513.5 332"
            fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- ==================== STEPS 1–3: LEFT RESOURCE POOL -> RIGHT CAPACITY CONTAINER ==================== -->
    <g v-else :transform="step === 3 ? 'translate(0 28)' : null">
      <text v-if="step < 3" x="64" y="174" class="heavy" style="font-size:24px">
        假设另有补充记录 B，本轮请求只选入会议记录 A。
      </text>
      <text v-else x="64" y="174" class="heavy" style="font-size:24px">
        上下文窗口限制单次推理的容量。哪些内容实际进入了这次请求？
      </text>

      <!-- Source material and node configuration -->
      <text x="84" y="236" class="hint heavy" style="font-size:19.5px">
        {{ step < 3 ? '可用的会议记录' : '借阅助手的节点配置' }}
      </text>

      <!-- Shared Right Context Window Capacity Container (single-line subtle pen frame matching P04) -->
      <path d="M532 204.2 C754 203.2 982 205.0 1204 204.1 Q1215.8 204.2 1216 216
               C1216.9 335 1215.1 455 1216 574 Q1215.8 585.8 1204 586
               C982 586.9 754 585.1 532 586 Q520.2 585.8 520 574
               C519.1 455 520.8 335 520 216 Q520.2 204.2 532 204.2 Z"
            fill="#FFFFFF" stroke="#66758A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="542" y="236" class="heavy" style="font-size:19.5px">
        Context Window（上下文窗口）
      </text>

      <!-- Shared Bottom Output Reservation Band -->
      <path d="M522 514H1214V574Q1214 584 1204 584H532Q522 584 522 574Z" fill="var(--tint)"/>
      <line x1="522" y1="514" x2="1214" y2="514" stroke="#66758A" stroke-width="1.8" stroke-dasharray="6 5"/>
      <text x="868" y="556" text-anchor="middle" class="hint" style="font-size:19px">
        预留给模型输出的空间（大小取决于模型和接口）
      </text>

      <!-- ========== CASE 1 (STEPS 1–2): MEETING NOTES A vs B ========== -->
      <g v-if="step < 3">
        <!-- Resource Card A (Selected into Context Window) -->
        <rect x="84" y="258" width="342" height="134" rx="10"
              :fill="step === 2 ? 'var(--tint)' : '#FFFFFF'"
              :stroke="step === 2 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 2 ? 2.2 : 1.6"/>
        <text x="104" y="294" class="heavy" :class="{ accent: step === 2 }" style="font-size:23px">会议记录 A</text>
        <text x="104" y="334" style="font-size:21px">小周检查设备，时间还没定。</text>
        <rect v-if="step === 2" x="104" y="352" width="128" height="28" rx="14" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.3"/>
        <text v-if="step === 2" x="168" y="372" text-anchor="middle" class="accent heavy" style="font-size:17px">✓ 本轮已送入</text>

        <!-- Resource Card B (Counterfactual hypothetical record, NOT sent in this turn — NOT capacity truncation) -->
        <rect x="84" y="422" width="342" height="142" rx="10" fill="#FFFFFF"
              :stroke="step === 2 ? '#94A3B8' : '#66758A'" stroke-width="1.6"
              :stroke-dasharray="step === 2 ? '6 5' : 'none'"/>
        <text x="104" y="458" class="heavy" :class="{ hint: step === 2 }" style="font-size:21.5px">假设补充记录 B（反事实）</text>
        <text x="104" y="498" style="font-size:21px" :class="{ hint: step === 2 }">小周确认周五前完成。</text>
        <g v-if="step === 2">
          <rect x="104" y="518" width="272" height="30" rx="15" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.2"/>
          <text x="240" y="539" text-anchor="middle" class="hint heavy" style="font-size:16.5px">× 未选入本轮消息（非容量截断）</text>
        </g>

        <!-- Connection arrow: Card A -> User Message inside Context Window -->
        <path d="M520 424V446" stroke="white" stroke-width="6"/>
        <FlowArrow :points="[[433, 325], [480, 325], [480, 435], [535, 435]]" :head="13"
                   :weight="step === 2 ? 3.5 : 2.5" :color="step === 2 ? 'var(--blue)' : 'var(--line)'"/>

        <!-- Right Message Block 1: system -->
        <rect x="542" y="258" width="652" height="104" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.5"/>
        <rect x="560" y="274" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="605" y="293" text-anchor="middle" class="ctx-role">system</text>
        <text x="664" y="295" class="hint heavy" style="font-size:19.5px">系统消息 · 任务要求</text>
        <text x="560" y="338" style="font-size:23px">提取已定事项，缺失的期限写“未明确”。</text>

        <!-- Right Message Block 2: user (contains Meeting Notes A only) -->
        <rect x="542" y="382" width="652" height="106" rx="10"
              :fill="step === 2 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 2 ? 'var(--blue)' : '#CFD7E2'"
              :stroke-width="step === 2 ? 2.2 : 1.5"/>
        <rect x="560" y="398" width="90" height="28" rx="6" fill="#FFFFFF" :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.1"/>
        <text x="605" y="417" text-anchor="middle" class="ctx-role" :class="{ accent: step === 2 }">user</text>
        <text x="664" y="419" class="heavy" :class="step === 2 ? 'accent' : 'hint'" style="font-size:19.5px">用户消息 · 会议记录 A</text>
        <DialogueAvatar speaker="user" x="558" y="437" :size="34"/>
        <text x="602" y="462" style="font-size:23.5px" :class="{ 'accent heavy': step === 2 }">小周检查设备，时间还没定。</text>

        <!-- Bottom conclusion -->
        <text v-if="step === 1" x="64" y="642" class="hint heavy" style="font-size:23.5px">
          模型应该给小周填写什么期限？
        </text>
        <text v-else x="64" y="642" class="accent heavy" style="font-size:24.5px">
          模型只收到记录 A，小周的期限应填“未明确”。
        </text>
      </g>

      <!-- ========== CASE 2 (STEP 3): LIBRARY ASSISTANT & DIFY CONTEXT REFERENCE ========== -->
      <g v-else>
        <!-- Left Resource 1: Retrieval result bound to Dify Context -->
        <rect x="84" y="254" width="342" height="148" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
        <image href="/art/p39-rag.png" x="100" y="268" width="46" height="42" preserveAspectRatio="xMidYMid meet"/>
        <text x="156" y="298" class="accent heavy" style="font-size:22px">借阅指南检索结果</text>
        <rect x="102" y="322" width="306" height="34" rx="7" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="255" y="345" text-anchor="middle" class="accent heavy" style="font-size:18.5px">绑定至节点 Context 字段</text>
        <text x="104" y="386" class="accent" style="font-size:17.5px">沿用系统消息的角色</text>

        <!-- Left Resource 2: Conversation history -->
        <rect x="84" y="426" width="342" height="138" rx="10" fill="#FFFFFF" stroke="#66758A" stroke-width="1.6"/>
        <text x="104" y="468" class="heavy" style="font-size:22.5px">会话中的历史消息</text>
        <text x="104" y="506" class="hint" style="font-size:19.5px">按节点记忆（Memory）配置取用</text>
        <text x="104" y="542" class="source" style="font-size:18px">带入前轮已知书种与到期状态</text>

        <!-- Right Message Block 1: system (with embedded referenced Context slot!) -->
        <rect x="542" y="254" width="652" height="130" rx="10" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6"/>
        <rect x="560" y="268" width="90" height="28" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="605" y="287" text-anchor="middle" class="ctx-role">system</text>
        <text x="664" y="289" style="font-size:21px">只依照指南中适用的条款回答。</text>

        <!-- Inner dashed blue reference slot inside system message -->
        <rect x="560" y="310" width="616" height="58" rx="8" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="5 4"/>
        <text x="578" y="335" class="accent" style="font-size:17px">提示模板引用 Context 字段</text>
        <text x="578" y="359" class="accent heavy" style="font-size:20.5px">在“我的借阅”中选择“申请续借”。</text>

        <!-- Right Message Block 2: History message group (not standalone standard role) -->
        <rect x="542" y="396" width="652" height="48" rx="8" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4" stroke-dasharray="5 3"/>
        <rect x="560" y="407" width="90" height="26" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
        <text x="605" y="425" text-anchor="middle" class="hint heavy" style="font-size:15.5px">历史分组</text>
        <text x="664" y="427" style="font-size:18.5px">前轮对话中已说明是普通图书，未到期且无人预约。</text>

        <!-- Right Message Block 3: user -->
        <rect x="542" y="454" width="652" height="48" rx="8" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
        <rect x="560" y="465" width="90" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="605" y="483" text-anchor="middle" class="ctx-role">user</text>
        <DialogueAvatar speaker="user" x="660" y="461" :size="34"/>
        <text x="704" y="485" style="font-size:21px">我在哪里续借？</text>

        <!-- Connecting arrows rendered ABOVE right blocks so arrowheads remain 100% crisp and visible -->
        <path d="M520 326V352 M542 322V356 M520 409V431" stroke="white" stroke-width="6"/>
        <path d="M434 341 C474 334 514 334 551 339
                 M538 330.5 Q544.5 335.5 551.5 339 Q544.5 342.5 537.5 348"
              fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <FlowArrow :points="[[433, 495], [480, 495], [480, 420], [535, 420]]" :head="13"/>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .ctx-role { font: 650 17.5px Consolas, monospace; fill: #485568; }
</style>
