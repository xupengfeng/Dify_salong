<script setup>
import appSelectorUrl from '../official/app-type-selector.png'

const imgW = 1488
const imgH = 558

const items = [
  {
    num: 1,
    name: 'Workflow',
    tag: '单次任务编排',
    box: {
      left: (86 / imgW * 100).toFixed(2) + '%',
      top: (6 / imgH * 100).toFixed(2) + '%',
      width: (432 / imgW * 100).toFixed(2) + '%',
      height: (218 / imgH * 100).toFixed(2) + '%',
    },
    crop: { left: 83, top: 3, width: 438, height: 224 },
    task: '固定输入，按步骤自动处理并一次产出结果',
    example: '批量整理会议记录，提取待办事项与摘要',
  },
  {
    num: 2,
    name: 'Chatflow',
    tag: '多轮对话编排',
    box: {
      left: (534 / imgW * 100).toFixed(2) + '%',
      top: (6 / imgH * 100).toFixed(2) + '%',
      width: (432 / imgW * 100).toFixed(2) + '%',
      height: (218 / imgH * 100).toFixed(2) + '%',
    },
    crop: { left: 531, top: 3, width: 438, height: 224 },
    task: '面向持续对话，按配置承接历史消息继续追问',
    example: '连续追问上次提到的事项或图书馆借阅条件',
  },
]
</script>

<template>
  <div class="stage-stack stage-p5">
    <section class="p5-locator">
      <a
        class="p5-overview"
        :href="appSelectorUrl"
        target="_blank"
        rel="noopener"
        aria-label="打开完整截图：官方应用类型选择器"
      >
        <img :src="appSelectorUrl" alt="Dify 官方应用类型选择器">
        <span
          v-for="item in items"
          :key="item.name"
          class="p5-box"
          :style="item.box"
        >
          <b class="stage-num sm">{{ item.num }}</b>
        </span>
      </a>
      <div class="p5-locator-meta">
        <div class="p5-locator-head">
          <span class="stage-kicker">工作室 · 应用类型选择器</span>
          <span class="p5-legend">
            <span><b class="stage-num sm">1</b>Workflow</span>
            <span><b class="stage-num sm">2</b>Chatflow</span>
          </span>
        </div>
        <p class="p5-other-types">
          其余基础类型：简单对话选 Chatbot，表单生成选文本生成，需要模型自主选用工具选 Agent。
        </p>
      </div>
    </section>

    <section class="p5-cards">
      <article v-for="item in items" :key="item.name" class="p5-card">
        <div class="p5-card-head">
          <span class="p5-card-title">
            <b class="stage-num">{{ item.num }}</b>
            <strong>{{ item.name }}</strong>
          </span>
          <span class="stage-tag">{{ item.tag }}</span>
        </div>

        <div class="p5-crop-stage">
          <svg
            :viewBox="`0 0 ${item.crop.width} ${item.crop.height}`"
            role="img"
            :aria-label="`${item.name} 官方卡片局部图`"
          >
            <svg :width="item.crop.width" :height="item.crop.height" overflow="hidden">
              <image
                :href="appSelectorUrl"
                :x="-item.crop.left"
                :y="-item.crop.top"
                :width="imgW"
                :height="imgH"
              />
            </svg>
          </svg>
        </div>

        <dl class="p5-facts">
          <div>
            <dt>适用任务</dt>
            <dd>{{ item.task }}</dd>
          </div>
          <div>
            <dt>示例</dt>
            <dd>{{ item.example }}</dd>
          </div>
        </dl>
      </article>
    </section>

    <div class="stage-summary-bar">
      <span class="stage-pill">选型依据</span>
      <span>单次提交直接产出结果选 <strong>Workflow</strong>；需要持续多轮对话并按配置读取历史消息选 <strong>Chatflow</strong>。</span>
    </div>
  </div>
</template>
