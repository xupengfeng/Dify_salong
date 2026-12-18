<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">交付范围 · Dify 1.18.0</p>
  <div class="salon">
    <p class="lead">{{ step ? '跨环境复现需要重新核对应用版本、知识库绑定和调用权限。' : '本批 V01–V16 的证据止于工作室预览。历史发布记录来自另一份应用。' }}</p>
    <div v-if="!step" class="handoff">
      <div>
        <p class="term">本批 · 三份未发布草稿</p>
        <p>四节点最小版、十节点递进版和缺项副本。</p>
        <p>交接材料包括原问、实际答复、展开的条款和一项边界结果。注明自建与借用的资源。</p>
      </div>
      <div>
        <p class="term">历史 · Web 应用已发布</p>
        <LabShot file="p26-running.jpg" :width="536" alt="历史 Web 应用显示服务中"/>
        <p>从发布入口重新提问，展开引用，并在后台找到该次运行记录。</p>
        <p class="sub">旧应用的服务状态不能证明新草稿已发布。</p>
      </div>
    </div>
    <div v-else class="export">
      <div><p class="sub">历史应用菜单</p><LabShot file="p26-export-menu.jpg" :width="279" :crop="[0,0,300,192]" alt="历史应用的导入、导出菜单"/></div>
      <div><p class="sub">历史同工作区副本 · 预览回复</p><LabShot file="p26-dsl-result.jpg" :width="342" :crop="[0,47,370,414]" alt="历史副本仍能按第一节第 2 行答复"/></div>
      <dl class="lab-list">
        <div><dt>格式和依赖</dt><dd>历史原件为 .ifpkg，未含指南全文与索引。另可显式导出 YAML。</dd></div>
        <div><dt>分享前检查</dt><dd>确认未启用密钥导出，检查文件中的敏感信息。</dd></div>
        <div><dt>目标环境</dt><dd>重新绑定知识库，核对插件、模型及授权，再复测原题和边界题。</dd></div>
      </dl>
    </div>
    <p class="summary"><em>待验证</em>　新草稿的发布、导出、普通成员访问和跨环境复现。</p>
  </div>
</template>

<style scoped>
.handoff { display:grid; grid-template-columns:1fr 536px; gap:74px; margin-top:67px; }
.handoff > div { border-top:2px solid var(--line); padding-top:24px; }
.handoff p + p, .handoff .evidence { margin-top:24px; }
.handoff .evidence { margin-bottom:18px; }
.export { display:grid; grid-template-columns:279px 342px 1fr; gap:34px; margin-top:24px; }
.export .evidence { margin-top:9px; }
.export .lab-list { align-content:start; gap:12px; }
.export .lab-list > div { padding-top:8px; }
.export .lab-list dd { font-size:23px; }
</style>
