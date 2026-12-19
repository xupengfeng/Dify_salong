<script setup>
import { useSlideContext } from '@slidev/client'
import { useId } from 'vue'

const { $clicks: step } = useSlideContext()
const tip = 'course-map-' + useId()

const modules = [
  {
    title: '模型与上下文',
    l1: 'Token 概率 · Prompt',
    l2: '上下文与会话记忆',
    art: '/art/p39-llm.png',
    x: 104,
  },
  {
    title: '知识检索 RAG',
    l1: '治理分段 · 混合重排',
    l2: '库内/节点双层筛选',
    art: '/art/p39-rag.png',
    x: 372,
  },
  {
    title: '外部工具接入',
    l1: 'API / 插件 / MCP',
    l2: '参数解析与鉴权边界',
    art: '/art/p39-tools.png',
    x: 640,
  },
  {
    title: '执行决策方式',
    l1: '确定分支 · 分类路由',
    l2: '动态反馈与 Agent',
    art: '/art/p39-decision.png',
    x: 908,
  },
]

const loopSteps = [
  {
    badge: '① 单次运行追踪',
    l1: '沿数据流定位最早失真环节',
    l2: '区分边界拦截与 401 等故障',
    x: 112,
    cx: 266,
  },
  {
    badge: '② 成组测试评价',
    l1: '正反与边界用例核验三维度',
    l2: '限定在指定测试范围内评价',
    x: 486,
    cx: 640,
  },
  {
    badge: '③ 工程迭代交接',
    l1: '先修上游再按验证状态复测',
    l2: '跨环境重绑资源与权限复核',
    x: 860,
    cx: 1014,
  },
]
</script>

