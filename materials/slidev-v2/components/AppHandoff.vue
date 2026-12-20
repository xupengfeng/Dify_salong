<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">交付范围 · Dify 1.18.0</p>
  <div class="salon">
    <p class="lead">{{ step ? '应用导出前须完成敏感信息与资源依赖审查；跨环境复现须重新绑定资源与权限并复测。' : '本批 V01–V16 的实测证据止于工作室预览；历史发布记录源自另一份应用。' }}</p>
    <div v-if="!step" class="handoff">
      <div>
        <p class="term">本批 · 三份未发布草稿</p>
        <p>留存四节点最小版、十节点递进版及缺项副本（7/8 节点为递进过程快照）。</p>
        <p>交接清单包含原问、实测答复、展开条款与至少一项边界记录，并注明自建与借用资源。</p>
      </div>
      <div>
        <p class="term">历史 · Web 应用已发布</p>
        <LabShot file="p26-running.jpg" :width="536" alt="历史 Web 应用显示服务中"/>
        <p>发布验收须自发布入口重新提问、展开引用，并与后台同次运行记录配对核对。</p>
        <p class="sub">历史应用服务状态独立于新草稿发布验收及普通成员访问核验。</p>
      </div>
    </div>
    <div v-else class="export">
      <div><p class="sub">历史应用菜单</p><LabShot file="p26-export-menu.jpg" :width="268" :crop="[0,0,300,192]" alt="历史应用的导入、导出菜单"/></div>
      <div><p class="sub">历史同工作区副本 · 预览回复</p><LabShot file="p26-dsl-result.jpg" :width="326" :crop="[0,47,370,414]" alt="历史副本仍能按第一节第 2 行答复"/></div>
      <dl class="lab-list">
        <div>
          <dt>导出对象与内容边界</dt>
          <dd>历史原件为 <span class="code">.ifpkg</span>（DSL 0.7.0），含应用定义与资源引用，<em>不含指南全文与索引</em>；可按需导发布版或草稿，并支持显式导出 YAML。</dd>
        </div>
        <div>
          <dt>分享前安全与依赖审查</dt>
          <dd>应用导出前须确认<em>关闭密钥导出</em>，并人工完成敏感文本、资源依赖与版本差异审查。</dd>
        </div>
        <div>
          <dt>目标环境跨环境复现</dt>
          <dd>须重备语料与索引，重新绑定模型、知识库、插件与成员权限，并以正反与边界题复测。</dd>
        </div>
      </dl>
    </div>
    <p class="summary"><em>待验证</em>　新草稿的发布、导出、普通成员访问与跨环境复现（历史同工作区复用不替代跨环境验收）。</p>
  </div>
</template>

<style scoped>
.handoff { display:grid; grid-template-columns:1fr 596px; gap:40px; margin-top:54px; }
.handoff > div { border-top:2px solid var(--line); padding-top:22px; }
.handoff p + p, .handoff .evidence { margin-top:20px; }
.handoff .evidence { margin-bottom:16px; }
.export { display:grid; grid-template-columns:268px 326px 1fr; gap:30px; margin-top:16px; }
.export .evidence { margin-top:8px; }
.export .lab-list { align-content:start; gap:10px; }
.export .lab-list > div { padding-top:8px; }
.export .lab-list dt { font-size:20px; margin-bottom:4px; }
.export .lab-list dd { font-size:20.5px; line-height:1.42; }
.export .code { font-size:19px; }
</style>
