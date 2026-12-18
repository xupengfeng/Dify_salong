<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const arrow = 'choice-' + useId()
const prompts = [
  '预设编排与动态决策均可调用外部日历，核心差异在于下一步决策主体。',
  '确定性规则分支（IF/ELSE）与模型分类预设出口的后续路径均由开发者预先定义。',
  'Agent 将工具反馈送回决策循环，在授权工具集与预算约束内动态决定继续、补问或停止。',
]
</script>

<template>
  <p class="scope">执行决策方式 · 设计示例</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="确定性分支、模型分类预设出口与 Agent 动态决策的对比">
    <title>同一次占用反馈，谁决定下一步</title>
    <desc>左侧比较确定性规则分支与模型分类预设出口，右侧说明 Agent 依据目标与工具反馈循环决策及四类停止条件。</desc>
    <defs>
      <marker v-for="(color, i) in ['var(--line)', 'var(--blue)']" :key="i" :id="arrow + i"
              markerWidth="14" markerHeight="14" refX="13" refY="7" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L14 7L0 14Z" :fill="color"/>
      </marker>
    </defs>
    <text x="64" y="182" style="font-size: 27px" class="heavy">A301 已占用。用户同意在同一时段找一间能坐 6 人的会议室。</text>
    <path class="fine" d="M637 224V580"/>
    <g text-anchor="middle">
      <g style="font-size: 29px" class="heavy">
        <text x="337" y="256">Workflow · 预设路径</text>
        <text x="932" y="256">Agent · 动态决策</text>
      </g>
      <text x="337" y="298" class="hint" style="font-size: 21px">确定性规则分支 ＋ 模型分类预设出口</text>
      <text x="932" y="298" class="hint" style="font-size: 21px">目标驱动：决策 → 工具调用 → 观察反馈</text>

      <g v-if="step === 0" style="font-size: 26px">
        <text x="337" y="416">预先指定备选房间 B302，</text>
        <text x="337" y="466">按查询结果走既定出口。</text>
      </g>
      <g v-if="step < 2" style="font-size: 26px">
        <text x="932" y="416">限定可用工具、步数与预算，</text>
        <text x="932" y="466">运行时再选下一间房或补问。</text>
      </g>
      <g v-if="step >= 1">
        <text x="337" y="376" style="font-size: 26px" class="heavy" :class="{ accent: step === 1 }">查询 6 人间 B302</text>
        <g class="line" :marker-end="`url(#${arrow}0)`">
          <path d="M337 393V422H182V499"/>
          <path d="M337 422H492V499"/>
        </g>
        <text x="222" y="469" class="hint">空闲</text>
        <text x="437" y="469" class="hint">已占用</text>
        <text x="182" y="543" style="font-size: 24px">推荐 B302</text>
        <text x="492" y="543" style="font-size: 24px">告知备选也已占用</text>
      </g>

      <g v-if="step >= 2">
        <text x="932" y="376" style="font-size: 26px" class="heavy" :class="{ accent: step === 2 }">根据目标和反馈选行动</text>
        <g class="line" :marker-end="`url(#${arrow}0)`">
          <path d="M932 393V422H840V499"/>
          <path d="M932 422H1111V499"/>
        </g>
        <text x="883" y="469" class="hint">继续</text>
        <text x="1051" y="469" class="hint">停止</text>
        <text x="840" y="543" style="font-size: 24px">另查一间或补问</text>
        <text x="1111" y="543" style="font-size: 24px">返回候选或转人工</text>
        <path d="M731 533H706Q677 533 677 504V394Q677 366 706 366H772"
              :class="step === 2 ? 'emphasis' : 'line'" :marker-end="`url(#${arrow}${step === 2 ? 1 : 0})`"/>
        <text x="744" y="438" class="hint">新结果</text>
        <text x="744" y="471" class="hint">或答复</text>
      </g>
    </g>

    <text v-if="step < 3" x="64" y="662" class="heavy" style="font-size: 25px">{{ prompts[step] }}</text>
    <g v-else style="font-size: 24px">
      <text x="64" y="622" class="heavy">停止条件：达成目标返回候选、备选或步数/预算耗尽停止、缺权限或持续失败转人工。</text>
      <text x="64" y="670" class="accent heavy">工具调用与多轮对话属基础能力，动态反馈决策才是 Agent 核心特征（本例未接真实日历）。</text>
    </g>
  </svg>
</template>
