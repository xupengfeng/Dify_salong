<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <div class="platform-roles">
    <section class="central-role">
      <img src="/art/p39-orchestrate.png" width="252" alt=""/>
      <template v-if="step === 0">
        <p class="role-lead">跨批次会议记录处理</p>
        <p class="role-focus">复用统一规则<br>与编排流程</p>
      </template>
      <template v-else>
        <h2>Dify 应用平台</h2>
        <p class="role-definition">把模型、知识和工具<br>编排成可运行的应用</p>
      </template>
    </section>

    <svg class="role-group" viewBox="0 0 46 490" aria-hidden="true">
      <g fill="none" stroke="var(--line)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M42 64 C22 63.5 17 70 17 91
                 C17 127 17.8 154 17 185 C16.6 216 18 239 2 245
                 C18 251 17.5 276 17 305 C16.5 342 17.4 371 17 400
                 C16.8 420 24 426.5 42 426"/>
        <path d="M17 185 Q29 183.5 42 185 M17 305 Q28 306.5 42 305"/>
      </g>
      <circle v-for="y in [64, 185, 305, 426]" :key="y" cx="42" :cy="y" r="4" fill="var(--blue)"/>
    </svg>
    <dl class="role-list">
      <div>
        <dt>终端 AI 产品</dt>
        <dd>提供交互入口，让用户提交会议记录、查看待办清单。</dd>
      </div>
      <div>
        <dt>模型服务</dt>
        <dd>接收消息，运行模型并返回提取或生成的内容。</dd>
      </div>
      <div>
        <dt>代码框架</dt>
        <dd>用代码实现复杂状态机、适配专有协议或接入现有后端。</dd>
      </div>
      <div>
        <dt>业务服务</dt>
        <dd>管理业务数据，在写入前核验操作者的身份和权限。</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.platform-roles {
  position: absolute; inset: 160px 64px 54px;
  display: grid; grid-template-columns: 370px 46px 1fr; gap: 26px; align-items: center;
}
.central-role { padding-bottom: 12px; }
.central-role img { display: block; margin: 0 0 24px 32px; }
.role-group { width: 46px; height: 490px; }
.role-lead { font-size: 27px; color: var(--muted); margin-bottom: 16px; }
.role-focus, .central-role h2 { font-size: 44px; line-height: 1.4; font-weight: 700; }
.central-role h2 { color: var(--blue); }
.role-definition { font-size: 30px; line-height: 1.55; margin-top: 20px; }
.role-list > div { border-top: 1.5px solid var(--rule); padding: 20px 0; }
.role-list dt { font-size: 26px; font-weight: 700; margin-bottom: 8px; }
.role-list dd { color: var(--muted); font-size: 23px; line-height: 1.45; }
</style>
