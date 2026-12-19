<script setup>
import { useSlideContext } from '@slidev/client'
import { useId } from 'vue'

const { $clicks: step } = useSlideContext()
const tip = 'course-map-' + useId()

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
    l1: '沿数据流定位最早失真',
    l2: '区分边界拦截与 401 故障',
    cx: 264,
  },
  {
    badge: '成组测试评价',
    l1: '正反与边界核验三维度',
    l2: '限于指定测试集范围评价',
    cx: 640,
  },
  {
    badge: '工程迭代交接',
    l1: '先修上游按验证状态复测',
    l2: '跨环境重绑资源与权限复核',
    cx: 1016,
  },
]
</script>

<template>
  <p class="scope">全课知识关系示意 · 非 Dify 内部架构</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="横向主轴为业务需求与边界到 Dify 应用编排再到可核验结果，下方按需装配四类能力模块，底部以单次运行追踪、成组测试评价与工程迭代交接三类活动构成反馈闭环">
    <title>全课 AI 应用开发知识体系与工程闭环</title>
    <desc>课程知识关系示意（非 Dify 内部架构）：横向主轴呈现需求与边界、Dify 应用编排与可核验结果；主轴下方以辐射虚线按需装配模型、RAG、工具与决策四类非串联能力；底部反馈闭环由结果回到需求与编排，涵盖单次运行追踪、成组测试评价与工程迭代交接三类活动。</desc>
    <defs>
      <marker v-for="(fill, i) in ['#141923', '#66758A', '#0033FF']" :id="tip + i" :key="i" markerUnits="userSpaceOnUse"
              markerWidth="11" markerHeight="10" refX="10" refY="5" orient="auto">
        <path d="M0 0.8L11 5L0 9.2Z" :fill="fill"/>
      </marker>
    </defs>

    <!-- Lead statement -->
    <text x="64" y="172" class="heavy" style="font-size:24px">
      {{ step === 0 ? '从业务目标与权限出发，经应用编排按需装配四类能力，产出可核验结果。' : '以结果核验、运行追踪与成组评价形成回传设计与编排的持续迭代闭环。' }}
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
    <path d="M392 253H426" stroke="#141923" stroke-width="2.6" fill="none" :marker-end="`url(#${tip}0)`"/>

    <!-- Spine 2: Dify Orchestration Hub (x=430..850, w=420, exact center cx=640) -->
    <g>
      <rect x="430" y="188" width="420" height="130" rx="12" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.2"/>
      <image href="/art/p39-orchestrate.png" x="444" y="211" width="114" height="82" preserveAspectRatio="xMidYMid meet"/>
      <text x="570" y="232" class="heavy accent" style="font-size:25px">Dify 应用编排</text>
      <text x="570" y="265" class="heavy" style="font-size:20px">Workflow / Chatflow</text>
      <text x="570" y="296" class="hint" style="font-size:19.5px">控制流 · 数据流 · 治理</text>
    </g>

    <!-- Spine Arrow 2 -> 3 -->
    <path d="M854 253H888" stroke="#141923" stroke-width="2.6" fill="none" :marker-end="`url(#${tip}0)`"/>

    <!-- Spine 3: Verifiable Outcomes (x=892..1216, w=324, symmetric with Spine 1) -->
    <g>
      <rect x="892" y="192" width="324" height="122" rx="10"
            :fill="step === 1 ? 'var(--tint)' : 'var(--paper)'"
            :stroke="step === 1 ? 'var(--blue)' : '#B8C4D4'"
            :stroke-width="step === 1 ? 2.2 : 1.6"/>
      <rect v-if="step === 0" x="1211.5" y="206" width="4.5" height="94" rx="2.25" fill="#141923"/>
      <image href="/art/p39-evidence.png" x="902" y="212" width="66" height="80" preserveAspectRatio="xMidYMid meet"/>
      <text x="978" y="226" class="heavy" :class="{ accent: step === 1 }" style="font-size:24px">可核验结果</text>
      <text x="978" y="255" style="font-size:19px"><tspan class="heavy">规则说明</tspan>　查原文条件</text>
      <text x="978" y="281" style="font-size:19px"><tspan class="heavy">实时查询</tspan>　核指定时点</text>
      <text x="978" y="307" style="font-size:19px"><tspan class="heavy">业务写入</tspan>　确认＋回执</text>
    </g>

    <!-- ==================== RADIAL PLUG-IN BUS (CENTERED AT cx=640) ==================== -->
    <g>
      <path d="M640 318V360" stroke="#66758A" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      <path d="M235 360H1045" stroke="#66758A" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
      <path v-for="m in modules" :key="'drop-' + m.title" :d="`M${m.cx} 360V384`"
            stroke="#66758A" stroke-width="2" stroke-dasharray="5 4" fill="none" :marker-end="`url(#${tip}1)`"/>
      <rect x="478" y="344" width="324" height="30" rx="15" fill="var(--paper)" stroke="#CFD7E2" stroke-width="1.2"/>
      <text x="640" y="365" text-anchor="middle" class="hint" style="font-size:19px; font-weight:600">
        按需装配能力（非必经串联）
      </text>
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
      <rect x="64" y="532" width="5" height="82" rx="2.5" fill="var(--blue)"/>
      <text x="86" y="560" style="font-size:23px">
        <tspan class="heavy">最小必要组合：</tspan>短文档未必建 RAG，结构化查询未必用 LLM，固定工具调用未必选 Agent。
      </text>
      <text x="86" y="602" class="hint" style="font-size:21px">
        借阅助手示例：指南支持“在哪里申请续借”（规则说明），无权承诺“已替你续借成功”（需写权限与回执）。
      </text>
      <text x="64" y="674" class="heavy" style="font-size:24px">以业务权限及验收要求确定最小必要技术组合。</text>
    </g>

    <!-- ==================== TIER 3 (STEP 1): ENGINEERING FEEDBACK CLOSED LOOP ==================== -->
    <g v-else>
      <!-- Continuous outer return path: Outcomes (right) -> bottom feedback rail (right to left) -> Scope & Orchestration -->
      <path d="M1198 314V518Q1198 532 1184 532H94Q80 532 80 518V318"
            stroke="var(--blue)" stroke-width="3" fill="none" :marker-end="`url(#${tip}2)`"/>
      <!-- Subtle leftward direction cue on return rail (clarifies right-to-left return without imposing serial order) -->
      <path d="M1156 532H1136" stroke="var(--blue)" stroke-width="3" fill="none" :marker-end="`url(#${tip}2)`"/>
      <!-- Secondary branch into Dify Orchestration (clear corridor at y=334, straight vertical arrow tail) -->
      <path d="M80 344Q80 334 90 334H452Q460 334 460 326V321"
            stroke="var(--blue)" stroke-width="2.5" fill="none" :marker-end="`url(#${tip}2)`"/>
      <!-- Return corridor label -->
      <rect x="112" y="320" width="184" height="27" rx="13.5" fill="var(--paper)"/>
      <text x="204" y="340" text-anchor="middle" class="accent heavy" style="font-size:18.5px">反馈至设计与编排</text>

      <!-- Three unnumbered feedback activities (no fixed serial order) -->
      <g v-for="s in loopActivities" :key="s.badge">
        <rect :x="s.cx - 94" y="514" width="188" height="36" rx="18" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.8"/>
        <text :x="s.cx" y="539" text-anchor="middle" class="accent heavy" style="font-size:20px">{{ s.badge }}</text>
        <text :x="s.cx" y="584" text-anchor="middle" style="font-size:19.5px">{{ s.l1 }}</text>
        <text :x="s.cx" y="613" text-anchor="middle" class="hint" style="font-size:19px">{{ s.l2 }}</text>
      </g>

      <text x="64" y="676" class="heavy" style="font-size:24px">先定交付承诺与验收证据（规则查原文、写入核回执），再组合最小必要的技术能力。</text>
    </g>
  </svg>
</template>
