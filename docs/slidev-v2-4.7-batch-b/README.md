# Dify 沙龙 4.7 · A01–A04 局部修正与 B 批 10 页实验证据修订验收记录

**实施基线**：[1a416c4](https://github.com/xupengfeng/Dify_salong/commit/1a416c4c666910812c86a3e81c2366fa8acc7302)（A 批 16 页评审通过基线）  
**实施依据**：[4.7 知识专项评审与分批修订实施方案](../沙龙第四阶段4.7知识专项评审与分批修订实施方案.md) · [40 页知识专项台账](../沙龙第四阶段4.7知识内容专项审查与修订台账.md) · [V01–V16 本机实测记录](../runs/2026-12-15-p29-p34/README.md) · [核心技术证据与来源台账](../沙龙核心技术证据与来源台账.md)  
**修订范围**：
- **A01–A04 局部精确措辞修正**：P12、P13、P21、P24（其中 P12/P21/P24 更新组件与备注，P13 收紧备注中实测版本范围）
- **B 批实验证据页 10 页**：P25–P32、P34–P35 对应 Vue 组件及 [slides.md](../../materials/slidev-v2/slides.md) 讲者备注  
**历史基线保持**：[40 页初稿图册](../slidev-v2-p01-p40/README.md)、[P23 P0 修复记录](../slidev-v2-p23-fix/README.md)、[A 批验收记录](../slidev-v2-4.7-batch-a/README.md) 及历次阶段播放包均原样保留

---

## 一、构建、工程一致性与双分辨率验收总览

| 核验维度 | 核验结果 | 说明 |
| --- | --- | --- |
| 生产构建 | **通过** | Node.js 22.12.0 / Slidev 52.14.2，`npm run build` 0 报错（8.32s）；未引入冗余 KaTeX 字体资源（0 个 KaTeX 文件） |
| 页数、揭示与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页、84 次揭示、124 个投影状态**；B 批未增减揭示步数，40 页 `[click]` 标记与 frontmatter 100% 一致 |
| UnoCSS 冲突扫描 | **通过（0 冲突）** | 延续 P23 专用类名原则（如 `.lab-nowrap`、`.eval-premise`、`.prompt-rules`、`.diag-matrix`），全工程 40 个组件 0 冲突 |
| 1280×720 全状态渲染 | **通过（41/41 态）** | Chrome CDP 实测 13 个视觉变更页（A01/A03/A04 3 页 ＋ B 批 10 页）全部 41 个画面；自动几何越界与 `.summary` 遮挡检测捕捉并清零 P27/P31 间距重叠，终版 0 项异常 |
| 960×540 缩屏核验 | **通过（13/13 末态）** | 全部 13 页最密末态在 960×540 下 0 裁剪、0 溢出、0 重叠 |
| 键盘回退核验 | **通过（13/13 页）** | 每页 `ArrowRight` 推进至末态后再经 `ArrowLeft` 逐级回退至态 0，URL 与画面状态均准确复原 |
| 相邻未改动页核验 | **通过（4/4 页）** | 抽查 P13、P23、P33、P36，渲染与页眉页码未受任何影响 |

---

## 二、A01–A04 局部精确措辞修正落实核对

| 编号 | 页面 | 原表述问题 | 本轮修正落实 | 渲染验证 |
| --- | --- | --- | --- | --- |
| **A01** | P12 [WorkflowTrace.vue](../../materials/slidev-v2/components/WorkflowTrace.vue) | “只可读上游已执行路径产生的变量”过于绝对 | 画面与备注改为：节点输出须满足执行与作用域条件，同时可按配置读取系统、环境及会话变量 | [p12-0](renders/p12-0.jpg) · [960](renders/960x540/p12-3.jpg) |
| **A02** | P13 [slides.md](../../materials/slidev-v2/slides.md) | 备注将“两处 LLM 均有记忆”归入整个 V01–V16 范围 | 备注收紧限定为八节点与十节点版本（V05–V16）；明确 V01 四节点版与 V02–V04 七节点版不存在查询改写节点 | [相邻页 p13-0](renders/adjacent/p13-0.jpg) |
| **A03** | P21 [AnswerTrace.vue](../../materials/slidev-v2/components/AnswerTrace.vue) | “成组用例评价才能验证整体可靠”结论偏强 | 画面末步与备注改为“通过成组测试评价应用在指定测试范围内的可靠性” | [p21-4](renders/p21-4.jpg) · [960](renders/960x540/p21-4.jpg) |
| **A04** | P24 [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) | “实线 · 互斥执行路径”“IF 跳过 LLM”表述不够精确 | 图例改为“控制流（实线 · 分支出口互斥）”，态 3 与备注改为“IF 仅跳过回答 LLM（前置分类与改写仍可已执行）” | [p24-3](renders/p24-3.jpg) · [960](renders/960x540/p24-3.jpg) |

---

## 三、技术表述修正约束（K06–K07）落实核对

| 编号 | 页面 | 实施方案约束口径 | 本轮落实情况 |
| --- | --- | --- | --- |
| **K06** | P25 | 无管理员角色直接证据时，画面及备注写“本机已有编辑权限的工作区”；已有模型与资源配置不代表普通成员具有同样权限或能够调用 | **已落实**：[LabStart.vue](../../materials/slidev-v2/components/LabStart.vue) 图题与右侧条款均写明“本机已有编辑权限的工作区”“能见模型与资源配置，不代表普通成员具备同等权限或能调用”；显式转写三类模型（`DeepSeek Flash` / `BGE-M3` / `bge-reranker-v2-m3`）并消除 `表一第 2 行` 断行 |
| **K07** | P35 | 不绝对承诺 `.ifpkg`/YAML 不含外部凭据，也不将导出内容简化为仅节点编排；当前历史包不含指南全文与索引；导出前须确认关闭密钥导出并检查敏感信息、资源依赖与版本；目标环境重绑资源与权限 | **已落实**：[AppHandoff.vue](../../materials/slidev-v2/components/AppHandoff.vue) 态 1 明确历史 `.ifpkg`（DSL 0.7.0）含应用定义与资源引用、不含指南全文与索引，可按需导发布版或草稿并可显式导 YAML；明示“不可默认包内无凭据，须确认关闭密钥导出并人工核查敏感文本、资源依赖与版本差异”；备注同步引证 `AppExportQuery`（`include_secret`）与 `app_dsl_service.py` 源码口径 |

---

## 四、B 批 10 页逐页落实清单与渲染图册

| 页码与组件 | 揭示步数 | 本轮实验证据深化与版面调整 | 状态渲染图（1280×720 / 960×540） |
| --- | ---: | --- | --- |
| **P25** [LabStart.vue](../../materials/slidev-v2/components/LabStart.vue) | 1 | 落实 **K06**，明确本机已有编辑权限与普通成员权限差异；增大 `models.jpg` 有效裁幅并在正文显式转写三类模型；用 `.lab-nowrap` 消除 `表一第 2 行` 断行 | [p25-0](renders/p25-0.jpg) → [p25-1](renders/p25-1.jpg) · [960](renders/960x540/p25-1.jpg) |
| **P26** [BuildLibrary.vue](../../materials/slidev-v2/components/BuildLibrary.vue) | 1 | 态 0 显性拆分 **分段规则 / 索引方式 / 库内检索配置** 三层（明示 `===CHUNK===` 优先划界且超长二次切分、独立于应用节点设置）；态 1 将配置直接对应到 `Chunk-03`（甲）与 `Chunk-04`（乙），强化“预览可见 ≠ 索引就绪” | [p26-0](renders/p26-0.jpg) → [p26-1](renders/p26-1.jpg) · [960](renders/960x540/p26-1.jpg) |
| **P27** [CompareLibraries.vue](../../materials/slidev-v2/components/CompareLibraries.vue) | 1 | 补充每库首位展示分（0.81 / 0.81 / 0.73）与单段完整性说明；增设实验比较边界条，明示 **A→A′ 同时改变清洗与分段不可拆分归因**，且 **向量分与混合分不跨策略横比** | [p27-0](renders/p27-0.jpg) → [p27-1](renders/p27-1.jpg) · [960](renders/960x540/p27-1.jpg) |
| **P28** [RankingEvidence.vue](../../materials/slidev-v2/components/RankingEvidence.vue) | 2 | **重点深化 1**：终屏顶部新增完整前提栏，同步保留 **两道原题原文、Top K = 3、分数阈值关闭、样本量 `n = 2`** 及第 3 项为第二节说明；明确 **Hit@1 / Hit@3 仅衡量候选覆盖、不能代替最终回答正确率**，且截看首位不等同重设 `K = 1` 重跑 | [p28-0](renders/p28-0.jpg) → [p28-1](renders/p28-1.jpg) → [p28-2](renders/p28-2.jpg) · [960](renders/960x540/p28-2.jpg) |
| **P29** [MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue) | 2 | 态 0 明确各节点核心变量；态 1 补齐 **两层检索参数**（B 库内混合 0.7/0.3、库内 `Top K = 3`；应用节点 `Top K = 4`；双层阈值关）与 **真实变量传递证据**（`sys.query` → `知识检索.result` 3 段 `#3 0.72865 / #4 0.69210 / #5 0.55621` → `LLM.text`）；态 2 强化 `#3`（库内编号）与 `表一第 2 行`（业务出处）区分 | [p29-0](renders/p29-0.jpg) → [p29-1](renders/p29-1.jpg) → [p29-2](renders/p29-2.jpg) · [960](renders/960x540/p29-2.jpg) |
| **P30** [IntentRouting.vue](../../materials/slidev-v2/components/IntentRouting.vue) | 3 | 态 0 明示 **问题分类器本身调用模型、直接回复短分支省去后续检索与回答 LLM**，以及画布绿标跨次累计须以运行记录为准；态 1–3 显性补充“分类器仅决定流程出口，不构成业务权限校验” | [p30-0](renders/p30-0.jpg) → [p30-1](renders/p30-1.jpg) → [p30-2](renders/p30-2.jpg) → [p30-3](renders/p30-3.jpg) · [960](renders/960x540/p30-3.jpg) |
| **P31** [RewriteHistory.vue](../../materials/slidev-v2/components/RewriteHistory.vue) | 3 | **重点深化 2**：展示依据实验记录归纳的 **两处提示收紧要点**（查询改写端与回答模型端，明示非原始完整 Prompt、同步修改不单归因）；末步将 **V10 分数与来源层级标注**（V10 应用检索节点返回的 B 库混合加权检索分，非 P18 教学分 / P28 重排分）置于右侧答复图下方，平衡两栏版面并突出“乙排第 2 仍答对” | [p31-0](renders/p31-0.jpg) → [p31-1](renders/p31-1.jpg) → [p31-2](renders/p31-2.jpg) → [p31-3](renders/p31-3.jpg) · [960](renders/960x540/p31-3.jpg) |
| **P32** [EvidenceGates.vue](../../materials/slidev-v2/components/EvidenceGates.vue) | 2 | 补写共享原问原文与“应用检索节点阈值均关闭”；主表增列 **库与库内阈值**（B 库关 / 原缺项库 0.99 / 新缺项库关）；显性区分 **确定性程序判空（IF，仅跳过回答 LLM，前置分类与改写仍已执行）** 与 **模型语义适用性判断（ELSE）**；明示改写微差与库实例不同不能量化阈值独立影响 | [p32-0](renders/p32-0.jpg) → [p32-1](renders/p32-1.jpg) → [p32-2](renders/p32-2.jpg) · [960](renders/960x540/p32-2.jpg) |
| **P34** [BoundaryChecks.vue](../../materials/slidev-v2/components/BoundaryChecks.vue) | 2 | **重点深化 3**：保留态 0–1 的 V15（用户条件缺失）与 V16（超出服务范围）实机证据，将态 2 重构为 **五类边界与故障统一诊断矩阵**（用户条件缺失 V15 / 超出服务范围 V16 / 检索成功但为空 V12 / 非空但缺适用依据 V13 / 接口调用失败 历史 HTTP 401）及对应优先诊断环节，减少与 P32 重复并衔接 P36；隔离展示历史 401 原图 | [p34-0](renders/p34-0.jpg) → [p34-1](renders/p34-1.jpg) → [p34-2](renders/p34-2.jpg) · [960](renders/960x540/p34-2.jpg) |
| **P35** [AppHandoff.vue](../../materials/slidev-v2/components/AppHandoff.vue) | 1 | 落实 **K07**，清晰隔离本批三份未发布草稿与历史已发布 Web 应用，完善导出对象与内容边界、分享前安全与依赖核查、目标环境跨环境复现条件，持续保留四项待验证边界 | [p35-0](renders/p35-0.jpg) → [p35-1](renders/p35-1.jpg) · [960](renders/960x540/p35-1.jpg) |

相邻页抽查图：[P13](renders/adjacent/p13-0.jpg) · [P23](renders/adjacent/p23-0.jpg) · [P33](renders/adjacent/p33-0.jpg) · [P36](renders/adjacent/p36-0.jpg)

---

## 五、当前进度与待验边界

- **知识修订累计进度**：**26 / 31 页（83.9%）**（A 批 16 页已完成并落实 A01–A04；B 批 10 页本轮完成；剩余 C 批 P36–P39 共 4 页、D 批 P40 共 1 页，另有 9 页保留原知识主干）。
- **未变待验项**：新草稿发布、导出、普通成员权限/并发、实际课堂计时、跨环境复现与真人试讲仍按原证据口径保持为待验证；本地 6 个未提交环境/部署文件及历史初稿图册均未被触碰。
