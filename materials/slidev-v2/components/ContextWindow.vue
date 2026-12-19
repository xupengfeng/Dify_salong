<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tip = 'p10-flow-' + useId()
const blueTip = 'p10-blue-' + useId()
</script>

<template>
  <p class="scope">{{ step === 0 ? '三种上下文概念辨析' : step < 3 ? '教学情景示意 · 会议记录' : '配置示意节选 · 借阅助手' }}</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="以容器边界与信息对象装配表达 Context Window、实际上下文与 Dify Context 字段，并通过教学情景示意与借阅助手配置节选对照">
    <title>上下文组织与容量约束</title>
    <desc v-if="step === 0">用嵌套容器图区分三类概念：外框为 Context Window 容量边界，内部为实际送入模型的消息集合（history 仅表历史消息分组，非独立标准角色），左侧为经模板引用写入现有消息的 Dify Context 配置字段。</desc>
    <desc v-else-if="step < 3">教学情景示意：左侧可用资源区包含会议记录 A 与假设补充记录 B（反事实例子），右侧上下文窗口仅装入系统指令与会议记录 A，记录 B 未被选入本轮消息，不等于因容量超限被截断。</desc>
    <desc v-else>依据配置的借阅助手消息布局示意/节选（非真实 API 完整载荷）：检索结果绑定到节点 Context 字段，经提示模板引用写入系统消息，与历史消息分组和用户输入共同组成实际上下文。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#66758A"/>
      </marker>
      <marker :id="blueTip" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== STEP 0: DIAGRAMMATIC THREE-CONCEPT BLUEPRINT (R09 + D02) ==================== -->
    <g v-if="step === 0">
      <text x="64" y="174" class="heavy" style="font-size:24.5px">
        用“容量边界 · 实际装配 · 配置槽”区分工程中三类“上下文”概念。
      </text>

      <!-- Left top: Concept 3 — Dify Context Field (Configuration Slot, outside message roles) -->
      <rect x="64" y="206" width="352" height="224" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
      <image href="/art/p39-rag.png" x="80" y="220" width="52" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="142" y="246" class="accent heavy" style="font-size:23px">Dify Context 字段</text>
      <text x="142" y="272" class="accent" style="font-size:18px">LLM 节点配置槽</text>
      <line x1="82" y1="286" x2="398" y2="286" stroke="#B7CBFF" stroke-width="1.3"/>
      <text x="82" y="317" style="font-size:20px">• 绑定知识检索结果变量</text>
      <text x="82" y="352" style="font-size:20px">• 经提示模板引用写入消息</text>
      <text x="82" y="387" class="heavy" style="font-size:20px">• 属配置项，非新增 API 角色</text>
      <text x="82" y="416" class="accent" style="font-size:17.5px">未在模板中引用则不进入消息</text>

      <!-- Left bottom: Progressive K02 three-state cue -->
      <rect x="64" y="450" width="352" height="134" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.6"/>
      <image href="/art/p39-llm.png" x="80" y="466" width="52" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="142" y="497" class="heavy" style="font-size:21.5px">三个递进状态</text>
      <text x="82" y="538" class="heavy" style="font-size:19.5px">资料可用 → 本轮实际送入</text>
      <text x="82" y="568" class="hint" style="font-size:19px">→ 模型有效利用（三者并不等价）</text>

      <!-- Right outer container: Concept 1 — Context Window (Capacity Boundary) -->
      <rect x="498" y="200" width="718" height="384" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="2.2"/>
      <text x="518" y="233" class="heavy" style="font-size:22.5px">Context Window（上下文窗口）</text>
      <text x="1196" y="232" text-anchor="end" class="source" style="font-size:18px">单次推理容量边界 · 比例示意</text>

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
      <path d="M416 323H532" class="emphasis" :marker-end="`url(#${blueTip})`"/>
      <rect x="424" y="294" width="90" height="24" rx="12" fill="#FFFFFF"/>
      <text x="469" y="311" text-anchor="middle" class="accent heavy" style="font-size:17px">模板引用</text>

      <text x="64" y="638" class="heavy" style="font-size:24.5px">
        区分容量上限、本轮实际送入消息与 Dify 节点配置槽，三者不可混为一谈。
      </text>
      <text x="64" y="678" class="source" style="font-size:18.5px">
        system / user / assistant / tool 为常见消息角色示例（历史消息组非独立标准角色），不同供应商 API 规范存在差异。
      </text>
    </g>

    <!-- ==================== STEPS 1–3: LEFT RESOURCE POOL -> RIGHT CAPACITY CONTAINER ==================== -->
    <g v-else>
      <text v-if="step < 3" x="64" y="174" class="heavy" style="font-size:24px">
        教学情景示意：假设存在补充记录 B，本轮请求仅选入会议记录 A。
      </text>
      <text v-else x="64" y="174" class="heavy" style="font-size:24px">
        配置示意节选：借阅助手节点 Context 经提示模板引用写入现有消息。
      </text>

      <!-- Shared Left Available Resource Pool Frame -->
      <rect x="64" y="204" width="382" height="382" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="84" y="236" class="hint heavy" style="font-size:19.5px">
        {{ step < 3 ? '左侧可用资源区（教学情景示意）' : '借阅助手可用资源与配置槽' }}
      </text>

      <!-- Shared Right Context Window Capacity Container -->
      <rect x="520" y="204" width="696" height="382" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="2.2"/>
      <text x="542" y="236" class="heavy" style="font-size:19.5px">
        {{ step < 3 ? 'Context Window · 本轮实际上下文' : 'Context Window · 消息布局示意（节选）' }}
      </text>
      <text x="1196" y="236" text-anchor="end" class="source" style="font-size:17.5px">
        {{ step < 3 ? '容量比例仅为示意' : '依据配置示意 · 非完整 API 载荷' }}
      </text>

      <!-- Shared Bottom Output Reservation Band -->
      <path d="M522 514H1214V574Q1214 584 1204 584H532Q522 584 522 574Z" fill="var(--tint)"/>
      <line x1="522" y1="514" x2="1214" y2="514" stroke="#66758A" stroke-width="1.8" stroke-dasharray="6 5"/>
      <text x="868" y="556" text-anchor="middle" class="hint" style="font-size:19px">
        输出预留区（示意 · 实际限制依模型与接口而定）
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
        <path d="M426 325H474Q482 325 482 333V428Q482 436 490 436H536"
              :class="step === 2 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 2 ? blueTip : tip})`"/>
        <rect x="444" y="366" width="70" height="26" rx="13" fill="#FFFFFF" :stroke="step === 2 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.2"/>
        <text x="479" y="384" text-anchor="middle" style="font-size:17px" :class="step === 2 ? 'accent heavy' : 'hint'">送入</text>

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
        <text x="560" y="462" style="font-size:23.5px" :class="{ 'accent heavy': step === 2 }">小周检查设备，时间还没定。</text>

        <!-- Bottom conclusion -->
        <text v-if="step === 1" x="64" y="642" class="hint heavy" style="font-size:23.5px">
          假设记录 B 已补充日期；本轮推理仅可依据右侧实际送入的消息集合。
        </text>
        <text v-else x="64" y="642" class="accent heavy" style="font-size:24.5px">
          假设记录 B 未选入本轮实际上下文，小周期限仍须输出“未明确”。
        </text>
        <text x="64" y="680" class="source" style="font-size:18.5px">
          教学情景示意（非独立实测）：记录 B 系本轮未选入，不等同于因窗口容量超限被截断。
        </text>
      </g>

      <!-- ========== CASE 2 (STEP 3): LIBRARY ASSISTANT & DIFY CONTEXT REFERENCE ========== -->
      <g v-else>
        <!-- Left Resource 1: Retrieval result bound to Dify Context -->
        <rect x="84" y="254" width="342" height="148" rx="10" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
        <image href="/art/p39-rag.png" x="100" y="268" width="46" height="42" preserveAspectRatio="xMidYMid meet"/>
        <text x="156" y="298" class="accent heavy" style="font-size:22px">借阅指南检索结果</text>
        <rect x="102" y="324" width="306" height="34" rx="7" fill="#FFFFFF" stroke="var(--blue)" stroke-width="1.4"/>
        <text x="255" y="347" text-anchor="middle" class="accent heavy" style="font-size:18.5px">绑定至节点 Context 字段</text>
        <text x="104" y="386" class="accent" style="font-size:17.5px">配置槽本身不是独立 API 消息角色</text>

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
        <text x="578" y="335" class="accent" style="font-size:17px">提示模板引用 Context（合入系统消息）</text>
        <text x="578" y="359" class="accent heavy" style="font-size:20.5px">在“我的借阅”中选择“申请续借”。</text>

        <!-- Right Message Block 2: History message group (not standalone standard role) -->
        <rect x="542" y="396" width="652" height="48" rx="8" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4" stroke-dasharray="5 3"/>
        <rect x="560" y="407" width="90" height="26" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="3 2"/>
        <text x="605" y="425" text-anchor="middle" class="hint heavy" style="font-size:15.5px">历史分组</text>
        <text x="664" y="427" style="font-size:18.5px">前轮消息（user/assistant）：普通图书，未到期且无人预约。</text>

        <!-- Right Message Block 3: user -->
        <rect x="542" y="454" width="652" height="48" rx="8" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
        <rect x="560" y="465" width="90" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.1"/>
        <text x="605" y="483" text-anchor="middle" class="ctx-role">user</text>
        <text x="664" y="485" style="font-size:21px">我在哪里续借？</text>

        <!-- Connecting arrows rendered ABOVE right blocks so arrowheads remain 100% crisp and visible -->
        <path d="M426 341H556" class="emphasis" :marker-end="`url(#${blueTip})`"/>
        <rect x="442" y="309" width="82" height="24" rx="12" fill="#FFFFFF"/>
        <text x="483" y="326" text-anchor="middle" class="accent heavy" style="font-size:17px">模板引用</text>

        <path d="M426 482H474Q482 482 482 474V430Q482 422 490 422H538" class="line" :marker-end="`url(#${tip})`"/>

        <!-- Bottom conclusion & literature boundary -->
        <text x="64" y="638" class="heavy" style="font-size:23.5px">
          节点 Context 经模板引用后合入现有消息，不新增标准角色（依据配置示意节选）。
        </text>
        <text x="64" y="678" class="source" style="font-size:19px">
          长上下文中的干扰信息与位置效应可能影响利用效果（文献一般提醒，独立于本机实测）。
        </text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .ctx-role { font: 650 17.5px Consolas, monospace; fill: #485568; }
</style>
