<script setup>
import DialogueAvatar from './DialogueAvatar.vue'
import FlowArrow from './FlowArrow.vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()

const checkpoints = [
  {
    no: '1',
    cx: 294,
    auth: '查阅制度',
    writeSide: false,
    action: '核对规则',
    source: '制度与房间目录',
    state: '核对容量和预订资格',
  },
  {
    no: '2',
    cx: 534,
    auth: '日历只读权限',
    writeSide: false,
    action: '查询空闲',
    source: '只读日历接口',
    state: '查询时 A301 空闲',
  },
  {
    no: '3',
    cx: 800,
    auth: '本人确认与写授权',
    writeSide: true,
    action: '用户确认',
    source: '核准日期 / 房间 / 时段',
    state: '未确认则停止提交',
  },
  {
    no: '4',
    cx: 1072,
    auth: '服务端校验与落库',
    writeSide: true,
    action: '提交请求',
    source: '发起日历写入请求',
    state: '等待服务端返回结果',
  },
]

const outcomes = [
  {
    cond: '预订成功',
    subCond: '取得可信回执',
    y: 462,
    headline: '核验服务端回执后，再告知用户预订成功',
    detail: '核对回执中的房间、时段和预订编号。',
  },
  {
    cond: '预订冲突',
    subCond: '取得冲突返回',
    y: 532,
    headline: '告知用户房间已被占用，提供备选方案',
    detail: '用户重新确认后才可提交新的预订请求。',
  },
  {
    cond: '请求超时',
    subCond: '未获可信结果',
    y: 602,
    headline: '结果未知，先核对预订记录，勿盲目重发',
    detail: '服务端可能已经完成预订。如果仍查不到结果，转交人工处理。',
  },
]

</script>

