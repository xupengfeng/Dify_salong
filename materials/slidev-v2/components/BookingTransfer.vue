<script setup>
import { useId } from 'vue'
import { useSlideContext } from '@slidev/client'

const { $clicks: step } = useSlideContext()
const tipLine = 'p38-tip-line-' + useId()
const tipBlue = 'p38-tip-blue-' + useId()

const checkpoints = [
  {
    no: '1',
    cx: 286,
    auth: '静态制度 · 无写权限',
    writeSide: false,
    action: '核对规则',
    source: '制度与房间目录',
    state: '核验 6 人容量与资格',
  },
  {
    no: '2',
    cx: 528,
    auth: '只读权限（Read）',
    writeSide: false,
    action: '查询空闲',
    source: '只读日历接口',
    state: '查询时 A301 空闲',
  },
  {
    no: '3',
    cx: 796,
    auth: '本人确认 ＋ 写授权',
    writeSide: true,
    action: '用户确认',
    source: '核准日期 / 房间 / 时段',
    state: '未确认则停止提交',
  },
  {
    no: '4',
    cx: 1068,
    auth: '服务端校验与落库',
    writeSide: true,
    action: '提交请求',
    source: '发起日历写入请求',
    state: '待服务端检查裁决',
  },
]

const outcomes = [
  {
    cond: '已确认成功',
    subCond: '取得可信回执',
    y: 460,
    headline: '取得服务端可信回执并核验后再告知成功',
    detail: '须核对房间、时段与预订编号；模型答复或旧查询结果均不构成预订成功凭据。',
  },
  {
    cond: '已确认冲突',
    subCond: '取得冲突返回',
    y: 532,
    headline: '旧空闲结果已因并发失效，不得自动改订',
    detail: '向用户说明冲突原因并给出备选方案，必须经用户重新确认后再发起新请求。',
  },
  {
    cond: '超时 · 结果未知',
    subCond: '未获可信结果',
    y: 604,
    headline: '调用方观察态（≠ 失败）：先查权威记录核对',
    detail: '可能与服务端成功或失败并存；核对后仍未知时不盲报成败、不盲目重发，必要时转人工。',
  },
]

const conclusions = [
  '读权限仅查时点状态；提交写入前须本人确认与写授权，且以应用端核验服务端可信回执为准。',
  '查询与提交之间存在并发竞态窗口；收到冲突返回时须告知并重经用户确认，不得自动改订。',
  '超时/结果未知属应用端未获可信结果的观察态（≠ 失败）；先查权威记录核对，未明不盲重发。',
]
</script>

