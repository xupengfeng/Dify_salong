<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">实验一 · L1 清洗稿</p>
  <div class="salon">
    <template v-if="!step">
      <p class="lead">先按条款划定分段边界，再为片段建立索引。</p>
      <div class="settings">
        <dl class="lab-list">
          <div><dt>语料与分段</dt><dd>guide-clean.md · 通用分段</dd><dd>用 <span class="code">===CHUNK===</span> 分隔条款。</dd></div>
          <div><dt>高质量索引</dt><dd>BGE-M3 生成片段向量。</dd></div>
          <div><dt>混合检索</dt><dd>语义 0.7，关键词 0.3。<br>库内 Top K = 3，关闭分数阈值。</dd></div>
        </dl>
        <div>
          <p class="sub">B 库 · 检索设置局部</p>
          <LabShot file="p17-semantic-settings.jpg" :crop="[7,210,624,394]" :width="611" alt="混合检索、权重、Top K 和关闭的阈值"/>
        </div>
      </div>
    </template>
    <template v-else>
      <p class="lead">单独取出一个片段，仍应读到书种、条件、办理方式和出处。</p>
      <LabShot class="segments" file="16.jpg" :crop="[22,307,752,216]" :width="1065" alt="B 库实际分段 03 与 04，分别保留未预约和被预约两条规则"/>
      <div class="contrast"><span><b>甲　表一第 2 行</b>　无人预约，可申请</span><span><b>乙　表一第 3 行</b>　已被预约，无法续借</span></div>
      <p class="summary">本机共 5 段，含说明段。<em>分段预览后还要确认索引就绪，并用原题检索。</em></p>
    </template>
  </div>
</template>

<style scoped>
.settings { display: grid; grid-template-columns: 468px 1fr; gap: 68px; margin-top: 30px; }
.settings .sub { margin-bottom: 9px; }
.segments { margin: 24px auto 13px; }
.contrast { display:flex; justify-content:space-between; padding: 0 42px; font-size:23px; }
</style>
