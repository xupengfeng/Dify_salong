<script setup>
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const resources = [
  { name: '模型', art: '/art/p39-llm.png', prep: '供应商与凭据', use: '节点选 LLM / 向量 / 重排' },
  { name: '知识', art: '/art/p39-rag.png', prep: '分段与索引就绪', use: '检索节点绑定知识库' },
  { name: '工具', art: '/art/p39-tools.png', prep: 'API / 插件 / MCP', use: '工具节点或 Agent 选用' },
]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="上部展示工作区资源准备、实机模型列表局部与应用节点绑定；下部展示以 Dify 应用为中心的三类运行接口请求方向与独立授权域">
    <title>资源接入与三类接口授权域</title>
    <desc v-if="step === 0">上部为实机模型列表局部与资源准备绑定；下部为接口关系示意（未接真实日历），工作区准备、节点绑定与运行期权限分层核验。</desc>
    <desc v-else-if="step === 1">接口关系示意（未接真实日历）：外部调用方校园门户持应用密钥经应用 API 请求 Dify 应用，不自动授予画布编辑权或工作区模型凭据。</desc>
    <desc v-else>接口关系示意（未接真实日历）：三类逻辑授权域分别核验，一类授权不自动授予另一类权限，不宣称为物理隔离或绝对安全保证。</desc>

    <!-- ==================== UPPER ZONE: DEV-TIME CONFIG & NODE BINDING ==================== -->
    <g>
      <text x="64" y="174" class="heavy" style="font-size:24px">工作区准备哪些资源，节点如何使用？</text>

      <!-- Left: Real Dify model list screenshot (intact, strictly proportional) -->
      <rect x="64" y="192" width="468" height="202" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
      <text x="78" y="214" class="source" style="font-size:17.5px">Dify 工作区模型列表（实机节选）</text>
      <svg x="74" y="222" width="448" height="164" viewBox="32 105 332 122" overflow="hidden">
        <image href="/evidence/models.jpg" width="606" height="240"/>
      </svg>

      <!-- Right: Structured Resource -> Prep -> Node Binding Flow Table -->
      <rect x="556" y="192" width="660" height="202" rx="10"
            :fill="step === 0 ? '#FFFFFF' : '#F8FAFC'"
            :stroke="step === 0 ? '#94A3B8' : '#CFD7E2'" stroke-width="1.5"/>

      <!-- Table headers -->
      <text x="578" y="220" class="hint heavy" style="font-size:19px">资源</text>
      <text x="698" y="220" class="hint heavy" style="font-size:19px">工作区准备</text>
      <text x="936" y="220" class="hint heavy" style="font-size:19px">应用节点绑定</text>
      <line x1="574" y1="232" x2="1198" y2="232" stroke="#DCE3EE" stroke-width="1.5"/>

      <g v-for="(r, i) in resources" :key="r.name" :transform="`translate(0 ${268 + i * 52})`">
        <line v-if="i > 0" x1="574" y1="-26" x2="1198" y2="-26" stroke="#EDF2F7" stroke-width="1.2"/>
        <image :href="r.art" x="576" y="-20" width="38" height="34" preserveAspectRatio="xMidYMid meet"/>
        <text x="622" y="5" class="heavy" style="font-size:21.5px">{{ r.name }}</text>
        <text x="698" y="5" style="font-size:20.5px">{{ r.prep }}</text>
        <!-- Crisp prep -> binding directional arrow -->
        <FlowArrow :points="[[894, -2], [910, -2]]" kind="chevron" :head="10"
                   :color="step === 0 ? 'var(--blue)' : 'var(--line)'"/>
        <text x="936" y="5" style="font-size:20.5px" :class="{ heavy: step === 0 }">{{ r.use }}</text>
      </g>
    </g>

    <!-- ==================== HORIZONTAL ARCHITECTURAL DIVIDER ==================== -->
    <line x1="64" y1="414" x2="1216" y2="414" stroke="#CFD7E2" stroke-width="1.6" stroke-dasharray="6 5"/>

    <!-- ==================== LOWER ZONE: RUNTIME INTERFACES & 3 INDEPENDENT AUTH DOMAINS ==================== -->
    <g>
      <text x="64" y="453" class="heavy" style="font-size:24px">谁发起请求，用哪类凭据？</text>

      <!-- Left External Caller Card: 校园门户 -->
      <rect x="64" y="494" width="184" height="96" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <text x="156" y="538" text-anchor="middle" style="font-size:24px"
            :class="step === 1 ? 'accent heavy' : 'heavy'">校园门户</text>
      <text x="156" y="569" text-anchor="middle" class="hint" style="font-size:18.5px">外部调用方系统</text>

      <!-- Center Runtime Hub: Dify 应用 -->
      <rect x="514" y="484" width="196" height="116" rx="12"
            :fill="step >= 1 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step >= 1 ? 'var(--blue)' : '#141923'"
            :stroke-width="step >= 1 ? 2.4 : 2"/>
      <image href="/art/p39-orchestrate.png" x="580" y="493" width="64" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="612" y="566" text-anchor="middle" style="font-size:25px"
            :class="step >= 1 ? 'accent heavy' : 'heavy'">Dify 应用</text>
      <text x="612" y="590" text-anchor="middle" class="hint" style="font-size:17.5px">已发布应用（示意）</text>

      <!-- Right Target 1: 模型服务 -->
      <rect x="1032" y="472" width="184" height="64" rx="10"
            :fill="step >= 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 2.2 : 1.6"/>
      <text x="1124" y="502" text-anchor="middle" style="font-size:23px"
            :class="step >= 2 ? 'accent heavy' : 'heavy'">模型服务</text>
      <text x="1124" y="525" text-anchor="middle" class="hint" style="font-size:17.5px">LLM / 向量 / 重排</text>

      <!-- Right Target 2: 日历服务 -->
      <rect x="1032" y="556" width="184" height="64" rx="10"
            :fill="step >= 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 2.2 : 1.6"/>
      <text x="1124" y="586" text-anchor="middle" style="font-size:23px"
            :class="step >= 2 ? 'accent heavy' : 'heavy'">日历服务</text>
      <text x="1124" y="609" text-anchor="middle" class="hint" style="font-size:17px">示意，未接真实日历</text>

      <!-- Use the same geometry before and after each request direction is revealed. -->
      <FlowArrow v-if="step" :points="[[264, 542], [498, 542]]" kind="outline" :weight="2" :head="16"
                 :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
      <path v-else d="M264 542H498" class="fine" stroke-dasharray="6 5"/>
      <g v-if="step" text-anchor="middle">
        <text x="381" y="524" style="font-size:22px" :class="step === 1 ? 'accent heavy' : 'heavy'">应用 API</text>
        <text x="381" y="578" class="hint">应用密钥</text>
      </g>

      <g v-if="step >= 2">
        <FlowArrow :points="[[716, 522], [762, 522], [762, 504], [1024, 504]]" color="var(--blue)" :weight="3.5" :head="14"/>
        <FlowArrow :points="[[716, 562], [762, 562], [762, 588], [1024, 588]]" color="var(--blue)" :weight="3.5" :head="14"/>
      </g>
      <path v-else d="M716 522H754Q762 522 762 514V512Q762 504 770 504H1024 M716 562H754Q762 562 762 570V580Q762 588 770 588H1024"
            class="fine" stroke-dasharray="6 5"/>
      <g v-if="step >= 2" text-anchor="middle">
        <text x="895" y="490" style="font-size:22px" class="accent heavy">模型 API</text>
        <text x="895" y="534" class="hint">工作区模型凭据</text>
        <text x="895" y="574" style="font-size:22px" class="accent heavy">工具 API</text>
        <text x="895" y="618" class="hint">外部业务授权</text>
      </g>
    </g>

    <text x="64" y="674" style="font-size:24px" class="heavy">
      {{ step === 0 ? '配置资源后，还要核对节点绑定和运行权限。' : step === 1 ? '应用密钥只允许调用获准应用，不授予画布编辑权或模型凭据。' : '三类授权需要分别核验。' }}
    </text>
  </svg>
</template>
