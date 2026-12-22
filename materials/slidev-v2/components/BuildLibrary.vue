<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
const semanticWeight = 0.7
</script>

<template>
  <div class="salon">
    <p class="lead">用同一份借阅指南建库，逐段检查书种、适用条件、办理方式和出处。</p>
    <div class="settings">
      <dl class="lab-list">
        <div>
          <dt>1　通用分段</dt>
          <dd>导入 <span class="code">guide-clean.md</span>，优先按 <span class="code">===CHUNK===</span> 切分。超长内容仍会再次切分。</dd>
        </div>
        <div>
          <dt>2　高质量索引</dt>
          <dd>用 <span class="code">BGE-M3</span> 生成向量，供语义检索使用。</dd>
        </div>
        <div>
          <dt>3　库内混合检索</dt>
          <dd>
            <div class="weight-bar" :style="{ gridTemplateColumns: `${semanticWeight * 100}% 1fr` }">
              <span>语义权重 {{ semanticWeight }}</span><span>关键词权重 {{ (1 - semanticWeight).toFixed(1) }}</span>
            </div>
            库内 Top K = 3，关闭分数阈值。
          </dd>
        </div>
      </dl>
      <div v-if="!step">
        <p class="sub">B 库的检索设置</p>
        <LabShot file="p17-semantic-settings.jpg" :crop="[7,210,624,394]" :width="620" alt="混合检索、权重、Top K 和关闭的阈值"/>
      </div>
      <div v-else>
        <p class="sub">本机共 5 段，以下两段对应同一张表的不同规则</p>
        <LabShot file="16.jpg" :crop="[34,307,727,216]" :width="644" alt="B 库实际分段 03 与 04，分别保留未预约和被预约两条规则"/>
        <div class="contrast">
          <p><b>03　表一第 2 行</b>未到期且无人预约，<em>可以申请续借</em></p>
          <p><b>04　表一第 3 行</b>未到期但已被预约，<em>无法续借</em></p>
        </div>
      </div>
    </div>
    <p v-if="step" class="summary">预览分段后，再检查索引是否就绪。用原题检索，核对命中条款的表格行号。</p>
  </div>
</template>

<style scoped>
.settings { display: grid; grid-template-columns: 460px 1fr; gap: 48px; margin-top: 28px; }
.settings .lab-list { gap: 18px; align-content: start; }
.settings .lab-list dd { font-size: 22px; line-height: 1.48; }
.settings .code { font-size: 21px; white-space: nowrap; }
.settings .sub { margin-bottom: 12px; }
.weight-bar { display: grid; margin: 8px 0 10px; font-size: 19px; font-weight: 650; line-height: 36px; text-align: center; }
.weight-bar span:first-child { background: var(--blue); color: white; }
.weight-bar span + span { background: #DAE4FA; }
.contrast { margin-top: 16px; font-size: 21px; }
.contrast p { display: grid; grid-template-columns: 196px auto 1fr; padding: 10px 0; border-bottom: 1px solid var(--rule); }
.salon .summary { font-size: 23px; }
</style>
