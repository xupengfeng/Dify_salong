<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const modules = [
  {
    title: '模型与上下文',
    terms: 'Token 概率 · Prompt · 记忆',
    art: '/art/p39-llm.png',
    x: 100,
    cx: 235,
  },
  {
    title: '知识检索 RAG',
    terms: '分段索引 · 混合重排 · 筛选',
    art: '/art/p39-rag.png',
    x: 370,
    cx: 505,
  },
  {
    title: '外部工具接入',
    terms: 'API / 插件 / MCP · 鉴权',
    art: '/art/p39-tools.png',
    x: 640,
    cx: 775,
  },
  {
    title: '执行决策方式',
    terms: '固定分支 · 路由 · Agent',
    art: '/art/p39-decision.png',
    x: 910,
    cx: 1045,
  },
]

const loopActivities = [
  {
    badge: '单次运行追踪',
    l1: '沿数据流找出最早的偏差',
    l2: '区分业务拦截和调用失败',
    cx: 264,
  },
  {
    badge: '成组测试评价',
    l1: '核对覆盖、适用性和引用',
    l2: '评价范围限于已测用例',
    cx: 640,
  },
  {
    badge: '工程迭代交接',
    l1: '修正上游后用原题复测',
    l2: '迁移后重新绑定资源并查权限',
    cx: 1016,
  },
]
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="横向主轴为业务需求与边界到 Dify 应用编排再到可核验结果，下方按需装配四类能力模块，底部以单次运行追踪、成组测试评价与工程迭代交接三类活动构成反馈闭环">
    <title>全课 AI 应用开发知识体系与工程闭环</title>
    <desc>课程知识关系示意（非 Dify 内部架构）：横向主轴呈现需求与边界、Dify 应用编排与可核验结果；主轴下方以辐射虚线按需装配模型、RAG、工具与决策四类非串联能力；底部反馈闭环由结果回到需求与编排，涵盖单次运行追踪、成组测试评价与工程迭代交接三类活动。</desc>

    <!-- Lead statement -->
    <text x="64" y="172" class="heavy" style="font-size:24px">
      {{ step === 0 ? '先想清楚要交付什么，怎样核实结果，再选择所需的能力。' : '回答借阅规则要能指出原文，确认会议室预订成功要有回执。' }}
    </text>

    <!-- ==================== TIER 1: PRIMARY HORIZONTAL SPINE ==================== -->
    <!-- Spine 1: Requirements & Scope (x=64..388, w=324, symmetric with Spine 3 around cx=640) -->
    <g>
      <rect x="64" y="192" width="324" height="122" rx="10" fill="var(--paper)" stroke="#B8C4D4" stroke-width="1.6"/>
      <rect x="64" y="206" width="4.5" height="94" rx="2.25" fill="#141923"/>
      <image href="/art/p39-scope.png" x="76" y="211" width="72" height="82" preserveAspectRatio="xMidYMid meet"/>
      <text x="158" y="234" class="heavy" style="font-size:24px">需求与边界</text>
      <text x="158" y="268" class="hint" style="font-size:19.5px">交付承诺 · 数据权限</text>
      <text x="158" y="298" class="hint" style="font-size:19.5px">先写正反验收用例</text>
    </g>

    <!-- Spine Arrow 1 -> 2 -->
    <FlowArrow :points="[[395, 253], [423, 253]]" kind="block" :head="15" color="var(--ink)"/>

    <!-- Spine 2: Dify Orchestration Hub (x=430..850, w=420, exact center cx=640) -->
    <g>
      <rect x="430" y="188" width="420" height="130" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
      <image href="/art/p39-orchestrate.png" x="444" y="211" width="114" height="82" preserveAspectRatio="xMidYMid meet"/>
      <text x="570" y="232" class="heavy accent" style="font-size:25px">Dify 应用编排</text>
      <text x="570" y="265" class="heavy" style="font-size:20px">Workflow / Chatflow</text>
      <text x="570" y="296" class="hint" style="font-size:19.5px">控制流 · 数据流 · 治理</text>
    </g>

    <!-- Spine Arrow 2 -> 3 -->
    <FlowArrow :points="[[857, 253], [885, 253]]" kind="block" :head="15" color="var(--ink)"/>

    <!-- Spine 3: Verifiable Outcomes (x=892..1216, w=324, symmetric with Spine 1) -->
    <g>
      <rect x="892" y="192" width="324" height="122" rx="10"
            :fill="step === 1 ? 'var(--tint)' : 'var(--paper)'"
            :stroke="step === 1 ? 'var(--blue)' : '#B8C4D4'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <rect v-if="step === 0" x="1211.5" y="206" width="4.5" height="94" rx="2.25" fill="#141923"/>
      <image href="/art/p39-evidence.png" x="902" y="212" width="66" height="80" preserveAspectRatio="xMidYMid meet"/>
      <text x="978" y="226" class="heavy" :class="{ accent: step === 1 }" style="font-size:24px">可核验结果</text>
      <text x="978" y="255" style="font-size:19px"><tspan class="heavy">规则说明</tspan>　核对原文</text>
      <text x="978" y="281" style="font-size:19px"><tspan class="heavy">实时查询</tspan>　核对时点</text>
      <text x="978" y="307" style="font-size:19px"><tspan class="heavy">业务写入</tspan>　确认＋回执</text>
    </g>

    <!-- ==================== RADIAL PLUG-IN BUS (CENTERED AT cx=640) ==================== -->
    <g>
      <path d="M640 322V360 M235 360H1045" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      <circle cx="640" cy="360" r="4" fill="var(--line)"/>
      <g v-for="m in modules" :key="m.title">
        <path :d="`M${m.cx} 360V379`" fill="none" stroke="var(--line)" stroke-width="2"/>
        <circle :cx="m.cx" cy="380" r="4" fill="white" stroke="var(--line)" stroke-width="2"/>
      </g>
      <text x="661" y="345" class="hint" style="font-size:18px">按需选用</text>
    </g>

    <!-- ==================== TIER 2: COMPOSABLE CAPABILITY DOCK ==================== -->
    <g>
      <rect x="100" y="386" width="1080" height="118" rx="12" fill="#F8FAFC" stroke="#CFD7E2" stroke-width="1.4"/>
      <line v-for="dx in [370, 640, 910]" :key="dx" :x1="dx" y1="400" :x2="dx" y2="490" stroke="#DCE3EE" stroke-width="1.4"/>

      <g v-for="m in modules" :key="m.title">
        <image :href="m.art" :x="m.x + 12" y="397" width="60" height="54" preserveAspectRatio="xMidYMid meet"/>
        <text :x="m.x + 80" y="433" class="heavy" style="font-size:24px">{{ m.title }}</text>
        <text :x="m.cx" y="485" text-anchor="middle" class="hint" style="font-size:19.5px">{{ m.terms }}</text>
      </g>
    </g>

    <!-- ==================== TIER 3 (STEP 0): MINIMUM-NECESSARY PRINCIPLE ==================== -->
    <g v-if="step === 0">
      <rect x="64" y="532" width="5" height="96" rx="2.5" fill="var(--blue)"/>
      <text x="86" y="560" style="font-size:23px">
        <tspan class="heavy">最小必要组合：</tspan>短文档未必建 RAG，结构化查询未必用 LLM，固定工具调用未必选 Agent。
      </text>
      <g class="hint" style="font-size:20px">
        <text x="86" y="613">借阅助手示例：指南支持</text>
        <DialogueAvatar speaker="user" x="312" y="588" :size="36"/>
        <text x="348" y="613">“在哪里申请续借”（规则说明），<tspan class="heavy" fill="#B42318">无权承诺</tspan></text>
        <DialogueAvatar speaker="assistant" x="756" y="588" :size="36"/>
        <text x="792" y="613">“已替你续借成功”（需写权限与回执）。</text>
      </g>
    </g>

    <!-- ==================== TIER 3 (STEP 1): ENGINEERING FEEDBACK CLOSED LOOP ==================== -->
    <g v-else>
      <!-- One return path branches back to scope and orchestration. The activities below are peers. -->
      <g fill="none" stroke="var(--blue)" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1198 321 C1199 374 1201 439 1198 492
                 C1196 521 1184 531 1149 532
                 C873 539 396 538 127 532
                 C92 531 81 520 80 492
                 C78 448 80 398 80 346 Q79.8 334 80 323
                 M70.5 338 Q76 331 80 323 Q84 331 90 337"
              stroke-width="3.5"/>
        <path d="M80 346 C177 343.5 319 348 430 346
                 Q455 346 455 327
                 M446.5 338 Q452 332 455 327 Q458 333 463 339"
              stroke-width="3"/>
      </g>
      <circle cx="80" cy="346" r="4.5" fill="var(--blue)"/>
      <text x="93" y="371" class="accent heavy" style="font-size:17px">修正方案</text>
      <g v-for="s in loopActivities" :key="s.badge">
        <text :x="s.cx" y="578" text-anchor="middle" class="accent heavy" style="font-size:22px">{{ s.badge }}</text>
        <text :x="s.cx" y="617" text-anchor="middle" style="font-size:20px">{{ s.l1 }}</text>
        <text :x="s.cx" y="650" text-anchor="middle" style="font-size:20px">{{ s.l2 }}</text>
      </g>
    </g>
  </svg>
</template>
