<script setup>
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <p class="scope">Dify 1.18.0 · Chatflow</p>
  <div class="salon">
    <p class="lead">普通图书还没到期，也没人预约，我在哪里续借？</p>
    <div class="workspace">
      <div>
        <p class="sub">工作室 · 本机已有编辑权限的工作区</p>
        <LabShot file="p04-studio.jpg" :width="552" :crop="[0,0,803,307]" alt="Dify 工作室中的创建入口及历史 Chatflow"/>
        <p class="sub">工作区模型 · 已有配置（不代表普通成员同权可调）</p>
        <LabShot file="models.jpg" :width="456" :crop="[18,10,568,224]" alt="DeepSeek Flash、BGE-M3 与 bge-reranker-v2-m3 的配置列表"/>
      </div>
      <dl v-if="step === 0" class="lab-list">
        <div>
          <dt>工作区权限边界</dt>
          <dd>左图为<em>本机已有编辑权限的工作区</em>；能见模型与资源配置，不代表普通成员具备同等权限或能调用。</dd>
        </div>
        <div>
          <dt>课堂模型与语料</dt>
          <dd><span class="code">DeepSeek Flash</span> 负责分类、改写与回答，<span class="code">BGE-M3</span> 用于向量化，<span class="code">bge-reranker-v2-m3</span> 用于实验二对照；语料为 L1 清洗稿。</dd>
        </div>
        <div>
          <dt>实操前逐项核验</dt>
          <dd>以实操账号分别确认可新建应用、可建库或读取共享 B 库、能调用模型并返回条款。</dd>
        </div>
      </dl>
      <dl v-else class="lab-list">
        <div>
          <dt>独立搭建（最低目标）</dt>
          <dd>从空白 Chatflow 接通四节点问答链；可借预建 B 库，自建与借用进度须分开记录。</dd>
        </div>
        <div>
          <dt>正例验收证据</dt>
          <dd>答复给出申请入口，并在同一轮展开引用中核对 <em class="lab-nowrap">表一第 2 行</em>。</dd>
        </div>
        <div>
          <dt>扩展与边界记录</dt>
          <dd>依次增加分流、追问和判空，保留至少一条边界问题的实际执行路径与答复。</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.workspace { display: grid; grid-template-columns: 564px 1fr; gap: 56px; margin-top: 14px; }
.workspace .sub { margin-bottom: 5px; font-size: 20px; }
.workspace .evidence + .sub { margin-top: 10px; }
.workspace .lab-list { align-content: start; margin-top: 6px; gap: 16px; }
.workspace .lab-list dd { font-size: 23px; line-height: 1.44; }
.workspace .code { font-size: 20px; }
.lab-nowrap { white-space: nowrap; }
</style>
