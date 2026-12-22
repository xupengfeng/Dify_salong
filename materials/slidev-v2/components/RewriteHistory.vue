<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import DialogueShot from './DialogueShot.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
const ranking = [
  { label: '甲　无人预约', score: 0.77527 },
  { label: '乙　已被预约', score: 0.69046, selected: true },
  { label: '第二节', score: 0.56704 },
]
</script>

<template>
  <div class="salon">
    <p class="lead follow-up">同一句追问<DialogueAvatar speaker="user"/><span class="quoted">“那被预约了呢？”</span>会怎样改写？</p>
    <div class="history" :class="{ compact: step >= 2 }">
      <div>
        <section>
          <h2 :class="{ current: !step }">调整前，在新会话中提问</h2>
          <p class="query">图书被预约后预约状态<b class="err">如何查询</b>？</p>
          <p v-if="!step">用户只说了“被预约”，改写模型却增加了查询预约状态的任务。助手没有先确认书种和到期状态，就举例说明了如何办理。</p>
        </section>
        <section v-if="!step">
          <h2>运行成功，答复仍然偏离用户意图</h2>
          <p>六步流程都执行成功。排查时先看知识检索节点实际收到的 <b>查询改写.text</b>，再对照用户说过什么。</p>
        </section>

        <template v-if="step">
          <section class="changes">
            <h2>同时调整两处提示词</h2>
            <p>改写时保留已有信息，不补造任务。回答时先追问缺失的条件。</p>
            <p v-if="step === 1">两处提示同步修改，无法单独判断哪一处带来了改善。</p>
          </section>
          <section>
            <h2 :class="{ current: step === 1 }">调整后，在新会话中重问</h2>
            <p class="query">指南对被预约状态有何规定？</p>
            <p v-if="step === 1" class="speech">助手先追问<DialogueAvatar speaker="assistant" :size="35"/><span class="quoted reply">“请确认这本书是普通图书且尚未到期吗？”</span></p>
          </section>
        </template>

        <section v-if="step >= 2">
          <h2 class="current">调整后，接着上一轮追问</h2>
          <p v-if="step === 2" class="speech">上一轮问的是<DialogueAvatar speaker="user" :size="35"/><span class="quoted">“普通图书还没到期，也没人预约，我在哪里续借？”</span></p>
          <p class="query">普通图书尚未到期但<em>已被预约</em>时，续借应如何办理？</p>
          <p v-if="step === 2">沿用书种、到期状态和续借意图，只更新预约状态。知识检索读取<b>查询改写.text</b>。</p>
        </section>

        <div v-if="step === 3" class="scores">
          <h2>追问后的检索排序</h2>
          <p>B 库混合检索，语义 0.7 / 关键词 0.3</p>
          <dl>
            <div v-for="item in ranking" :key="item.label" :class="{ selected: item.selected }">
              <dt>{{ item.label }}</dt>
              <dd :style="{ '--score': item.score }">{{ item.score.toFixed(5) }}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div v-if="!step" class="captures">
        <h2>检索节点收到的问句</h2>
        <LabShot file="p31-new.jpg" :width="300" :crop="[20,211,310,146]" alt="调整前的检索句增加了查询预约状态的任务"/>
        <h2>助手的回答</h2>
        <DialogueShot file="p31-first-answer.jpg" :assistant-y="349" :width="300" :crop="[14,328,328,258]" alt="助手在缺少书种与到期状态时提前举例作答"/>
      </div>
      <div v-else-if="step === 1" class="captures">
        <h2>检索节点收到的问句</h2>
        <LabShot file="p31-new2.jpg" :width="360" :crop="[16,206,318,154]" alt="调整后的新会话只询问指南规定"/>
        <h2>助手的回答</h2>
        <DialogueShot file="p31-clarify.jpg" :assistant-y="357" :width="360" :crop="[12,258,332,182]" alt="助手追问书种与到期状态"/>
      </div>
      <div v-else-if="step === 2" class="captures">
        <h2>检索节点收到的问句</h2>
        <DialogueShot file="p31-history2.jpg" :user-y="34" :width="372" alt="追问沿用上轮书种和未到期条件，更新预约状态"/>
      </div>
      <div v-else class="captures">
        <h2>助手对追问的回答</h2>
        <DialogueShot file="p31-pair2.jpg" :user-y="375" :assistant-y="461" :width="408" :crop="[6,340,346,266]" alt="助手针对已被预约的追问引用表一第 3 行"/>
        <p class="result">乙排第 2，<em>符合已被预约的条件</em>。助手采用表一第 3 行，回答无法续借。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.follow-up { display: flex; align-items: center; gap: 14px; }
.quoted { padding: 0 5px; background: #FFF5EB; border: 1.5px solid #F0D5BD; border-radius: 10px; }
.quoted.reply { background: var(--tint); border-color: #B7C9F4; }
.speech { display: flex; align-items: center; gap: 8px; }
.history { display: grid; grid-template-columns: 692px 1fr; gap: 52px; margin-top: 22px; font-size: 22px; line-height: 1.5; }
.history h2 { font-size: 21px; font-weight: 700; color: var(--muted); }
.history h2.current { color: var(--blue); }
.history section { border-top: 1.5px solid var(--rule); padding: 12px 0 18px; }
.history section p { margin-top: 7px; }
.history section b { white-space: nowrap; }
.history .query { font-size: 25px; font-weight: 650; }
.history .err { color: #b42318; }
.compact section { padding: 9px 0 11px; }
.compact section p { font-size: 20px; margin-top: 4px; }
.compact .query { font-size: 22px; }
.compact h2 { font-size: 19px; }
.scores { margin-top: 4px; padding-top: 12px; border-top: 2px solid var(--line); font-size: 18px; }
.scores h2, .scores p { display: inline; }
.scores p { margin-left: 28px; }
.scores dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 8px; }
.scores dd::after { content: ''; display: block; height: 9px; margin-top: 5px;
  background: linear-gradient(to right, currentColor calc(var(--score)*100%), #E6EBF3 0); }
.scores dd { font: 600 21px/1.5 var(--digits); font-variant-numeric: tabular-nums; }
.scores .selected { color: var(--blue); font-weight: 700; }
.captures .evidence { margin: 6px auto 12px 0; }
.captures .result { margin-top: 16px; font-size: 21px; font-weight: 600; }
</style>
