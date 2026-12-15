<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tip = 'p04-call-' + useId()
const focus = 'p04-focus-' + useId()
</script>

<template>
  <p class="scope">以 Workflow / Chatflow 为例</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="Dify 逻辑职责边界与调用方向">
    <title>Dify 平台的入口、编排和资源</title>
    <desc>网页和 API 接收请求，应用按需调用模型、知识库和工具。管理与运行贯穿各层。模型服务可以在本地或供应商侧部署。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="11" refY="6.5" orient="auto"><path d="M0 0L12 6.5L0 13Z" fill="#66758a"/></marker>
      <marker :id="focus" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="11" refY="6.5" orient="auto"><path d="M0 0L12 6.5L0 13Z" fill="#0033ff"/></marker>
    </defs>
    <g>
      <path d="M64 222H1216V565H64Z" fill="#fff" stroke="#66758a" stroke-width="2"/>
      <text x="64" y="203" class="hint heavy">Dify 逻辑职责边界</text>
      <text x="91" y="274" class="hint">应用入口</text>
      <text x="91" y="372" class="hint">流程控制</text>
      <text x="91" y="515" class="hint">按需调用</text>
      <text x="64" y="630" class="hint">服务提供方</text>
    </g>
    <g>
      <g style="font-size: 24px" text-anchor="middle">
        <text x="386" y="180">网页用户</text>
        <text x="745" y="180">调用方系统</text>
      </g>
      <g class="line" :marker-end="`url(#${tip})`">
        <path d="M386 192V241"/><path d="M745 192V241"/>
        <path d="M386 287V318"/><path d="M745 287V318"/>
      </g>
      <g text-anchor="middle" style="font-size: 27px" font-weight="700">
        <text x="386" y="274">Web App</text>
        <text x="745" y="274">应用 API</text>
      </g>
    </g>
    <g class="line" :marker-end="`url(#${tip})`">
      <path d="M344 411V448"/><path d="M786 411V448"/>
      <path d="M344 548V600"/><path d="M786 548V600"/>
    </g>
    <path d="M565 411V448" class="line" :class="{ emphasis: step === 1 }" :marker-end="`url(#${step === 1 ? focus : tip})`"/>
    <g>
      <rect x="234" y="320" width="662" height="90" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.5"/>
      <text x="565" y="356" style="font-size: 28px" class="heavy accent" text-anchor="middle">应用编排与执行</text>
      <text x="565" y="391" style="font-size: 22px" text-anchor="middle">组织节点、变量与分支，按需使用 Agent 能力</text>
    </g>
    <g text-anchor="middle">
      <g>
        <g class="line" stroke-linejoin="round">
          <path d="M331 461L357 476M331 476L357 461M331 461H357M331 476H357"/>
          <g fill="#fff"><circle cx="331" cy="461" r="5"/><circle cx="357" cy="461" r="5"/><circle cx="331" cy="476" r="5"/><circle cx="357" cy="476" r="5"/></g>
          <path d="M778 458L767 469L778 480M794 458L805 469L794 480M790 455L782 483"/>
        </g>
        <text x="344" y="512" style="font-size: 25px" class="heavy">模型接入</text>
        <text x="344" y="541" class="hint">选择可用模型</text>
        <text x="786" y="512" style="font-size: 25px" class="heavy">工具与插件</text>
        <text x="786" y="541" class="hint">经授权访问接口</text>
        <text x="344" y="630" style="font-size: 24px">模型服务</text>
        <text x="786" y="630" style="font-size: 24px">业务系统</text>
      </g>
      <g :class="{ spotlight: step === 1 }">
        <g class="line"><ellipse cx="565" cy="460" rx="16" ry="5"/>
          <path d="M549 460V478C549 485 581 485 581 478V460M549 469C549 476 581 476 581 469"/></g>
        <text x="565" y="512" style="font-size: 25px" class="heavy">知识库</text>
        <text x="565" y="541" class="hint">检索条款与出处</text>
      </g>
    </g>
    <g :class="{ spotlight: step>= 2 }">
      <path d="M974 247H958V540H974" class="line"/>
      <text x="999" y="266" class="heavy" style="font-size: 27px">管理与运行</text>
      <g style="font-size: 24px">
        <text x="999" y="317">工作区与权限</text>
        <text x="999" y="365">模型配置</text>
        <text x="999" y="419">预览与调试</text>
        <text x="999" y="473">发布与版本</text>
        <text x="999" y="527">运行日志</text>
      </g>
    </g>
    <text x="64" y="680" class="source">箭头表示调用方向，省略返回路径。边界表示逻辑职责。模型服务可部署在本地，也可由供应商提供。</text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .spotlight text { fill: var(--blue); }
.lecture .spotlight .line { stroke: var(--blue); stroke-width: 4px; }
</style>
