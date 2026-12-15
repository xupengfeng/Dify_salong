<script setup>
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">会议待办 · 职责示意</p>
  <div class="roles">
    <section class="central">
      <template v-if="step === 0">
        <p class="lead">每周换一份纪要，</p>
        <p class="focus">谁来保留规则，<br>组织这些能力？</p>
      </template>
      <template v-else>
        <h2>Dify 应用平台</h2>
        <p class="definition">面向大语言模型应用开发的<br>开源平台</p>
        <p class="detail">将已有模型、知识和工具组织为<br>可复用、可发布、可验证的 AI 应用。</p>
      </template>
    </section>

    <dl>
      <div>
        <dt>终端 AI 产品</dt>
        <dd>让用户提交会议记录，查看待办清单。</dd>
      </div>
      <div>
        <dt>模型服务</dt>
        <dd>根据原文提取事项、负责人和期限。</dd>
      </div>
      <div>
        <dt>代码框架与业务服务</dt>
        <dd>扩展业务逻辑。例如写入项目系统前，<br>由业务服务核验操作权限。</dd>
      </div>
    </dl>
  </div>
  <p v-if="step" class="role-limit">同一个产品可以承担多种职责。这里按任务分工来理解。</p>
</template>

<style scoped>
.roles {
  position: absolute; inset: 188px 64px 111px;
  display: grid; grid-template-columns: 492px 1fr; gap: 70px; align-items: center;
}
.roles .central { padding-bottom: 18px; }
.roles .lead { font-size: 28px; color: var(--muted); margin-bottom: 18px; }
.roles .focus, .roles h2 { font-size: 45px; line-height: 1.44; font-weight: 700; }
.roles h2 { color: var(--blue); }
.roles .definition { font-size: 31px; line-height: 1.45; font-weight: 600; margin: 15px 0 32px; }
.roles .detail, .roles dd { color: var(--muted); font-size: 26px; line-height: 1.52; }
.roles dl > div { border-top: 1.5px solid var(--rule); padding: 20px 0 23px; }
.roles dl > div:last-child { padding-bottom: 0; }
.roles dt { font-size: 28px; font-weight: 700; margin-bottom: 7px; }
.role-limit { position: absolute; left: 64px; bottom: 45px; color: var(--note); font-size: 21px; }
</style>
