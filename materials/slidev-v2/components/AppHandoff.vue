<script setup>
import DialogueShot from './DialogueShot.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <div class="salon">
    <p class="lead">本次问答实验在工作室预览中完成。已发布的 Web 应用来自历史版本。</p>
    <div v-if="!step" class="handoff">
      <div>
        <p class="term">本次实验保留三份草稿</p>
        <p>四节点最小版、十节点递进版和缺项副本均未发布。七节点和八节点是搭建过程中的快照。</p>
        <p>交接时附上原问、答复、展开的条款和至少一项边界记录，注明自建和借用的资源。</p>
      </div>
      <div>
        <p class="term">历史应用已经发布</p>
        <LabShot file="p26-running.jpg" :width="536" alt="历史 Web 应用显示服务中"/>
        <p>验证发布效果时，从发布入口重新提问并展开引用，核对后台同一次运行的记录。</p>
      </div>
    </div>
    <p v-if="!step" class="summary">新草稿的发布、导出、普通成员访问和跨环境复现均<em>待验证</em>。</p>
    <div v-else class="export">
      <div>
        <p class="sub">历史应用菜单</p>
        <LabShot file="p26-export-menu.jpg" :width="268" :crop="[0,0,300,192]" alt="历史应用的导入、导出菜单"/>
        <div class="status">
          <h2>新草稿待验证</h2>
          <p>发布与导出</p>
          <p>普通成员访问</p>
          <p>跨环境复现</p>
        </div>
      </div>
      <div class="preview-copy">
        <p class="sub">历史副本在同一工作区的预览</p>
        <DialogueShot file="p26-dsl-result.jpg" :user-y="102" :assistant-y="201" :width="332" :crop="[0,47,370,420]" alt="历史副本在同一工作区仍能按第一节表一第 2 行答复"/>
      </div>
      <dl class="lab-list">
        <div>
          <dt>导出内容</dt>
          <dd>历史 <span class="code">.ifpkg</span> 文件（DSL 0.7.0）包含应用定义和资源引用，<em>不含指南全文与索引</em>。可以选择发布版或草稿，也能导出 YAML。</dd>
        </div>
        <div>
          <dt>分享前检查</dt>
          <dd>确认<em>关闭密钥导出</em>，人工核对敏感文本、资源依赖和版本差异。</dd>
        </div>
        <div>
          <dt>在新环境复现</dt>
          <dd>重新准备语料和索引，绑定模型、知识库和插件，核对成员权限。用正例、反例和边界题复测。</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.handoff { display: grid; grid-template-columns: 1fr 596px; gap: 40px; margin-top: 48px; }
.handoff > div { border-top: 2px solid var(--line); padding-top: 22px; }
.handoff p + p, .handoff .evidence { margin-top: 20px; }
.handoff .evidence { margin-bottom: 16px; }
.handoff p:not(.term) { font-size: 23px; }
.export { display: grid; grid-template-columns: 268px 360px 1fr; gap: 24px; margin-top: 28px; }
.export .preview-copy { padding-left: 28px; }
.export .sub { font-size: 20px; }
.export .evidence { margin-top: 8px; }
.export .lab-list { align-content: start; gap: 16px; }
.export .lab-list > div { padding-top: 10px; }
.export .lab-list dt { font-size: 21px; margin-bottom: 5px; }
.export .lab-list dd { font-size: 21px; line-height: 1.48; }
.export .code { font-size: 20px; }
.status { margin-top: 32px; padding-top: 16px; border-top: 2px solid var(--blue); font-size: 21px; line-height: 1.75; }
.status h2 { font-size: 22px; color: var(--blue); font-weight: 700; margin-bottom: 4px; }
</style>