<template>
  <p class="scope">全课知识关系示意 · 非 Dify 内部架构</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="横向主轴为业务需求与边界到 Dify 应用编排再到可核验结果，下方按需装配四类能力模块，底部以追踪评价交接形成反馈闭环">
    <title>全课 AI 应用开发知识体系与工程闭环</title>
    <desc>课程知识关系示意（非 Dify 内部架构）：横向主轴呈现需求与边界、Dify 应用编排与可核验结果；主轴下方以辐射虚线按需装配模型、RAG、工具与决策四类非串联能力；底部反馈闭环将结果核验回传至设计与编排。</desc>
    <defs>
      <marker v-for="(fill, i) in ['#141923', '#66758A', '#0033FF']" :id="tip + i" :key="i" markerUnits="userSpaceOnUse"
              markerWidth="11" markerHeight="10" refX="10" refY="5" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" :fill="fill"/>
      </marker>
    </defs>

    <!-- Lead statement -->
    <text x="64" y="176" class="heavy" style="font-size:24px">
      {{ step === 0 ? '从业务目标与权限出发，经应用编排按需装配四类能力，产出可核验结果。' : '以结果核验、运行追踪与成组评价形成回传设计与编排的持续迭代闭环。' }}
    </text>

    <!-- ==================== TIER 1: PRIMARY HORIZONTAL SPINE ==================== -->
    <!-- Spine 1: Requirements & Scope (w=312, symmetric with Spine 3 around cx=640) -->
    <g>
      <rect x="64" y="202" width="312" height="122" rx="10" fill="var(--paper)" stroke="#B8C4D4" stroke-width="1.6"/>
      <rect x="64" y="216" width="4.5" height="94" rx="2.25" fill="#141923"/>
      <image href="/art/p39-scope.png" x="80" y="218" width="76" height="88" preserveAspectRatio="xMidYMid meet"/>
      <text x="168" y="239" class="heavy" style="font-size:21px">需求与边界</text>
      <text x="168" y="271" class="hint" style="font-size:17px">交付承诺 · 数据权限</text>
      <text x="168" y="299" class="hint" style="font-size:17px">先写正反验收用例</text>
    </g>

    <!-- Spine Arrow 1 -> 2 -->
    <path d="M380 263H418" stroke="#141923" stroke-width="2.6" fill="none" :marker-end="`url(#${tip}0)`"/>

    <!-- Spine 2: Dify Orchestration Hub (x=422..858, exact center cx=640) -->
    <g>
      <rect x="422" y="196" width="436" height="134" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
      <image href="/art/p39-orchestrate.png" x="438" y="217" width="128" height="90" preserveAspectRatio="xMidYMid meet"/>
      <text x="580" y="236" class="heavy accent" style="font-size:22px">Dify 应用编排</text>
      <text x="580" y="268" class="heavy" style="font-size:18px">Workflow / Chatflow</text>
      <text x="580" y="298" class="hint" style="font-size:17px">控制流 · 变量数据流 · 资源治理</text>
    </g>

    <!-- Spine Arrow 2 -> 3 -->
    <path d="M862 263H900" stroke="#141923" stroke-width="2.6" fill="none" :marker-end="`url(#${tip}0)`"/>

    <!-- Spine 3: Verifiable Outcomes (x=904..1216, w=312, symmetric with Spine 1) -->
    <g>
      <rect x="904" y="202" width="312" height="122" rx="10"
            :fill="step === 1 ? 'var(--tint)' : 'var(--paper)'"
            :stroke="step === 1 ? 'var(--blue)' : '#B8C4D4'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <rect v-if="step === 0" x="1211.5" y="216" width="4.5" height="94" rx="2.25" fill="#141923"/>
      <image href="/art/p39-evidence.png" x="914" y="220" width="70" height="84" preserveAspectRatio="xMidYMid meet"/>
      <text x="994" y="233" class="heavy" :class="{ accent: step === 1 }" style="font-size:21px">可核验结果</text>
      <text x="994" y="261" style="font-size:17px"><tspan class="heavy">规则说明</tspan>　查原文条件</text>
      <text x="994" y="286" style="font-size:17px"><tspan class="heavy">实时查询</tspan>　核指定时点</text>
      <text x="994" y="311" style="font-size:17px"><tspan class="heavy">业务写入</tspan>　确认＋回执</text>
    </g>

    <!-- ==================== RADIAL PLUG-IN BUS (CENTERED AT cx=640) ==================== -->
    <g>
      <path d="M640 330V364" stroke="#66758A" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      <path d="M238 364H1042" stroke="#66758A" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      <path v-for="cx in [238, 506, 774, 1042]" :key="cx" :d="`M${cx} 364V386`"
            stroke="#66758A" stroke-width="2" stroke-dasharray="5 4" fill="none" :marker-end="`url(#${tip}1)`"/>
      <rect x="482" y="350" width="316" height="26" rx="13" fill="var(--paper)" stroke="#CFD7E2" stroke-width="1.2"/>
      <text x="640" y="368" text-anchor="middle" class="hint" style="font-size:15.5px; font-weight:600">
        按需装配的能力模块（非必经串联）
      </text>
    </g>

    <!-- ==================== TIER 2: COMPOSABLE CAPABILITY DOCK ==================== -->
    <g>
      <rect x="104" y="388" width="1072" height="110" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
      <line v-for="dx in [372, 640, 908]" :key="dx" :x1="dx" y1="402" :x2="dx" y2="484" stroke="#DCE3EE" stroke-width="1.4"/>

      <g v-for="m in modules" :key="m.title">
        <image :href="m.art" :x="m.x + 12" y="408" width="74" height="68" preserveAspectRatio="xMidYMid meet"/>
        <text :x="m.x + 94" y="427" class="heavy" style="font-size:19px">{{ m.title }}</text>
        <text :x="m.x + 94" y="455" class="hint" style="font-size:16px">{{ m.l1 }}</text>
        <text :x="m.x + 94" y="479" class="hint" style="font-size:16px">{{ m.l2 }}</text>
      </g>
    </g>

    <!-- ==================== TIER 3 (STEP 0): MINIMUM-NECESSARY PRINCIPLE ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="528" width="5" height="80" rx="2.5" fill="var(--blue)"/>
      <text x="86" y="556" style="font-size:22px">
        <tspan class="heavy">最小必要组合：</tspan>短文档未必建 RAG，结构化查询未必用 LLM，固定工具调用未必选 Agent。
      </text>
      <text x="86" y="596" class="hint" style="font-size:20px">
        借阅助手示例：指南支持“在哪里申请续借”（规则说明），无权承诺“已替你续借成功”（需写权限与回执）。
      </text>
      <text x="64" y="672" class="heavy" style="font-size:24px">以业务权限及验收要求确定最小必要技术组合。</text>
    </g>

    <!-- ==================== TIER 3 (STEP 1): ENGINEERING FEEDBACK CLOSED LOOP ==================== -->
    <g v-else>
      <!-- Continuous outer return path: Outcomes -> bottom feedback channel -> Scope & Orchestration -->
      <path d="M1198 324V514Q1198 528 1184 528H96Q82 528 82 514V328"
            stroke="var(--blue)" stroke-width="3" fill="none" :marker-end="`url(#${tip}2)`"/>
      <!-- Secondary branch into Dify Orchestration (clear corridor at y=346, straight 11px vertical arrow tail) -->
      <path d="M82 356Q82 346 92 346H448Q454 346 454 340V331"
            stroke="var(--blue)" stroke-width="2.4" fill="none" :marker-end="`url(#${tip}2)`"/>
      <!-- Subtle loop direction label near return entry -->
      <rect x="118" y="333" width="164" height="24" rx="12" fill="var(--paper)"/>
      <text x="200" y="350" text-anchor="middle" class="accent heavy" style="font-size:15.5px">反馈至设计与编排</text>

      <!-- Three milestone pills seated on the feedback rail + clean descriptions below -->
      <g v-for="s in loopSteps" :key="s.badge">
        <rect :x="s.cx - 88" y="513" width="176" height="30" rx="15" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.6"/>
        <text :x="s.cx" y="534" text-anchor="middle" class="accent heavy" style="font-size:17.5px">{{ s.badge }}</text>
        <text :x="s.cx" y="577" text-anchor="middle" style="font-size:18px">{{ s.l1 }}</text>
        <text :x="s.cx" y="605" text-anchor="middle" class="hint" style="font-size:17.5px">{{ s.l2 }}</text>
      </g>

      <text x="64" y="672" class="heavy" style="font-size:23.5px">先定交付承诺与验收证据（规则查原文、写入核回执），再组合最小必要的技术能力。</text>
    </g>
  </svg>
</template>