<template>
  <p class="scope">独立迁移设计 · 未接真实日历</p>
  <svg class="lesson-figure" viewBox="0 0 1280 720" role="img" aria-label="会议室预约双轨时间轴（授权条件轨与业务状态轨）、并发竞态窗口与应用端提交后结果核验三类观察分支图">
    <title>会议室预约的状态演进与权限控制</title>
    <desc v-if="step === 0">独立迁移设计示例（未接真实日历）：双轨时间轴区分核对规则、只读查空闲、本人确认加写授权与服务端最终校验落库；下部从应用端提交后结果核验引出本课三类重点结果，首先明确成功须取得并核验服务端可信回执。</desc>
    <desc v-else-if="step === 1">高亮查询空闲与提交之间的并发竞态窗口，展开已确认冲突分支：取得服务端冲突返回后，旧空闲结果已失效，须告知并给备选、重经用户确认、不得自动改订。</desc>
    <desc v-else>展开超时/结果未知分支（应用端未获可信结果的观察态，不同于已确认失败，且可能与服务端实际成功或失败并存）：先查权威记录核对，仍未知不盲报成败、不盲目重发，必要时转人工，并交代条件化幂等边界。</desc>
    <defs>
      <marker :id="tipLine" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#66758A"/>
      </marker>
      <marker :id="tipBlue" markerWidth="11" markerHeight="10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0.8L10.5 5L0 9.2Z" fill="#0033FF"/>
      </marker>
    </defs>

    <!-- ==================== TOP INDEPENDENT SCENARIO BANNER ==================== -->
    <g>
      <rect x="64" y="150" width="122" height="28" rx="14" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.3"/>
      <text x="125" y="170" text-anchor="middle" class="accent heavy" style="font-size:15.5px">独立假设场景</text>
      <text x="198" y="173" class="heavy" style="font-size:24px">明天 15:00–16:00，帮我们 6 个人订 A301。</text>
      <text x="1216" y="171" text-anchor="end" class="source" style="font-size:15.5px">
        须按实际时区解析“明天” · 独立于 P19/P20 已占用场景
      </text>
    </g>

    <!-- ==================== UPPER ZONE: DUAL-TRACK TIMELINE (AUTH TRACK + BUSINESS STATE TRACK) ==================== -->
    <g>
      <rect x="64" y="192" width="1152" height="224" rx="12" fill="#FFFFFF" stroke="#CFD7E2" stroke-width="1.6"/>

      <!-- Left dual-track labels -->
      <rect x="80" y="216" width="110" height="44" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="135" y="236" text-anchor="middle" class="hint heavy" style="font-size:15px">上轨</text>
      <text x="135" y="253" text-anchor="middle" class="source" style="font-size:13.5px">授权与条件</text>

      <rect x="80" y="308" width="110" height="48" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
      <text x="135" y="330" text-anchor="middle" class="hint heavy" style="font-size:15px">下轨</text>
      <text x="135" y="348" text-anchor="middle" class="source" style="font-size:13.5px">动作与状态</text>

      <!-- Horizontal track separator & main timeline axis -->
      <line x1="204" y1="284" x2="1174" y2="284" stroke="#66758A" stroke-width="2.6" :marker-end="`url(#${tipLine})`"/>

      <!-- Explicit Read -> Write authorization boundary line between CP2 (528) and CP3 (796) -->
      <line x1="652" y1="204" x2="652" y2="366" stroke="var(--blue)" stroke-width="1.6" stroke-dasharray="5 4"/>
      <rect x="590" y="198" width="124" height="22" rx="11" fill="var(--tint)" stroke="var(--blue)" stroke-width="1.1"/>
      <text x="652" y="214" text-anchor="middle" class="accent heavy" style="font-size:13.5px">读 → 写权限边界</text>

      <!-- Four continuous timeline checkpoints -->
      <g v-for="(cp, i) in checkpoints" :key="cp.no">
        <!-- Upper track: Authorization & precondition pill -->
        <rect v-if="i !== 2" :x="cp.cx - 88" y="222" width="176" height="36" rx="8"
              :fill="cp.writeSide && step === 0 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="cp.writeSide && step === 0 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.3"/>
        <text v-if="i !== 2" :x="cp.cx" y="246" text-anchor="middle" style="font-size:15.5px"
              :class="cp.writeSide && step === 0 ? 'accent heavy' : 'hint heavy'">{{ cp.auth }}</text>

        <!-- CP3: Authorization gate anchored with G1 shield icon (p39-scope.png) — NEVER implying pre-commit success -->
        <g v-if="i === 2">
          <rect :x="cp.cx - 108" y="218" width="216" height="44" rx="8"
                :fill="step === 0 ? 'var(--tint)' : '#F8FAFC'"
                :stroke="step === 0 ? 'var(--blue)' : '#66758A'" stroke-width="1.6"/>
          <image href="/art/p39-scope.png" :x="cp.cx - 99" y="223" width="32" height="34" preserveAspectRatio="xMidYMid meet"/>
          <text :x="cp.cx + 18" y="246" text-anchor="middle" style="font-size:15.5px"
                :class="step === 0 ? 'accent heavy' : 'heavy'">{{ cp.auth }}</text>
        </g>

        <!-- Timeline node circle with step index -->
        <circle :cx="cp.cx" cy="284" r="12"
                :fill="(step === 0 && cp.writeSide) || (step === 1 && (i === 1 || i === 3)) || (step === 2 && i === 3) ? 'var(--blue)' : '#141923'"/>
        <text :x="cp.cx" y="289" text-anchor="middle" style="font-size:14px; fill:#FFFFFF" class="heavy">{{ cp.no }}</text>

        <!-- Lower track: Business action + source + state -->
        <text :x="cp.cx" y="320" text-anchor="middle" class="heavy"
              :class="{ accent: (step === 0 && i >= 2) || (step === 1 && (i === 1 || i === 3)) }"
              style="font-size:19.5px">{{ cp.action }}</text>
        <text :x="cp.cx" y="343" text-anchor="middle" class="hint" style="font-size:15px">{{ cp.source }}</text>
        <text :x="cp.cx" y="363" text-anchor="middle" class="source" style="font-size:14.5px">{{ cp.state }}</text>
      </g>

      <!-- Concurrent Race Window Bracket (CP2 x=528 to CP4 x=1068) — revealed & focused in step 1 -->
      <g v-if="step === 0">
        <text x="640" y="399" text-anchor="middle" class="source" style="font-size:15.5px">
          顺序检查点：查询空闲（②）仅反映当时快照；提交请求（④）须由服务端最终校验落库。
        </text>
      </g>
      <g v-else>
        <!-- Bracket joins cleanly into the left & right edges of the race-window pill (zero text crossing) -->
        <path d="M528 372V390H542 M1054 390H1068V372" fill="none"
              :stroke="step === 1 ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === 1 ? 2.4 : 1.6"/>
        <rect x="542" y="376" width="512" height="28" rx="14"
              :fill="step === 1 ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === 1 ? 'var(--blue)' : '#CBD5E1'" stroke-width="1.3"/>
        <text x="798" y="395" text-anchor="middle" style="font-size:15px"
              :class="step === 1 ? 'accent heavy' : 'hint heavy'">
          并发竞态窗口：查询时空闲 → 提交前可能已被占用（旧空闲不构成保证）
        </text>
      </g>
    </g>

    <!-- ==================== LOWER ZONE: APPLICATION-SIDE POST-SUBMIT VERIFICATION & 3 OBSERVABLE OUTCOMES ==================== -->
    <g>
      <!-- Left Origin Node: Application-side post-submit result verification (G4-R04: separates server commit fact from caller observation) -->
      <rect x="64" y="478" width="186" height="108" rx="10" fill="#F8FAFC" stroke="#141923" stroke-width="1.8"/>
      <text x="157" y="505" text-anchor="middle" class="heavy" style="font-size:18px">提交后结果核验</text>
      <text x="157" y="527" text-anchor="middle" class="accent heavy" style="font-size:15px">（应用端观察）</text>
      <text x="157" y="551" text-anchor="middle" class="hint" style="font-size:14.5px">请求提交 ≠ 实际落库</text>
      <text x="157" y="573" text-anchor="middle" class="source" style="font-size:13.5px">三类重点结果（非穷举）</text>

      <!-- Branching orthogonal paths to revealed outcome rows -->
      <g v-for="(out, i) in outcomes.slice(0, step + 1)" :key="out.cond">
        <!-- Branch line from server verdict box to condition pill -->
        <path :d="i === 1 ? `M250 532H292` : `M250 532H272V${out.y}H292`"
              :stroke-dasharray="i === 2 ? '6 4' : 'none'"
              :class="step === i ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === i ? tipBlue : tipLine})`"/>

        <!-- Outcome condition pill -->
        <rect x="296" :y="out.y - 24" width="144" height="48" rx="9"
              :fill="step === i ? 'var(--tint)' : '#F8FAFC'"
              :stroke="step === i ? 'var(--blue)' : '#66758A'"
              :stroke-width="step === i ? 2 : 1.4"/>
        <text x="368" :y="out.y - 2" text-anchor="middle" style="font-size:16.5px"
              :class="step === i ? 'accent heavy' : 'heavy'">{{ out.cond }}</text>
        <text x="368" :y="out.y + 17" text-anchor="middle" style="font-size:13.5px"
              :class="step === i ? 'accent' : 'source'">{{ out.subCond }}</text>

        <!-- Short connector to handling box -->
        <path :d="`M440 ${out.y}H464`" :class="step === i ? 'emphasis' : 'line'"
              :marker-end="`url(#${step === i ? tipBlue : tipLine})`"/>

        <!-- Outcome handling & verification card -->
        <rect x="468" :y="out.y - 28" width="748" height="56" rx="9"
              :fill="step === i ? '#FFFFFF' : '#F8FAFC'"
              :stroke="step === i ? 'var(--blue)' : '#CFD7E2'"
              :stroke-width="step === i ? 1.8 : 1.3"/>
        <text x="486" :y="out.y - 4" class="heavy" :class="{ accent: step === i }" style="font-size:18px">
          {{ out.headline }}
        </text>
        <text x="486" :y="out.y + 19" class="hint" style="font-size:15.5px">{{ out.detail }}</text>
      </g>
    </g>

    <!-- ==================== BOTTOM CONCLUSION & PERSISTENT ISOLATION / IDEMPOTENCY FOOTER ==================== -->
    <text x="64" y="662" class="heavy" :class="{ accent: step === 2 }" style="font-size:21px">{{ conclusions[step] }}</text>
    <text v-if="step < 2" x="64" y="692" class="source" style="font-size:16.5px">
      独立迁移设计示例 · 未接真实日历（与 P19/P20 已占用场景独立，非连续日历日志）；请求提交不等同于实际落库。
    </text>
    <text v-else x="64" y="692" class="source" style="font-size:16px">
      独立迁移设计示例 · 未接真实日历；仅当目标接口支持相应机制时讨论幂等键或请求号，不保证所有日历服务具备原子冲突或防重发能力。
    </text>
  </svg>
</template>
