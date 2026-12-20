<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">实验一 · L1 清洗稿</p>
  <div class="salon">
    <template v-if="!step">
      <p class="lead">知识库 B 按三层独立配置：分段规则、索引方式与库内检索默认参数。</p>
      <div class="settings">
        <dl class="lab-list">
          <div>
            <dt>1 · 分段规则（切分边界）</dt>
            <dd><span class="code">guide-clean.md</span> · 通用分段，用 <span class="code">===CHUNK===</span> 优先划界（超长内容仍会二次切分）。</dd>
          </div>
          <div>
            <dt>2 · 索引方式（向量化入库）</dt>
            <dd>高质量索引 · <span class="code">BGE-M3</span> 生成向量，供语义路检索。</dd>
          </div>
          <div>
            <dt>3 · 库内检索配置（独立于应用节点）</dt>
            <dd>混合检索（语义 0.7 / 关键词 0.3）；库内 Top K = 3，分数阈值关闭。</dd>
          </div>
        </dl>
        <div>
          <p class="sub">B 库 · 库内检索设置局部</p>
          <LabShot file="p17-semantic-settings.jpg" :crop="[7,210,624,394]" :width="588" alt="混合检索、权重、Top K 和关闭的阈值"/>
        </div>
      </div>
    </template>
    <template v-else>
      <p class="lead">配置与片段对照：单条分段独立完整包含书种、状态、办理方式与出处。</p>
      <LabShot class="segments" file="16.jpg" :crop="[22,307,752,216]" :width="1048" alt="B 库实际分段 03 与 04，分别保留未预约和被预约两条规则"/>
      <div class="contrast">
        <p><b>Chunk-03 · 甲（表一第 2 行）</b><br>普通图书 · 未到期且无人预约 → 申请续借</p>
        <p><b>Chunk-04 · 乙（表一第 3 行）</b><br>普通图书 · 已被预约、尚未到期 → 无法续借</p>
      </div>
      <p class="summary">本机共 5 段（含说明段）；<em>分段预览与索引就绪须分别核验</em>，入库后以原题检索验证，出处用节表行号。</p>
    </template>
  </div>
</template>

<style scoped>
.settings { display: grid; grid-template-columns: 528px 1fr; gap: 36px; margin-top: 24px; }
.settings .lab-list { gap: 16px; }
.settings .lab-list dd { font-size: 22px; line-height: 1.44; }
.settings .code { font-size: 20px; }
.settings .sub { margin-bottom: 8px; }
.segments { margin: 18px auto 12px; }
.contrast { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; padding: 0 52px; font-size: 21px; line-height: 1.42; }
.contrast b { color: var(--ink); }
.salon .summary { font-size: 23.5px; }
</style>
