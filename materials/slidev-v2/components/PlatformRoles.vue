<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <div class="platform-roles">
    <section class="central-role">
      <template v-if="step === 0">
        <p class="role-lead">跨批次会议记录处理</p>
        <p class="role-focus">复用统一规则<br>与编排流程</p>
      </template>
      <template v-else>
        <h2>Dify 应用平台</h2>
        <p class="role-definition">面向大模型应用开发的<br>开源编排平台</p>
        <p class="role-detail">通过可视化编排、预览调试、发布与运行观测，将模型、知识和工具组织为可复用、可验证的应用。</p>
      </template>
    </section>

    <dl class="role-list">
      <div>
        <dt>终端 AI 产品</dt>
        <dd>提供面向用户的交互入口，提交会议记录并查看待办清单。</dd>
      </div>
      <div>
        <dt>模型服务</dt>
        <dd>按接口接收消息，执行推理并返回提取或生成结果。</dd>
      </div>
      <div>
        <dt>代码框架</dt>
        <dd>面向细粒度定制，用代码实现复杂状态机、专有协议或内嵌现有后端。</dd>
      </div>
      <div>
        <dt>业务服务</dt>
        <dd>持有真实业务数据，执行受控写入前须核验操作者身份与权限。</dd>
      </div>
    </dl>
  </div>
  <p v-if="step" class="role-limit">同一产品可兼任多项职责；快速编排与统一治理适用平台方案，细粒度协议与状态定制适用代码框架。</p>
</template>

<style scoped>
.platform-roles {
  position: absolute; inset: 168px 64px 92px;
  display: grid; grid-template-columns: 420px 1fr; gap: 48px; align-items: center;
}
.central-role { padding-bottom: 12px; }
.role-lead { font-size: 27px; color: var(--muted); margin-bottom: 16px; }
.role-focus, .central-role h2 { font-size: 44px; line-height: 1.4; font-weight: 700; }
.central-role h2 { color: var(--blue); }
.role-definition { font-size: 30px; line-height: 1.42; font-weight: 600; margin: 14px 0 24px; }
.role-detail { color: var(--muted); font-size: 24px; line-height: 1.52; }
.role-list > div { border-top: 1.5px solid var(--rule); padding: 14px 0 16px; }
.role-list > div:last-child { padding-bottom: 0; }
.role-list dt { font-size: 25px; font-weight: 700; margin-bottom: 4px; }
.role-list dd { color: var(--muted); font-size: 22px; line-height: 1.45; }
.role-limit { position: absolute; left: 64px; right: 64px; bottom: 40px; color: var(--note); font-size: 21px; }
</style>
