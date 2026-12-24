<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import DialogueShot from './DialogueShot.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="同轮答复中的申请续借与核对到期日分别对应表一第 2 行与第二节原文">
    <title>跨段多依据回答与原文核验</title>
    <DialogueAvatar speaker="user" x="64" y="141"/>
    <text x="116" y="171" class="heavy" style="font-size:25px">
      普通图书还没到期，也没人预约。<tspan class="accent">① 在哪里申请续借？</tspan>
      <tspan dx="8" :style="{ fill: step ? '#11673E' : '#485568' }">② 提交后在哪里核对到期日？</tspan>
    </text>

    <g transform="translate(40 0)">
      <text x="64" y="225" class="heavy" style="font-size:22px">同一轮回答中的两项结论</text>
      <DialogueShot file="p33-cross.jpg" x="64" y="243" :width="390" :crop="[0, 0, 357, 379]"
                    :user-y="59" :assistant-y="170" alt="读者连续询问申请入口和到期日，助手在同一轮逐项答复"/>

      <!-- Anchor each number to the relevant paragraph. Leave a clear gap before both source images. -->
      <circle cx="479" cy="489" r="15" fill="#0033FF"/>
      <text x="479" y="495" text-anchor="middle" style="font-size:17px; fill:#FFF" class="heavy">1</text>
      <path class="source-arrow" stroke="var(--blue)"
            d="M501 489 C521 489.4 526 485 526 467
               C526.8 423 524.7 372 526 332 C526.5 314 530 308 551.5 309
               M539 301 Q545 306 551.5 309 Q545 312 539.5 317.5"/>
      <circle cx="479" cy="550" r="15" :fill="step ? '#11673E' : '#CBD5E1'"/>
      <text x="479" y="556" text-anchor="middle" style="font-size:17px; fill:#FFF" class="heavy">2</text>

      <text x="562" y="225" class="heavy" style="font-size:22px">
        <tspan class="accent">① 申请续借</tspan>　片段 #3，第一节表一第 2 行
      </text>
      <svg x="562" y="243" width="444" height="132" viewBox="0 40 354 105" overflow="hidden">
        <image href="/practicum/p33-apply.jpg" width="354" height="145"/>
      </svg>
      <text x="1018" y="270" class="hint" style="font-size:19px">普通图书</text>
      <text x="1018" y="305" class="hint" style="font-size:19px">尚未到期</text>
      <text x="1018" y="340" class="hint" style="font-size:19px">无人预约</text>
      <text x="562" y="412" class="heavy" style="font-size:21px">三项条件都满足，可在“我的借阅”选择“申请续借”。</text>

      <path d="M562 443H1176" class="fine"/>
      <g v-if="!step">
        <text x="562" y="530" class="heavy" style="font-size:24px">② 到期日是否更新，应该查哪段原文？</text>
        <text x="562" y="578" class="hint">表一第 2 行只给出了申请入口。</text>
      </g>
      <g v-else>
        <path class="source-arrow" stroke="#11673E"
              d="M501 550 Q524 544 551.5 550 M540 541 Q545 546 551.5 550 Q545 552.5 538 557"/>
        <text x="562" y="482" class="heavy" style="font-size:22px">
          <tspan style="fill:#11673E">② 核对到期日</tspan>　片段 #5，第二节
        </text>
        <svg x="562" y="498" width="444" height="104" viewBox="0 0 352 82" overflow="hidden">
          <image href="/practicum/p33-date.jpg" width="352" height="82"/>
        </svg>
        <text x="1018" y="540" class="heavy" style="font-size:19px; fill:#11673E">打开“借阅记录”</text>
        <text x="1018" y="575" class="hint" style="font-size:18px">核对到期日</text>
        <text x="562" y="646" class="heavy" style="font-size:21px">助手提供核对指引，实际到期日还需读者登录账户查看。</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.source-arrow {
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