<template>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="会议室预约双轨时间轴（授权条件轨与业务状态轨）、并发竞态窗口与应用端提交后结果核验三类观察分支图">
    <title>会议室预约的状态演进与权限控制</title>
    <desc v-if="step === 0">独立迁移设计示例（未接真实日历）：双轨时间轴区分核对规则、只读查空闲、本人确认加写授权与服务端最终校验落库；下部从应用端提交后结果核验引出本课三类重点结果，首先明确成功须取得并核验服务端可信回执。</desc>
    <desc v-else-if="step === 1">高亮查询空闲与提交之间的并发竞态窗口，展开预订冲突分支：取得服务端冲突返回后，旧空闲结果已失效，须告知并给备选、重经用户确认、不得自动改订。</desc>
    <desc v-else>展开超时/结果未知分支（应用端未获可信结果的观察态，不同于已确认失败，且可能与服务端实际成功或失败并存）：先查权威记录核对，仍未知不盲报成败、不盲目重发，必要时转人工，并交代条件化幂等边界。</desc>

    <DialogueAvatar speaker="user" x="64" y="141"/>
    <text x="116" y="171" class="heavy" style="font-size:26px">明天 15:00–16:00，帮我们 6 个人订 A301。</text>
    <g>
      <text x="76" y="248" class="hint heavy" style="font-size:19px">授权与条件</text>
      <text x="76" y="322" class="hint heavy" style="font-size:19px">动作与状态</text>
      <!-- Horizontal track separator & main timeline axis -->
      <path v-for="(cp, i) in checkpoints" :key="'axis-' + cp.no"
            :d="`M${i ? checkpoints[i - 1].cx + 18 : 204} 284H${cp.cx - 18}`" class="line"/>
      <FlowArrow :points="[[checkpoints.at(-1).cx + 18, 284], [1184, 284]]" :head="14"/>

      <!-- Explicit Read -> Write authorization boundary line between CP2 (534) and CP3 (800) -->
      <path d="M656 208V274 M656 294V370" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="5 4"/>
      <text x="656" y="198" text-anchor="middle" class="accent heavy" style="font-size:19px">读写权限分界</text>
      <g v-for="(cp, i) in checkpoints" :key="cp.no">
        <text :x="cp.cx" y="248" text-anchor="middle" style="font-size:19px"
              :class="cp.writeSide ? 'accent heavy' : 'heavy'">{{ cp.auth }}</text>
        <!-- Timeline node circle with step index -->
        <circle :cx="cp.cx" cy="284" r="13"
                :fill="(step === 0 && cp.writeSide) || (step === 1 && (i === 1 || i === 3)) || (step === 2 && i === 3) ? 'var(--blue)' : '#141923'"/>
        <text :x="cp.cx" y="290" text-anchor="middle" style="font-size:17px; fill:#FFFFFF" class="heavy">{{ cp.no }}</text>

        <!-- Lower track: Business action + source + state -->
        <text :x="cp.cx" y="321" text-anchor="middle" class="heavy"
              :class="{ accent: (step === 0 && i >= 2) || (step === 1 && (i === 1 || i === 3)) }"
              style="font-size:22px">{{ cp.action }}</text>
        <text :x="cp.cx" y="345" text-anchor="middle" class="hint" style="font-size:17px">{{ cp.source }}</text>
        <text :x="cp.cx" y="367" text-anchor="middle" class="source" style="font-size:17px">{{ cp.state }}</text>
      </g>

      <!-- Concurrent Race Window Bracket (CP2 x=534 to CP4 x=1072) — revealed & focused in step 1 -->
      <g v-if="step === 0">
        <text x="640" y="404" text-anchor="middle" class="source" style="font-size:16.5px">
          能否预订成功，取决于提交时的校验结果。
        </text>
      </g>
      <g v-else>
        <!-- The two tips mark the query and the submission. Keep the label clear of both arms. -->
        <path d="M534 377 C534 391 541 395 558 396 Q594 398 644 396
                 M962 396 Q1003 398 1047 396 C1064 395 1072 390 1072 377"
              fill="none" stroke-linecap="round" :stroke="step === 1 ? 'var(--blue)' : 'var(--line)'"
              :stroke-width="step === 1 ? 3 : 2"/>
        <path d="M656 380 Q799 378.5 950 380 C961 380 963 386 963 396
                 Q963 412 950 412 Q804 414 656 412 Q643 412 643 396 Q643 380 656 380Z"
              :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : 'var(--rule)'" stroke-width="1.5"/>
        <text x="803" y="402" text-anchor="middle" style="font-size:17px"
              :class="step === 1 ? 'accent heavy' : 'hint heavy'">
          查到空闲后，其他人仍可能抢先预订。
        </text>
      </g>
    </g>

    <!-- ==================== LOWER ZONE: APPLICATION-SIDE POST-SUBMIT VERIFICATION & 3 OBSERVABLE OUTCOMES ==================== -->
    <g transform="translate(0 30)">
      <!-- Left Origin Node: Application-side post-submit result verification (G4-R04: separates server commit fact from caller observation) -->
      <rect x="64" y="472" width="198" height="120" rx="10" fill="#F8FAFC" stroke="#141923" stroke-width="1.8"/>
      <text x="163" y="524" text-anchor="middle" class="heavy" style="font-size:19.5px">提交后结果核验</text>
      <text x="163" y="555" text-anchor="middle" class="accent heavy" style="font-size:16.5px">以服务端记录为准</text>

      <!-- Each outcome has its own port. Only the timeout path is dashed. -->
      <g v-for="(out, i) in outcomes.slice(0, step + 1)" :key="out.cond">
        <!-- Branch line from origin box to condition pill -->
        <FlowArrow :points="i === 1 ? [[268, 532], [305, 532]]
                                 : [[268, 502 + 30 * i], [284, 502 + 30 * i], [284, out.y], [305, out.y]]"
                   :color="step === i ? 'var(--blue)' : 'var(--line)'"
                   :dash="i === 2 ? '6 4' : null" :weight="step === i ? 3.5 : 2.5" :head="11"/>

        <!-- Outcome condition pill -->
        <rect x="312" :y="out.y - 26" width="162" height="52" rx="9"
              :fill="step === i ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === i ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === i ? 2 : 1.4"/>
        <text x="393" :y="out.y - 2" text-anchor="middle" style="font-size:19px"
              :class="step === i ? 'accent heavy' : 'heavy'">{{ out.cond }}</text>
        <text x="393" :y="out.y + 19" text-anchor="middle" style="font-size:16px"
              :class="step === i ? 'accent' : 'source'">{{ out.subCond }}</text>

        <!-- Short connector to handling box -->
        <FlowArrow :points="[[484, out.y], [502, out.y]]" kind="chevron" :head="12"
                   :color="step === i ? 'var(--blue)' : 'var(--line)'"/>

        <!-- Outcome handling & verification card -->
        <rect x="512" :y="out.y - 29" width="704" height="58" rx="9"
              :fill="step === i ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === i ? 'var(--blue)' : '#CFD7E2'"
              :stroke-width="step === i ? 1.8 : 1.3"/>
        <text x="530" :y="out.y - 4" class="heavy" :class="{ accent: step === i }" style="font-size:19.5px">
          {{ out.headline }}
        </text>
        <text x="530" :y="out.y + 20" class="hint" style="font-size:17px">{{ out.detail }}</text>
      </g>
    </g>
  </svg>
</template>
