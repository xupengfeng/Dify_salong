<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tip = 'p06-request-' + useId()
const current = 'p06-current-' + useId()

const resources = [
  { name: '模型', art: '/art/p39-llm.png', prep: '供应商与凭据', use: '节点选 LLM / 向量 / 重排' },
  { name: '知识', art: '/art/p39-rag.png', prep: '分段与索引就绪', use: '检索节点绑定知识库' },
  { name: '工具', art: '/art/p39-tools.png', prep: 'API / 插件 / MCP', use: '工具节点或 Agent 选用' },
]
</script>

<template>
  <p class="scope">开发配置与运行调用分离</p>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="上部展示工作区资源准备、实机模型列表局部与应用节点绑定；下部展示以 Dify 应用为中心的三类运行接口请求方向与独立授权域">
    <title>资源接入与三类接口授权域</title>
    <desc v-if="step === 0">上部为实机模型列表局部与资源准备绑定；下部为接口关系示意（未接真实日历），工作区准备、节点绑定与运行期权限分层核验。</desc>
    <desc v-else-if="step === 1">接口关系示意（未接真实日历）：外部调用方校园门户持应用密钥经应用 API 请求 Dify 应用，不自动授予画布编辑权或工作区模型凭据。</desc>
    <desc v-else>接口关系示意（未接真实日历）：三类逻辑授权域分别核验，一类授权不自动授予另一类权限，不宣称为物理隔离或绝对安全保证。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#66758A"/>
      </marker>
      <marker :id="current" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== UPPER ZONE: DEV-TIME CONFIG & NODE BINDING ==================== -->
    <g>
      <!-- Zone badge & layered-check principle -->
      <rect x="64" y="152" width="176" height="28" rx="14"
            :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 0 ? 'var(--blue)' : '#CFD7E2'" stroke-width="1.4"/>
      <text x="152" y="172" text-anchor="middle" style="font-size:18px"
            :class="step === 0 ? 'accent heavy' : 'hint heavy'">开发配置与节点绑定</text>
      <text x="1216" y="172" text-anchor="end" class="source" style="font-size:19px">
        工作区资源准备、应用节点绑定与运行期权限须分层核验
      </text>

      <!-- Left: Real Dify model list screenshot (intact, strictly proportional) -->
      <rect x="64" y="192" width="468" height="202" rx="10" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
      <text x="78" y="214" class="source" style="font-size:17.5px">实机截图 · Dify 工作区模型列表局部</text>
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
        <path d="M886 -2H922" :stroke="step === 0 ? 'var(--blue)' : '#66758A'" stroke-width="2" fill="none"
              :marker-end="`url(#${step === 0 ? current : tip})`"/>
        <text x="936" y="5" style="font-size:20.5px" :class="{ heavy: step === 0 }">{{ r.use }}</text>
      </g>
    </g>

    <!-- ==================== HORIZONTAL ARCHITECTURAL DIVIDER ==================== -->
    <line x1="64" y1="414" x2="1216" y2="414" stroke="#CFD7E2" stroke-width="1.6" stroke-dasharray="6 5"/>

    <!-- ==================== LOWER ZONE: RUNTIME INTERFACES & 3 INDEPENDENT AUTH DOMAINS ==================== -->
    <g>
      <rect x="64" y="428" width="176" height="28" rx="14"
            :fill="step >= 1 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 1 ? 'var(--blue)' : '#CFD7E2'" stroke-width="1.4"/>
      <text x="152" y="448" text-anchor="middle" style="font-size:18px"
            :class="step >= 1 ? 'accent heavy' : 'hint heavy'">运行期接口与授权</text>
      <text x="250" y="449" class="heavy" style="font-size:22px">三类接口请求方向与逻辑授权域</text>
      <rect x="590" y="428" width="246" height="28" rx="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3"/>
      <text x="713" y="448" text-anchor="middle" class="hint heavy" style="font-size:17px">接口关系示意 · 未接真实日历</text>
      <text x="1216" y="448" text-anchor="end" class="source" style="font-size:18px">
        箭头表请求发起方向（与执行时序无关）
      </text>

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
      <text x="1124" y="609" text-anchor="middle" class="hint" style="font-size:17px">外部业务系统（示意）</text>

      <!-- Step 0 neutral open-question cues (VS01: strictly symmetric, zero direction spoiler) -->
      <g v-if="step === 0">
        <path d="M256 542H506" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
        <path d="M718 522H764Q772 522 772 514V512Q772 504 780 504H1024" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
        <path d="M718 562H764Q772 562 772 570V580Q772 588 780 588H1024" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
      </g>

      <!-- Step >= 1: Auth Domain 1 — 应用 API (External Caller -> Dify App) -->
      <g v-else>
        <path d="M250 542H509"
              :class="step === 1 ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === 1 ? current : tip})`"/>
        <text x="381" y="524" text-anchor="middle" style="font-size:22px"
              :class="step === 1 ? 'accent heavy' : 'heavy'">应用 API</text>

        <!-- Auth Domain 1 badge -->
        <rect x="258" y="556" width="246" height="48" rx="8"
              :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'"
              :stroke-width="step === 1 ? 1.8 : 1.2" stroke-dasharray="4 3"/>
        <text x="381" y="577" text-anchor="middle" style="font-size:17px"
              :class="step === 1 ? 'accent heavy' : 'hint heavy'">授权域 1 · 应用密钥</text>
        <text x="381" y="597" text-anchor="middle" class="source" style="font-size:16.5px">调用方身份（不授予模型凭据）</text>
      </g>

      <!-- Step >= 2: Auth Domains 2 & 3 — 模型 API & 工具 API (independent outgoing fan-out) -->
      <g v-if="step >= 2">
        <!-- Upper outgoing branch -> 模型服务 -->
        <path d="M710 520H750Q758 520 758 512V510Q758 502 766 502H1027"
              class="emphasis" :marker-end="`url(#${current})`"/>
        <text x="892" y="489" text-anchor="middle" style="font-size:22px" class="accent heavy">模型 API</text>
        <rect x="780" y="510" width="224" height="30" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="892" y="531" text-anchor="middle" style="font-size:17.5px" class="accent heavy">授权域 2 · 工作区模型凭据</text>

        <!-- Lower outgoing branch -> 日历服务 -->
        <path d="M710 564H750Q758 564 758 572V580Q758 588 766 588H1027"
              class="emphasis" :marker-end="`url(#${current})`"/>
        <text x="892" y="576" text-anchor="middle" style="font-size:22px" class="accent heavy">工具 API</text>
        <rect x="780" y="596" width="224" height="30" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="892" y="617" text-anchor="middle" style="font-size:17.5px" class="accent heavy">授权域 3 · 外部业务授权</text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION LINE ==================== -->
    <line x1="64" y1="644" x2="1216" y2="644" stroke="#E2E8F0" stroke-width="1.4"/>
    <text v-if="step === 0" x="64" y="682" style="font-size:22.5px" class="heavy">
      资源准备、节点绑定与运行期三类授权分属不同环节，须逐层分别核验（下部为接口关系示意）。
    </text>
    <text v-else-if="step === 1" x="64" y="682" style="font-size:22.5px" class="heavy">
      调用方凭应用密钥访问获准应用，不自动授予画布编辑权或工作区模型凭据（逻辑授权须分别核验）。
    </text>
    <text v-else x="64" y="682" style="font-size:22.5px" class="heavy">
      三类逻辑授权域须分别核验：一类授权不自动授予另一类权限（不等同于物理隔离或绝对安全保证）。
    </text>
  </svg>
</template>
