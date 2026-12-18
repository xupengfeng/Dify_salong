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
        <p class="sub">工作室 · 创建与编辑应用</p>
        <LabShot file="p04-studio.jpg" :width="590" :crop="[0,0,803,307]" alt="Dify 工作室中的创建入口及历史 Chatflow"/>
        <p class="sub">工作区模型 · 已有配置</p>
        <LabShot file="models.jpg" :width="409" alt="DeepSeek Flash、BGE-M3 与重排模型的配置列表"/>
      </div>
      <dl v-if="step === 0" class="lab-list">
        <div><dt>工作区权限</dt><dd>可以新建和编辑应用，可以创建知识库或读取共享的 B 库。</dd></div>
        <div><dt>模型与资料</dt><dd>DeepSeek Flash 负责生成，BGE-M3 用于向量化。语料为 L1 清洗稿。</dd></div>
        <div><dt>环境核验</dt><dd>确认节点能调用模型，检索能返回条款。</dd></div>
      </dl>
      <dl v-else class="lab-list">
        <div><dt>独立搭建</dt><dd>从空白应用接通四节点问答链。允许使用预建 B 库，单独记录建库进度。</dd></div>
        <div><dt>正例证据</dt><dd>答复给出申请入口，同一轮引用中可读到<em>表一第 2 行</em>。</dd></div>
        <div><dt>扩展与边界</dt><dd>增加分流、追问和异常处理，保留一条边界问题的执行路径。</dd></div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.workspace { display: grid; grid-template-columns: 590px 1fr; gap: 65px; margin-top: 18px; }
.workspace .sub { margin-bottom: 6px; }
.workspace .evidence + .sub { margin-top: 9px; }
.workspace .lab-list { align-content: start; margin-top: 12px; gap: 22px; }
</style>
