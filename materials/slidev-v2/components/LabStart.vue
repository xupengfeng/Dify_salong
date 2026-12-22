<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <div class="salon">
    <p class="lead dialogue-lead"><DialogueAvatar speaker="user" :size="44"/>普通图书还没到期，也没人预约，我在哪里续借？</p>
    <div class="workspace">
      <div>
        <p class="sub">从工作室创建空白 Chatflow</p>
        <LabShot file="p04-studio.jpg" :width="540" :crop="[0,0,803,212]" alt="Dify 工作室的创建入口与已有应用"/>
        <p class="sub">本机已配置的模型</p>
        <LabShot file="models.jpg" :width="540" :crop="[25,76,556,160]" alt="DeepSeek Flash、BGE-M3 与 bge-reranker-v2-m3 的配置列表"/>
        <p class="models">DeepSeek Flash 负责分类、改写和回答，BGE-M3 负责向量化。排序实验另用 bge-reranker-v2-m3。</p>
      </div>
      <dl v-if="!step" class="lab-list">
        <div>
          <dt>工作区权限</dt>
          <dd>本机账号可以编辑应用。普通成员能否建应用、建库和调用模型，仍需逐项核验。</dd>
        </div>
        <div>
          <dt>实验语料</dt>
          <dd>用《借阅指南》L1 清洗稿建立 B 库。借用预建库时，先确认有读取权限。</dd>
        </div>
        <div>
          <dt>检索准备</dt>
          <dd>用上方原题检索，检查能否找到<em>未到期且无人预约</em>的普通图书续借条款。</dd>
        </div>
      </dl>
      <dl v-else class="lab-list">
        <div>
          <dt>搭建四节点问答流程</dt>
          <dd>从空白应用开始。分别记录自建 B 库和借用预建库的进度，普通成员权限仍待核验。</dd>
        </div>
        <div>
          <dt>核对申请入口</dt>
          <dd>答案应指出在哪里申请续借。展开同一次回答的引用，核对<em>表一第 2 行</em>的适用条件。</dd>
        </div>
        <div>
          <dt>验证边界问题</dt>
          <dd>加入分类、追问改写和判空分支后，至少保留一条边界用例的运行记录。</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.workspace { display: grid; grid-template-columns: 540px 1fr; gap: 56px; margin-top: 24px; }
.workspace .sub { margin-bottom: 6px; font-size: 20px; }
.workspace .evidence + .sub { margin-top: 16px; }
.workspace .models { font-size: 19px; line-height: 1.5; margin-top: 10px; }
.workspace .lab-list { align-content: start; gap: 22px; }
.workspace .lab-list dd { font-size: 22px; line-height: 1.48; }
</style>
