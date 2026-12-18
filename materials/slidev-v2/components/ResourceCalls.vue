<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tip = 'p06-request-' + useId()
const current = 'p06-current-' + useId()
const resources = [
  ['模型', '供应商与凭据', 'LLM 节点选模型'],
  ['知识', '文档分段与索引', '检索节点指定库'],
  ['工具', '插件与调用授权', '节点或 Agent 调用'],
]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="工作区准备、应用绑定与三类请求">
    <title>资源接入和接口方向</title>
    <desc v-if="step === 0">工作区先准备模型、知识和工具，再由具体应用选用。判断三类接口的请求由谁发起。</desc>
    <desc v-else-if="step === 1">业务系统通过应用 API 调用 Dify 应用。</desc>
    <desc v-else>业务系统调用 Dify 应用。应用按需调用模型服务和业务工具。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="14" refX="14" refY="7" orient="auto">
        <path d="M0 0L15 7L0 14Z" fill="var(--line)"/>
      </marker>
      <marker :id="current" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="14" refX="14" refY="7" orient="auto">
        <path d="M0 0L15 7L0 14Z" fill="var(--blue)"/>
      </marker>
    </defs>

    <text x="64" y="185" class="source">实机截图 · Dify 模型列表局部</text>
    <!-- Keep the source intact. Only the model names and capability tags are in view. -->
    <svg x="64" y="199" width="498" height="192" viewBox="32 105 332 128" overflow="hidden">
      <image href="/evidence/models.jpg" width="606" height="240"/>
    </svg>
    <g font-weight="700">
      <text x="610" y="185" class="hint">资源</text>
      <text x="731" y="185" class="hint">工作区先准备</text>
      <text x="982" y="185" class="hint">应用中选用</text>
    </g>
    <path d="M610 201H1216" class="fine"/>
    <g v-for="([name, prep, use], i) in resources" :key="name"
       :transform="`translate(0 ${249 + i * 58})`" style="font-size: 24px">
      <text x="610" class="heavy">{{ name }}</text>
      <text x="731">{{ prep }}</text>
      <text x="982">{{ use }}</text>
    </g>
    <path d="M610 387H1216" class="fine"/>
    <text x="64" y="445" class="heavy" style="font-size: 28px">三类 API 的调用关系</text>
    <text x="1216" y="445" class="source" text-anchor="end">箭头表示请求方向，不表示先后顺序</text>

    <g style="font-size: 26px" text-anchor="middle">
      <text x="163" y="561">校园门户</text>
      <text x="575" y="562" style="font-size: 31px" class="heavy">Dify 应用</text>
      <text x="1105" y="509">模型服务</text>
      <text x="1105" y="612">日历服务</text>
    </g>
    <g v-if="step === 0">
      <text x="64" y="671" style="font-size: 24px">管理员配置共享资源和访问权限，应用开发者在节点中选用获准的资源。</text>
    </g>
    <g v-else>
      <path d="M273 552H461" :class="step === 1 ? 'emphasis' : 'line'"
            :marker-end="`url(#${step === 1 ? current : tip})`"/>
      <text x="367" y="533" style="font-size: 23px" text-anchor="middle" :class="{ accent: step === 1 }">应用 API</text>
      <text x="64" y="671" style="font-size: 23px">用户能访问获准的应用，并不意味着能编辑画布或取得模型凭据。</text>
    </g>
    <g v-if="step >= 2">
      <g class="emphasis" :marker-end="`url(#${current})`">
        <path d="M687 535H736Q744 535 744 527V508Q744 500 752 500H983"/>
        <path d="M687 568H736Q744 568 744 576V595Q744 603 752 603H983"/>
      </g>
      <g style="font-size: 23px" text-anchor="middle">
        <text x="867" y="484" class="accent">模型 API</text>
        <text x="867" y="586" class="accent">工具 API</text>
      </g>
    </g>
  </svg>
</template>
