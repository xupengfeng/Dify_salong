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
      <!-- Single-line hand-drawn pen boundary preserving exact gaps for all four external connection lanes. -->
      <g fill="none" stroke="var(--line)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M346 212C256 211.2 166 212.8 76.5 212C68.2 212 64.1 216.2 64 224.2C63.1 347 64.9 470 64.1 592C64.1 599.8 68.3 603.9 76.2 604C147 604.9 218 603.2 288 604"/>
        <path d="M312 604C458 603.1 606 604.9 752 604"/>
        <path d="M776 604C918 604.8 1062 603.2 1203.8 604C1211.8 603.9 1215.9 599.8 1216 592C1216.9 469 1215.1 346 1215.9 224C1215.9 216.2 1211.7 212.1 1203.8 212C1042 211.2 880 212.8 718 212"/>
        <path d="M686 212C584 212.7 480 211.3 378 212"/>
      </g>
      <!-- Clean top-left boundary title tab with matching soft ink contour -->
      <path d="M88 198.2C152 197.6 218 198.6 282 198.1C285.8 198.1 288 200.4 288 204.2C288.4 210 287.7 215.8 288 220.2C288 223.8 285.8 226 282 226C218 226.5 152 225.6 88 226C84.2 226 82 223.8 82 220.1C81.6 214.2 82.3 208.5 82 204.1C82 200.4 84.2 198.2 88 198.2Z"
            fill="#FFFFFF" stroke="#66758A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="185" y="218" text-anchor="middle" class="heavy" style="font-size:19px">Dify 逻辑职责边界</text>

      <!-- Short rules divide the captions only, leaving every arrow on clear paper. -->
      <path d="M84 297.2C115 296.6 146 297.6 176 296.9 M84 415.2C115 414.6 146 415.6 176 414.9"
            class="fine" stroke-linecap="round"/>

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
      <!-- Hand-drawn calligraphic cross-cutting curly brace spanning all 3 tiers -->
      <path d="M924 238C911 238.5 908.5 247 908.5 262C908.5 314 909.6 355 907.8 386C907 399 902.2 405.5 894 408C902.4 410.5 907.2 417 908 430C909.6 462 908.4 503 908.6 554C908.6 569.5 911.2 577.5 924 578"
            :stroke="step >= 2 ? 'var(--blue)' : '#66758A'"
            :stroke-width="step >= 2 ? 3.3 : 2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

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
