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
    <title>Dify 平台的入口、编排、资源与管理</title>
    <desc>网页和 API 接收请求，应用按需调用模型、知识库和工具。管理与运行贯穿各层。采用向量表示的高质量索引按需调用向量模型。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="11" refY="6.5" orient="auto"><path d="M0 0L12 6.5L0 13Z" fill="#66758a"/></marker>
      <marker :id="focus" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" refX="11" refY="6.5" orient="auto"><path d="M0 0L12 6.5L0 13Z" fill="#0033ff"/></marker>
    </defs>
    <g>
      <path d="M64 218H1216V584H64Z" fill="#fff" stroke="#66758a" stroke-width="2"/>
      <text x="64" y="200" class="hint heavy">Dify 逻辑职责边界</text>
      <text x="88" y="270" class="hint">应用入口</text>
      <text x="88" y="366" class="hint">流程控制</text>
      <text x="88" y="510" class="hint">按需调用</text>
      <text x="64" y="638" class="hint">服务提供方</text>
    </g>
    <g>
      <g style="font-size: 24px" text-anchor="middle">
        <text x="386" y="178">网页用户</text>
        <text x="745" y="178">调用方系统</text>
      </g>
      <g class="line" :marker-end="`url(#${tip})`">
        <path d="M386 190V238"/><path d="M745 190V238"/>
        <path d="M386 283V313"/><path d="M745 283V313"/>
      </g>
      <g text-anchor="middle" style="font-size: 27px" font-weight="700">
        <text x="386" y="270">Web App</text>
        <text x="745" y="270">应用 API</text>
      </g>
    </g>
    <g class="line" :marker-end="`url(#${tip})`">
      <path d="M332 405V442"/><path d="M798 405V442"/>
      <path d="M332 544V606"/><path d="M798 544V606"/>
    </g>
    <path d="M565 405V442" class="line" :class="{ emphasis: step === 1 }" :marker-end="`url(#${step === 1 ? focus : tip})`"/>
    <g>
      <rect x="234" y="315" width="662" height="88" fill="var(--tint)" stroke="var(--blue)" stroke-width="2.5"/>
      <text x="565" y="351" style="font-size: 28px" class="heavy accent" text-anchor="middle">应用编排与执行</text>
      <text x="565" y="385" style="font-size: 22px" text-anchor="middle">组织节点、变量与分支，按需使用 Agent 能力</text>
    </g>
    <g text-anchor="middle">
      <g>
        <g class="line" stroke-linejoin="round">
          <path d="M319 456L345 471M319 471L345 456M319 456H345M319 471H345"/>
          <g fill="#fff"><circle cx="319" cy="456" r="5"/><circle cx="345" cy="456" r="5"/><circle cx="319" cy="471" r="5"/><circle cx="345" cy="471" r="5"/></g>
          <path d="M790 453L779 464L790 475M806 453L817 464L806 475M802 450L794 478"/>
        </g>
        <text x="332" y="507" style="font-size: 25px" class="heavy">模型接入</text>
        <text x="332" y="535" class="hint">LLM / 向量 / 重排</text>
        <text x="798" y="507" style="font-size: 25px" class="heavy">工具与插件</text>
        <text x="798" y="535" class="hint">API / 插件 / MCP</text>
        <text x="332" y="638" style="font-size: 24px">模型服务</text>
        <text x="798" y="638" style="font-size: 24px">业务系统</text>
      </g>
      <g :class="{ 'map-spotlight': step === 1 }">
        <g class="line"><ellipse cx="565" cy="455" rx="16" ry="5"/>
          <path d="M549 455V473C549 480 581 480 581 473V455M549 464C549 471 581 471 581 464"/></g>
        <text x="565" y="507" style="font-size: 25px" class="heavy">知识库</text>
        <text x="565" y="535" class="hint">分段、索引与检索</text>
        <text x="565" y="566" class="source">高质量向量索引按需调用向量模型</text>
      </g>
    </g>
    <g :class="{ 'map-spotlight': step >= 2 }">
      <path d="M976 244H960V558H976" class="line"/>
      <text x="1001" y="264" class="heavy" style="font-size: 27px">管理与运行</text>
      <g style="font-size: 24px">
        <text x="1001" y="317">工作区与权限</text>
        <text x="1001" y="370">模型与凭据配置</text>
        <text x="1001" y="423">预览与调试</text>
        <text x="1001" y="476">发布与版本</text>
        <text x="1001" y="529">运行日志与追踪</text>
      </g>
    </g>
    <text x="64" y="684" class="source">箭头示调用方向，省去返回路径。框线示逻辑职责；模型服务可本地部署或由供应商提供，经济/全文索引不强依赖向量模型。</text>
  </svg>
</template>

<style scoped>
.lecture .lesson-figure .map-spotlight text { fill: var(--blue); }
.lecture .map-spotlight .line { stroke: var(--blue); stroke-width: 4px; }
</style>
