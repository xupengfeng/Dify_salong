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
        <p class="sub">工作区模型 · 本机已有配置，普通成员权限须另行核验</p>
        <LabShot file="models.jpg" :width="456" :crop="[18,10,568,224]" alt="DeepSeek Flash、BGE-M3 与 bge-reranker-v2-m3 的配置列表"/>
      </div>
      <dl v-if="step === 0" class="lab-list">
        <div>
          <dt>工作区权限边界</dt>
          <dd>左图为<em>本机已有编辑权限的工作区</em>；配置可见性与普通成员实际调用权限须分别核验。</dd>
        </div>
        <div>
          <dt>实验模型与语料</dt>
          <dd><span class="code">DeepSeek Flash</span> 负责分类、改写与回答，<span class="code">BGE-M3</span> 用于向量化，<span class="code">bge-reranker-v2-m3</span> 用于实验二对照；语料采用 L1 清洗稿。</dd>
        </div>
        <div>
          <dt>前置连通核验</dt>
          <dd>普通成员建应用/库、读共享 B 库、调模型及条款召回仍待实操账号逐项验证。</dd>
        </div>
      </dl>
      <dl v-else class="lab-list">
        <div>
          <dt>基础验收目标</dt>
          <dd>基于空白 Chatflow 构建四节点最小问答链；自建与借用预建 B 库进度分开记录。</dd>
        </div>
        <div>
          <dt>正例核验标准</dt>
          <dd>答复准确给出申请入口，同轮展开引用中可核对 <em class="lab-nowrap">表一第 2 行</em>。</dd>
        </div>
        <div>
          <dt>扩展与边界留档</dt>
          <dd>按序扩展路由分流、多轮改写与判空机制，留存至少一条边界用例的执行记录。</dd>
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
