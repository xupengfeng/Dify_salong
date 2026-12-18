<script setup>
import { useSlideContext } from '@slidev/client'
import { useId } from 'vue'

const { $clicks: step } = useSlideContext()
const tip = 'course-map-' + useId()

const modules = [
  ['模型与上下文', 'Token/概率 · Prompt 约束', '实际上下文与会话记忆', 520, 250],
  ['知识检索（RAG）', '治理分段 · 向量/全文/重排', '库内与节点双层筛选', 748, 250],
  ['外部工具接入', 'API / 插件 / MCP 职责分层', '参数解析与服务端鉴权', 520, 356],
  ['执行决策方式', '确定性分支 / 分类预设出口', '动态反馈再选 Agent 与护栏', 748, 356],
]

const loopCols = [
  ['单次运行追踪', '沿数据流定位最早失真环节；区分正常边界拦截与 401 等运行失败。', 64],
  ['成组测试评价', '用正反与边界用例，在测试范围内核验检索覆盖、适用性与忠实性。', 456],
  ['工程迭代交接', '先修上游再动下游；区分历史实测、复测与待验；跨环境重绑复测。', 848],
]
</script>

<template>
  <p class="scope">全课知识关系示意 · 非 Dify 内部架构</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="从业务请求经编排按需组合模型检索工具与决策，到可核验结果及追踪评价迭代闭环">
    <title>全课 AI 应用开发知识体系关系图</title>
    <desc>展示业务需求与权限边界、Dify 应用编排、按需组合的四类能力模块、可核验结果，以及运行追踪、成组评价与迭代闭环。</desc>
    <defs>
      <marker v-for="(fill, i) in ['var(--line)', 'var(--blue)']" :id="tip + i" :key="i" markerUnits="userSpaceOnUse"
              markerWidth="12" markerHeight="11" refX="11" refY="5.5" orient="auto">
        <path d="M0 0L12 5.5L0 11Z" :fill="fill"/>
      </marker>
    </defs>

    <text x="64" y="178" class="heavy" style="font-size:25px">
      {{ step === 0 ? '从业务目标与权限出发，经应用编排按需组合四类能力，产出可核验结果。' : '以结果核验、运行追踪与成组评价形成持续迭代闭环。' }}
    </text>

    <!-- 1. Business Request & Scope -->
    <rect x="64" y="238" width="178" height="202" rx="6" fill="var(--paper)" stroke="var(--line)" stroke-width="2"/>
    <text x="80" y="272" class="heavy" style="font-size:21px">1 · 需求与边界</text>
    <text x="80" y="306" class="hint" style="font-size:17px">明确交付承诺</text>
    <text x="80" y="338" style="font-size:17px">规则说明 vs 执行</text>
    <text x="80" y="370" style="font-size:17px">数据来源与权限</text>
    <text x="80" y="402" style="font-size:17px">先写正反验收例</text>

    <path d="M242 339H269" class="line" :marker-end="`url(#${tip}0)`"/>

    <!-- 2. Dify Orchestration & State -->
    <rect x="272" y="238" width="194" height="202" rx="6" fill="var(--tint)" stroke="var(--blue)" stroke-width="2"/>
    <text x="288" y="272" class="heavy accent" style="font-size:21px">2 · 编排与治理</text>
    <text x="288" y="306" class="hint" style="font-size:17px">Dify 平台职责</text>
    <text x="288" y="338" style="font-size:17px">Workflow / Chatflow</text>
    <text x="288" y="370" style="font-size:17px">控制流与变量数据流</text>
    <text x="288" y="402" style="font-size:17px">资源绑定 / 预览发布</text>

    <path d="M466 339H504" class="line" stroke-dasharray="6 5" :marker-end="`url(#${tip}0)`"/>

    <!-- 3. Composable Capabilities (Non-serial 2x2 container) -->
    <rect x="506" y="212" width="474" height="252" rx="8" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="7 5"/>
    <text x="743" y="236" text-anchor="middle" class="hint" style="font-size:17px">按需组合的能力模块（非必经串联流程）</text>

    <g v-for="([title, l1, l2, x, y]) in modules" :key="title">
      <rect :x="x" :y="y" width="218" height="92" rx="5" fill="var(--paper)" stroke="var(--line)" stroke-width="1.6"/>
      <text :x="x + 12" :y="y + 28" class="heavy" style="font-size:19px">{{ title }}</text>
      <text :x="x + 12" :y="y + 55" class="hint" style="font-size:15px">{{ l1 }}</text>
      <text :x="x + 12" :y="y + 78" class="hint" style="font-size:15px">{{ l2 }}</text>
    </g>

    <path d="M980 339H1008" class="line" stroke-dasharray="6 5" :marker-end="`url(#${tip}0)`"/>

    <!-- 4. Verifiable Outcomes -->
    <rect x="1012" y="238" width="204" height="202" rx="6" :fill="step === 1 ? 'var(--tint)' : 'var(--paper)'"
          :stroke="step === 1 ? 'var(--blue)' : 'var(--line)'" stroke-width="2"/>
    <text x="1028" y="272" class="heavy" :class="{ accent: step === 1 }" style="font-size:21px">3 · 可核验结果</text>
    <text x="1028" y="308" style="font-size:17px"><tspan class="heavy">规则说明</tspan>　查原文条件</text>
    <text x="1028" y="344" style="font-size:17px"><tspan class="heavy">实时查询</tspan>　核指定时点</text>
    <text x="1028" y="380" style="font-size:17px"><tspan class="heavy">业务写入</tspan>　确认＋回执</text>
    <text x="1028" y="416" class="hint" style="font-size:16px">说明入口 ≠ 业务办成</text>

    <!-- Step 0: Composable minimum-necessary note -->
    <g v-if="step === 0">
      <path d="M64 494H1216" class="fine"/>
      <text x="64" y="542" style="font-size:23px">
        <tspan class="heavy">最小必要组合：</tspan>短文档未必建 RAG，结构化查询未必用 LLM，固定工具调用未必选 Agent。
      </text>
      <text x="64" y="592" class="hint" style="font-size:21px">
        以借阅助手为例：指南支持“在哪里申请续借”（规则说明），但无权承诺“已替你续借成功”（需写权限与回执）。
      </text>
      <text x="64" y="668" class="heavy" style="font-size:24px">能力模块按业务需求装配，不靠堆叠组件替代权限与证据设计。</text>
    </g>

    <!-- Step 1: Closed-loop Tracing, Evaluation & Iteration -->
    <g v-else>
      <path d="M1114 440V492H153V443" class="emphasis" :marker-end="`url(#${tip}1)`"/>
      <rect x="440" y="476" width="400" height="30" fill="var(--paper)"/>
      <text x="640" y="497" text-anchor="middle" class="accent heavy" style="font-size:19px">4 · 运行追踪 · 成组评价 · 工程迭代闭环</text>

      <g v-for="([title, desc, x]) in loopCols" :key="title" :transform="`translate(${x} 540)`">
        <text class="heavy" style="font-size:21px">{{ title }}</text>
        <text y="34" class="hint" style="font-size:18px">{{ desc.slice(0, 18) }}</text>
        <text y="60" class="hint" style="font-size:18px">{{ desc.slice(18) }}</text>
      </g>

      <text x="64" y="668" class="heavy" style="font-size:24px">先定交付承诺与验收证据（规则查原文、写入核回执），再组合最小必要的技术能力。</text>
    </g>
  </svg>
</template>
