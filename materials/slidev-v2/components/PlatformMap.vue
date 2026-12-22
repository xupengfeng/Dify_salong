<script setup>
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const govItems = [
  '工作区与权限',
  '模型与凭据配置',
  '预览与调试',
  '发布与版本',
  '运行日志与追踪',
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="Dify 平台分层架构、逻辑职责边界、三类按需资源及右侧贯穿式管理与运行治理">
    <title>Dify 平台总体能力架构</title>
    <desc>上方为平台外的网页用户与调用方系统；中间为 Dify 逻辑职责边界，内部依次为应用入口、应用编排与执行、三类按需调用资源（模型接入、知识库、工具与插件），右侧管理与运行以贯穿式治理关系覆盖全周期而非请求末端节点；下方边界外为模型服务与外部业务系统。</desc>

    <!-- ==================== EXTERNAL TOP ROW: CALLERS (OUTSIDE PLATFORM BOUNDARY) ==================== -->
    <g>
      <text x="64" y="180" class="hint" style="font-size:20px">外部调用方</text>

      <!-- Caller 1: 网页用户 -->
      <rect x="256" y="152" width="212" height="40" rx="20"
            :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 0 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 0 ? 2 : 1.5"/>
      <text x="362" y="179" text-anchor="middle" style="font-size:22px"
            :class="step === 0 ? 'accent heavy' : 'heavy'">网页用户</text>

      <!-- Caller 2: 调用方系统 -->
      <rect x="596" y="152" width="212" height="40" rx="20"
            :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 0 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 0 ? 2 : 1.5"/>
      <text x="702" y="179" text-anchor="middle" style="font-size:22px"
            :class="step === 0 ? 'accent heavy' : 'heavy'">调用方系统</text>
    </g>

    <!-- ==================== PLATFORM LOGICAL BOUNDARY (D08 p.5 + R13 CONTAINMENT) ==================== -->
    <g>
      <!-- Keep the platform boundary out of the four external connection lanes. -->
      <path d="M346 212H76Q64 212 64 224V592Q64 604 76 604H288
               M312 604H752 M776 604H1204Q1216 604 1216 592V224Q1216 212 1204 212H718 M686 212H378"
            fill="none" stroke="var(--line)" stroke-width="1.8"/>
      <!-- Clean top-left boundary title tab -->
      <rect x="82" y="198" width="206" height="28" rx="6" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <text x="185" y="218" text-anchor="middle" class="heavy" style="font-size:19px">Dify 逻辑职责边界</text>

      <!-- Short rules divide the captions only, leaving every arrow on clear paper. -->
      <path d="M84 297H176 M84 415H176" class="fine"/>

      <!-- Left layer role captions -->
      <text x="86" y="268" class="hint heavy" style="font-size:20px">应用入口</text>
      <text x="86" y="362" class="hint heavy" style="font-size:20px">编排执行</text>
      <text x="86" y="492" class="hint heavy" style="font-size:20px">按需资源</text>
    </g>

    <!-- ==================== LAYER 1: APPLICATION ENTRY POINTS ==================== -->
    <g>
      <!-- Arrows: Callers -> Entries (crossing top boundary) -->
      <FlowArrow v-for="x in [362, 702]" :key="'entry-' + x" :points="[[x, 198], [x, 231]]"
                 kind="outline" :head="13" :weight="2" :color="step === 0 ? 'var(--blue)' : 'var(--line)'"/>

      <!-- Web App entry card -->
      <rect x="256" y="238" width="212" height="46" rx="8"
            :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 0 ? 'var(--blue)' : '#94A3B8'"
            :stroke-width="step === 0 ? 2 : 1.5"/>
      <text x="362" y="269" text-anchor="middle" style="font-size:24px"
            :class="step === 0 ? 'accent heavy' : 'heavy'">Web App</text>

      <!-- App API entry card -->
      <rect x="596" y="238" width="212" height="46" rx="8"
            :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 0 ? 'var(--blue)' : '#94A3B8'"
            :stroke-width="step === 0 ? 2 : 1.5"/>
      <text x="702" y="269" text-anchor="middle" style="font-size:24px"
            :class="step === 0 ? 'accent heavy' : 'heavy'">应用 API</text>

      <!-- Arrows: Entries -> Orchestration Hub -->
      <FlowArrow v-for="x in [362, 702]" :key="'hub-' + x" :points="[[x, 289], [x, 308]]"
                 kind="block" :head="11" :color="step === 0 ? 'var(--blue)' : 'var(--line)'"/>
    </g>

    <!-- ==================== LAYER 2: ORCHESTRATION & EXECUTION HUB ==================== -->
    <g>
      <rect x="194" y="313" width="676" height="88" rx="10"
            :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step === 0 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 0 ? 2.4 : 1.8"/>
      <image href="/art/p39-orchestrate.png" x="216" y="323" width="84" height="68" preserveAspectRatio="xMidYMid meet"/>
      <text x="320" y="350" style="font-size:26px" class="heavy" :class="{ accent: step === 0 }">应用编排与执行</text>
      <text x="320" y="384" style="font-size:21px" class="hint">组织节点、变量与分支，按需使用 Agent 能力</text>
    </g>

    <!-- ==================== LAYER 3: ON-DEMAND CAPABILITY RESOURCES ==================== -->
    <g>
      <!-- Dispatch arrows from Orchestration Hub -> 3 Resources -->
      <FlowArrow v-for="x in [300, 532, 764]" :key="x" :points="[[x, 407], [x, 429]]"
                 kind="block" :head="12" :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>

      <!-- Resource 1: 模型接入 (x=194..406, cx=300) -->
      <rect x="194" y="435" width="212" height="106" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 1 ? 'var(--blue)' : '#94A3B8'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <image href="/art/p39-llm.png" x="206" y="451" width="52" height="44" preserveAspectRatio="xMidYMid meet"/>
      <text x="266" y="481" style="font-size:24px" class="heavy" :class="{ accent: step === 1 }">模型接入</text>
      <text x="300" y="522" text-anchor="middle" class="hint" style="font-size:19.5px">LLM / 向量 / 重排</text>

      <!-- Resource 2: 知识库 (x=426..638, cx=532) -->
      <rect x="426" y="435" width="212" height="106" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 1 ? 'var(--blue)' : '#94A3B8'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <image href="/art/p39-rag.png" x="442" y="449" width="50" height="46" preserveAspectRatio="xMidYMid meet"/>
      <text x="502" y="481" style="font-size:24px" class="heavy" :class="{ accent: step === 1 }">知识库</text>
      <text x="532" y="522" text-anchor="middle" class="hint" style="font-size:19.5px">分段、索引与检索</text>

      <!-- Resource 3: 工具与插件 (x=658..870, cx=764) -->
      <rect x="658" y="435" width="212" height="106" rx="10"
            :fill="step === 1 ? 'var(--tint)' : '#FFFFFF'"
            :stroke="step === 1 ? 'var(--blue)' : '#94A3B8'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <image href="/art/p39-tools.png" x="668" y="451" width="50" height="44" preserveAspectRatio="xMidYMid meet"/>
      <text x="724" y="481" style="font-size:24px" class="heavy" :class="{ accent: step === 1 }">工具与插件</text>
      <text x="764" y="522" text-anchor="middle" class="hint" style="font-size:19.5px">API / 插件 / MCP</text>

      <!-- K01 Conditional Vector-Index Dependency Cue (知识库 -> 模型接入, strictly inside x=350..740 clear corridor) -->
      <FlowArrow :points="[[532, 545], [532, 565], [357, 565], [357, 547]]" dash="5 4"
                 :head="10" :weight="2" :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>
      <text x="492" y="591" text-anchor="middle" style="font-size:18px" :class="step === 1 ? 'accent heavy' : 'source'">
        向量索引与向量检索依赖向量模型
      </text>
    </g>

    <!-- ==================== RIGHT CROSS-CUTTING GOVERNANCE BAND (NO REQUEST ARROWS IN) ==================== -->
    <g>
      <!-- Spanning left architectural bracket showing governance cuts across all 3 tiers -->
      <path d="M926 238H910V578H926"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 3.5 : 2.4" fill="none"/>

      <!-- Governance vertical container (widened for generous right padding) -->
      <rect x="932" y="232" width="268" height="350" rx="10"
            :fill="step >= 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 2 ? 'var(--blue)' : '#CFD7E2'"
            :stroke-width="step >= 2 ? 2.2 : 1.5"/>

      <text x="954" y="268" class="heavy" :class="{ accent: step >= 2 }" style="font-size:25px">全周期管理</text>
      <line x1="954" y1="299" x2="1178" y2="299" :stroke="step >= 2 ? '#93B4FF' : '#DCE3EE'" stroke-width="1.4"/>

      <g v-for="(item, idx) in govItems" :key="item">
        <circle cx="962" :cy="334 + idx * 52" r="4" :fill="step >= 2 ? 'var(--blue)' : '#66758A'"/>
        <text x="978" :y="341 + idx * 52" style="font-size:22px" class="heavy">{{ item }}</text>
      </g>
    </g>

    <!-- ==================== EXTERNAL BOTTOM ROW: EXTERNAL PROVIDERS (OUTSIDE PLATFORM BOUNDARY) ==================== -->
    <g>
      <text x="64" y="664" class="hint" style="font-size:20px">外部服务方</text>

      <!-- Cross-boundary arrows downward into external services -->
      <FlowArrow v-for="x in [300, 764]" :key="x" :points="[[x, 547], [x, 627]]"
                 :weight="step === 1 ? 3.5 : 2.5" :head="14" :color="step === 1 ? 'var(--blue)' : 'var(--line)'"/>

      <!-- External Provider 1: 模型服务 -->
      <rect x="194" y="634" width="212" height="42" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="300" y="662" text-anchor="middle" style="font-size:22px" class="heavy">模型服务</text>

      <!-- External Provider 2: 外部业务系统 -->
      <rect x="658" y="634" width="212" height="42" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="764" y="662" text-anchor="middle" style="font-size:22px" class="heavy">外部业务系统</text>

      <text x="426" y="662" class="hint" style="font-size:18px">可本地或云端部署</text>
    </g>
  </svg>
</template>
