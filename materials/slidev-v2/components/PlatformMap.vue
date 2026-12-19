<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tip = 'p04-call-' + useId()
const focus = 'p04-focus-' + useId()

const govItems = [
  '工作区与权限',
  '模型与凭据配置',
  '预览与调试',
  '发布与版本',
  '运行日志与追踪',
]
</script>

<template>
  <p class="scope">以 Workflow / Chatflow 为例</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="Dify 平台分层架构、逻辑职责边界、三类按需资源及右侧贯穿式管理与运行治理">
    <title>Dify 平台总体能力架构</title>
    <desc>上方为平台外的网页用户与调用方系统；中间为 Dify 逻辑职责边界，内部依次为应用入口、应用编排与执行、三类按需调用资源（模型接入、知识库、工具与插件），右侧管理与运行以贯穿式治理关系覆盖全周期而非请求末端节点；下方边界外为模型服务与外部业务系统。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#66758A"/>
      </marker>
      <marker :id="focus" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="11" refX="10.5" refY="5.5" orient="auto">
        <path d="M0 0.8L11.5 5.5L0 10.2Z" fill="#0033FF"/>
      </marker>
    </defs>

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
      <rect x="64" y="212" width="1152" height="370" rx="12" fill="#FFFFFF" stroke="#66758A" stroke-width="2.2"/>
      <!-- Clean top-left boundary title tab -->
      <rect x="82" y="198" width="206" height="28" rx="6" fill="#FFFFFF" stroke="#66758A" stroke-width="1.5"/>
      <text x="185" y="218" text-anchor="middle" class="heavy" style="font-size:19px">Dify 逻辑职责边界</text>

      <!-- Subtle internal layer dividers (left-center execution zone only, stopping before governance band) -->
      <line x1="84" y1="297" x2="900" y2="297" stroke="#E2E8F0" stroke-width="1.4" stroke-dasharray="5 5"/>
      <line x1="84" y1="415" x2="900" y2="415" stroke="#E2E8F0" stroke-width="1.4" stroke-dasharray="5 5"/>

      <!-- Left layer role captions -->
      <text x="86" y="268" class="hint heavy" style="font-size:20px">应用入口</text>
      <text x="86" y="362" class="hint heavy" style="font-size:20px">编排执行</text>
      <text x="86" y="492" class="hint heavy" style="font-size:20px">按需资源</text>
    </g>

    <!-- ==================== LAYER 1: APPLICATION ENTRY POINTS ==================== -->
    <g>
      <!-- Arrows: Callers -> Entries (crossing top boundary) -->
      <path d="M362 192V235" :class="step === 0 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 0 ? focus : tip})`"/>
      <path d="M702 192V235" :class="step === 0 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 0 ? focus : tip})`"/>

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
      <path d="M362 284V310" :class="step === 0 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 0 ? focus : tip})`"/>
      <path d="M702 284V310" :class="step === 0 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 0 ? focus : tip})`"/>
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
      <path v-for="rx in [300, 532, 764]" :key="'disp-' + rx" :d="`M${rx} 401V432`"
            :class="step === 1 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 1 ? focus : tip})`"/>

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
      <path d="M532 541V562Q532 569 525 569H366Q359 569 359 562V544"
            :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step === 1 ? 2.2 : 1.6" stroke-dasharray="5 4" fill="none"
            :marker-end="`url(#${step === 1 ? focus : tip})`"/>
      <rect x="403" y="554" width="288" height="24" rx="5" fill="#FFFFFF"/>
      <text x="547" y="572" text-anchor="middle" style="font-size:17.5px" :class="step === 1 ? 'accent heavy' : 'source'">
        向量索引与向量检索依赖向量模型
      </text>
    </g>

    <!-- ==================== RIGHT CROSS-CUTTING GOVERNANCE BAND (NO REQUEST ARROWS IN) ==================== -->
    <g>
      <!-- Spanning left architectural bracket showing governance cuts across all 3 tiers -->
      <path d="M926 238H910V564H926"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 3.5 : 2.4" fill="none"/>

      <!-- Governance vertical container (widened for generous right padding) -->
      <rect x="932" y="232" width="268" height="336" rx="10"
            :fill="step >= 2 ? 'var(--tint)' : '#F8FAFC'"
            :stroke="step >= 2 ? 'var(--blue)' : '#CFD7E2'"
            :stroke-width="step >= 2 ? 2.2 : 1.5"/>

      <text x="954" y="268" class="heavy" :class="{ accent: step >= 2 }" style="font-size:25px">管理与运行</text>
      <text x="954" y="297" style="font-size:17.5px" :class="step >= 2 ? 'accent' : 'source'">贯穿全周期 · 非请求末端节点</text>
      <line x1="954" y1="312" x2="1178" y2="312" :stroke="step >= 2 ? '#93B4FF' : '#DCE3EE'" stroke-width="1.4"/>

      <g v-for="(item, idx) in govItems" :key="item">
        <circle cx="962" :cy="346 + idx * 46" r="4" :fill="step >= 2 ? 'var(--blue)' : '#66758A'"/>
        <text x="978" :y="353 + idx * 46" style="font-size:22px" :class="{ 'accent heavy': step >= 2 }">{{ item }}</text>
      </g>
    </g>

    <!-- ==================== EXTERNAL BOTTOM ROW: EXTERNAL PROVIDERS (OUTSIDE PLATFORM BOUNDARY) ==================== -->
    <g>
      <text x="64" y="630" class="hint" style="font-size:20px">外部服务方</text>

      <!-- Cross-boundary arrows downward into external services -->
      <path d="M300 541V596" :class="step === 1 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 1 ? focus : tip})`"/>
      <path d="M764 541V596" :class="step === 1 ? 'emphasis' : 'line'" :marker-end="`url(#${step === 1 ? focus : tip})`"/>

      <!-- External Provider 1: 模型服务 -->
      <rect x="194" y="600" width="212" height="42" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="300" y="628" text-anchor="middle" style="font-size:22px" class="heavy">模型服务</text>

      <!-- External Provider 2: 外部业务系统 -->
      <rect x="658" y="600" width="212" height="42" rx="8" fill="#F8FAFC" stroke="#66758A" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="764" y="628" text-anchor="middle" style="font-size:22px" class="heavy">外部业务系统</text>

      <!-- Cleanly spaced external deployment note (generous horizontal clearance) -->
      <text x="532" y="628" text-anchor="middle" class="source" style="font-size:18px">本地 / 云端部署</text>
      <text x="1066" y="628" text-anchor="middle" class="source" style="font-size:18px">均位于平台逻辑边界之外</text>
    </g>

    <!-- ==================== BOTTOM TECHNICAL QUALIFIER FOOTER ==================== -->
    <text x="64" y="670" class="source" style="font-size:18px">
      箭头表调用方向（略去返回路径），框线表逻辑职责；模型服务支持本地或外部部署（固定版本经典知识库路径）。
    </text>
    <text x="64" y="695" class="source" style="font-size:18px">
      向量索引与向量检索依赖相应向量表示；经济索引或纯全文检索路径不以向量模型为必需条件。
    </text>
  </svg>
</template>
