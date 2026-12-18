<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tip = 'p06-request-' + useId()
const current = 'p06-current-' + useId()
const resources = [
  ['模型', '供应商与凭据', '节点选 LLM / 向量 / 重排'],
  ['知识', '分段与索引就绪', '检索节点绑定知识库'],
  ['工具', 'API / 插件 / MCP', '工具节点或 Agent 选用'],
]
</script>

<template>
  <svg viewBox="0 0 1280 720" class="lesson-figure" role="img" aria-label="工作区准备、应用绑定与三类接口授权域">
    <title>资源接入和三类接口方向</title>
    <desc v-if="step === 0">工作区先准备模型、知识和工具，再由应用节点绑定，最后在运行期校验调用。</desc>
    <desc v-else-if="step === 1">业务系统持应用密钥通过应用 API 调用 Dify 应用。</desc>
    <desc v-else>应用 API、模型接口与业务工具接口分属三类不同授权域。</desc>
    <defs>
      <marker :id="tip" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="14" refX="14" refY="7" orient="auto">
        <path d="M0 0L15 7L0 14Z" fill="var(--line)"/>
      </marker>
      <marker :id="current" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="14" refX="14" refY="7" orient="auto">
        <path d="M0 0L15 7L0 14Z" fill="var(--blue)"/>
      </marker>
    </defs>

    <text x="64" y="180" class="source">实机截图 · Dify 模型列表局部</text>
    <!-- Keep the source intact. Only the model names and capability tags are in view. -->
    <svg x="64" y="194" width="490" height="189" viewBox="32 105 332 128" overflow="hidden">
      <image href="/evidence/models.jpg" width="606" height="240"/>
    </svg>
    <g font-weight="700">
      <text x="596" y="180" class="hint">资源</text>
      <text x="688" y="180" class="hint">工作区准备</text>
      <text x="928" y="180" class="hint">应用节点绑定</text>
    </g>
    <path d="M596 196H1216" class="fine"/>
    <g v-for="([name, prep, use], i) in resources" :key="name"
       :transform="`translate(0 ${242 + i * 56})`" style="font-size: 23px">
      <text x="596" class="heavy">{{ name }}</text>
      <text x="688">{{ prep }}</text>
      <text x="928">{{ use }}</text>
    </g>
    <path d="M596 378H1216" class="fine"/>
    <text x="596" y="408" class="source">工作区已配置 ≠ 节点已绑定 ≠ 运行时具备调用权限</text>

    <text x="64" y="452" class="heavy" style="font-size: 27px">三类接口的请求方向与授权域</text>
    <text x="1216" y="452" class="source" text-anchor="end">箭头示请求发起方向，不代表先后顺序</text>

    <g style="font-size: 26px" text-anchor="middle">
      <text x="163" y="561">校园门户</text>
      <text x="575" y="562" style="font-size: 30px" class="heavy">Dify 应用</text>
      <text x="1105" y="509">模型服务</text>
      <text x="1105" y="612">日历服务</text>
    </g>
    <g v-if="step === 0">
      <text x="64" y="674" style="font-size: 23px">先区分工作区资源准备、应用节点绑定和运行期调用，三步各自独立核验。</text>
    </g>
    <g v-else>
      <path d="M273 552H461" :class="step === 1 ? 'emphasis' : 'line'"
            :marker-end="`url(#${step === 1 ? current : tip})`"/>
      <text x="367" y="532" style="font-size: 23px" text-anchor="middle" :class="{ 'accent heavy': step === 1 }">应用 API</text>
      <text x="367" y="582" class="source" text-anchor="middle">应用密钥 / 调用方身份</text>
      <text v-if="step === 1" x="64" y="674" style="font-size: 23px">调用方凭应用 API 访问获准应用，不等于能编辑画布或取得模型凭据。</text>
    </g>
    <g v-if="step >= 2">
      <g class="emphasis" :marker-end="`url(#${current})`">
        <path d="M687 535H736Q744 535 744 527V508Q744 500 752 500H983"/>
        <path d="M687 568H736Q744 568 744 576V595Q744 603 752 603H983"/>
      </g>
      <g text-anchor="middle">
        <text x="867" y="484" style="font-size: 23px" class="accent heavy">模型 API</text>
        <text x="867" y="524" class="source">工作区模型凭据</text>
        <text x="867" y="586" style="font-size: 23px" class="accent heavy">工具 API</text>
        <text x="867" y="626" class="source">外部业务授权</text>
      </g>
      <text x="64" y="674" style="font-size: 23px">三类接口分属独立授权域：请求方、模型凭据与外部业务读写权限彼此隔离。</text>
    </g>
  </svg>
</template>
