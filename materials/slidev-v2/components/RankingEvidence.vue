<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import { useSlideContext } from '@slidev/client'
import '../salon.css'

const { $clicks: step } = useSlideContext()
const configs = [
  { label: '混合检索，语义 0.7 / 关键词 0.3', q1: 1, q2: 2 },
  { label: '混合检索，语义 0.3 / 关键词 0.7', q1: 1, q2: 2 },
  { label: '模型重排，bge-reranker-v2-m3', q1: 1, q2: 2 },
]
</script>

<template>
  <div class="salon">
    <p class="lead">同一 B 库，Top K = 3，关闭分数阈值。每种配置都测这两道题。</p>
    <div v-if="!step" class="ranking setup">
      <div>
        <LabShot file="p17-rerank-settings.jpg" :crop="[6,211,625,341]" :width="504" alt="B 库的模型重排设置"/>
        <p v-for="(c, i) in configs" :key="c.label" class="config" :class="{ focus: i === 2 }">{{ c.label }}</p>
      </div>
      <dl class="lab-list">
        <div>
          <dt>题 1　无人预约</dt>
          <dd class="prompt-turn"><DialogueAvatar speaker="user" :size="38"/>普通图书还没到期，也没人预约，我在哪里续借？</dd>
          <dd class="target">甲（表一第 2 行）指引读者在“我的借阅”申请续借。</dd>
        </div>
        <div>
          <dt>题 2　已被预约</dt>
          <dd class="prompt-turn"><DialogueAvatar speaker="user" :size="38"/>普通图书尚未到期但已被预约时，应到哪里续借？</dd>
          <dd class="target"><em>乙（表一第 3 行）</em>规定无法续借，按原到期日归还。</dd>
        </div>
      </dl>
    </div>

    <div v-else-if="step === 1" class="ranking ranked">
      <div>
        <h2>题 2 的模型重排结果</h2>
        <LabShot file="p17-rerank-reserved.jpg" :crop="[429,52,355,286]" :width="452" alt="已预约题的前两条结果，甲排第一，乙排第二"/>
      </div>
      <div class="pairs">
        <section>
          <svg class="pair-link" viewBox="0 0 80 40" aria-hidden="true">
            <path d="M10 22 Q39 15 68 20.5 M56.5 12.8 Q62.5 17.5 68.5 20.5 Q62 23.5 55.8 28.5"
                  fill="none" stroke="var(--line)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <h2>第 1 名　甲（0.95）</h2>
          <p>表一第 2 行适用于未到期且<em class="opposite">无人预约</em>的图书。条款写了申请入口，预约条件却与原问相反。</p>
        </section>
        <section>
          <svg class="pair-link" viewBox="0 0 80 40" aria-hidden="true">
            <path d="M10 21.5 Q39 15.5 68 20.5 M56.5 12.5 Q62.5 17.5 68.5 20.5 Q62 23.5 55.8 28.8"
                  fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <h2>第 2 名　乙（0.90）</h2>
          <p>表一第 3 行适用于未到期但<em>已被预约</em>的普通图书。按这一条，读者无法续借。</p>
        </section>
      </div>
    </div>

    <div v-else class="ranking results">
      <div>
        <h2>题 2 的模型重排结果</h2>
        <LabShot file="p17-rerank-reserved.jpg" :crop="[429,52,355,286]" :width="394" alt="模型重排前两项的界面展示分分别为 0.95 和 0.90"/>
        <p class="impact">已预约题应选<em>第 2 名的乙</em>。</p>
      </div>
      <div>
        <h2>目标条款在三种配置下的名次</h2>
        <table class="lab-table">
          <colgroup><col style="width: 338px"><col><col></colgroup>
          <thead><tr><th>排序配置</th><th>题 1 无人预约（甲）</th><th>题 2 已预约（乙）</th></tr></thead>
          <tbody>
            <tr v-for="c in configs" :key="c.label">
              <th>{{ c.label }}</th><td>第 {{ c.q1 }} 名</td><td><em>第 {{ c.q2 }} 名</em></td>
            </tr>
          </tbody>
        </table>
        <p class="metrics">每组 n = 2　　<em>Hit@1 = 1/2</em>　　<em>Hit@3 = 2/2</em></p>
        <p class="limit">Hit@K 衡量目标条款进入前 K 名的比例，答复还需另行核对。</p>
        <p class="limit">两题措辞有差异，样本量不足以判断策略的总体优劣。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ranking { display: grid; margin-top: 34px; gap: 44px; }
.ranking h2 { font-size: 23px; font-weight: 700; margin-bottom: 14px; }
.setup { grid-template-columns: 504px 1fr; }
.setup .config { font-size: 20px; margin-top: 11px; }
.setup .lab-list { gap: 26px; align-content: start; }
.setup .lab-list dd { font-size: 24px; font-weight: 600; }
.prompt-turn { display: flex; gap: 10px; align-items: center; }
.setup .lab-list .target { margin-top: 16px; color: var(--muted); font-size: 21px; font-weight: 400; }
.ranked { grid-template-columns: 452px 1fr; gap: 80px; }
.pairs { padding-top: 48px; }
.pairs section { position: relative; height: 182px; display: flex; flex-direction: column; justify-content: center; }
.pairs section + section { border-top: 1.5px solid var(--rule); }
.pairs .pair-link { position: absolute; left: -80px; top: calc(50% - 20px); width: 80px; height: 40px; }
.pairs p { font-size: 23px; }
.pairs .opposite { color: #b42318; }
.results { grid-template-columns: 394px 1fr; }
.results .impact { margin-top: 20px; font-size: 22px; font-weight: 600; }
.results .lab-table :is(th, td) { font-size: 19px; padding: 13px 6px; }
.results .lab-table thead th { font-size: 17px; }
.results .lab-table th:not(:first-child), .results .lab-table td { text-align: right; }
.results .metrics { font-size: 22px; font-weight: 700; margin-top: 24px; }
.results .limit { margin-top: 13px; font-size: 20px; }
</style>
