# Dify 沙龙 4.7 · G5 局部修正与技术绘图 G6（17 页常规核查与 T03）实施与验收记录

**前序源码基线**：[f906f6f](https://github.com/xupengfeng/Dify_salong/commit/f906f6fd63612aced8bb2e97f2bbd65e052cac14)（[3c43d57](https://github.com/xupengfeng/Dify_salong/commit/3c43d5796a246b521838bf735034ee59f048bb1f)） · **方案与评审基线**：[6cee32e](https://github.com/xupengfeng/Dify_salong/commit/6cee32ed7f90fc80cdd0af80611ae75dcb8859cb)（[1cc2891](https://github.com/xupengfeng/Dify_salong/commit/1cc289184998d28ad35bd73616264414818bce8f)） · **文字与知识冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f)  
**执行依据**：[4.7 G5 绘图评审与 G6 实施方案](../沙龙第四阶段4.7G5绘图评审与G6实施方案.md) · [4.7 文字专项评审与技术绘图实施方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md) · [G5 验收记录](../slidev-v2-4.7-g5/README.md) · [V01–V16 脱敏运行数据](../runs/2026-12-15-p29-p34/runs.json)

本批次以远端 `main` 最新基线 `6cee32e` 为工作起点，按实施方案既定顺序完成 **G5 局部修正（G5-R01–R03：P28、P29、P34，共 9 态）** 与 **G6 剩余 17 页常规核查（含落实 T03、P26 底栏孤字换行最小优化及 P40 滞后备注更新，共 45 态）**，计划核查与实测渲染覆盖 **20 页、54 个目标投影状态**，并同步完成 10 个保护/相邻页与 27 个 `960×540` 缩屏重点态回归（本轮合计归档 **91 张**渲染图）。全稿继续严格保持 **五章 40 页、100 分钟（含实操 40 分钟）、84 次页内揭示、124 个投影状态**；全程零新增或改绘原生实验截图、零改动 `docs/runs/` 原始台账与历史播放包、零对常规核查页作无必要重绘。本轮源码仅修改 **6 个文件**（5 个 Vue 组件与 `slides.md`）。

---

## 一、G5 遗留局部修正落实（G5-R01–R03，3 页 / 9 态）

保留 G5 已通过阶段评审的核心构图、原始实验数据与 3/3/3 态揭示节奏，逐项落实三项最小必要语义与拓扑修正，并同步组件 `<desc>`、画面结论及 `slides.md` 讲者备注。

| 编号 | 页面与修改范围 | 落实详情（对照原始台账核验） | 对应源码 |
| --- | --- | --- | --- |
| G5-R01 | P28 `step 1`（全 3 态复核） | 将排序原因强归因表述“与题干‘应到哪里续借’语义贴近而居首位，但业务条件与‘已被预约’相反”收敛为“**甲包含续借入口相关表述，本次排序居首，但预约条件与原问相反。**”；同步 `<desc>` 与 P28 讲者备注，不将排序原因推断写成已验证因果。完整保留 6 次历史 B 库召回原图、Top 3 顺次（`Chunk-03 → Chunk-04 → Chunk-05`）、`n = 2`、`Hit@1 = 1/2` 与 `Hit@3 = 2/2`。 | [RankingEvidence.vue](../../materials/slidev-v2/components/RankingEvidence.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G5-R02 | P29 `step 1–2`（全 3 态复核） | `step 1` 将 `知识检索.result` 下方标注由“实测返回 3 段全文（见下表）”改为“**实测返回 3 段（下表为内容摘要）**”；回答 LLM 框内标明“台账核实：原问与 3 段全文送达”；下表标题改为“**V01 候选台账（runs.json 核实 3 段全文送达模型；下表为分数转录与内容摘要）**”并增设表头列标（`位置 / 业务出处 / 分数转录 / 内容摘要（非完整载荷） / 适用核对`），继续准确转录 `runs.json` 三条分值（`#3 0.72865`、`#4 0.69210`、`#5 0.55621`）。`step 2` 将底栏结论由“同次问答与展开原文逐项吻合”限定为“**申请入口及三项条件与展开 #3 原文吻合；日期核验指引据第二节 #5（P33 另作双依据核验），无账户读写。**”，右下框同步注明 V01 未展开 `#5` 且二轮目视微调字号与右留白消除句末贴边；同步 `<desc>` 与 P29 讲者备注。 | [MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G5-R03 | P34 `step 0–2`（全 3 态复核） | `step 0` 将“知识库 B 完整返回 3 段”和底栏“即使知识库完整且 7 步运行成功”分别改为“**V15 检索返回 3 段（含相反条件规则 #3 甲 / #4 乙及 #5 第二节），与 V12 空数组不同**”与“**即使检索已有相关规则证据且 7 步完成，输入缺失关键条件时仍须追问确认，不得替读者猜测。**”，不以单次召回证明知识库整体完整。`step 1` 重构 V16 路径图：执行链在 `直接回复 3（✓ 第 3 步 · 终止）` 处彻底终止且**移除全部外向箭头**，经竖向虚线分隔条在右侧设立独立的“**本轮未执行区域（互斥分支）：改写 / 知识检索 / 回答 LLM**”，避免误读为直接回复后的后续节点。`step 2` 保留五类分组诊断矩阵及底部历史 HTTP 401 隔离区，在上方表头与 V12/V13 处置列显式注明“（本批成功运行；空/缺项仍须排查）”；同步 `<desc>` 与 P34 讲者备注。 | [BoundaryChecks.vue](../../materials/slidev-v2/components/BoundaryChecks.vue) · [slides.md](../../materials/slidev-v2/slides.md) |

### G5 局部修正前后对照（P28、P29、P34，共 9 态）

| 页面与状态 | 修正前（G5 · `f906f6f`） | 修正后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| P28 `step 0`–`step 2` | [g5/p28-1.jpg](../slidev-v2-4.7-g5/renders/p28-1.jpg) · [g5/p28-2.jpg](../slidev-v2-4.7-g5/renders/p28-2.jpg) | [p28-0](renders/p28-0.jpg) · [p28-1](renders/p28-1.jpg) · [p28-2](renders/p28-2.jpg) | [960/p28-0](renders/960x540/p28-0.jpg) · [960/p28-1](renders/960x540/p28-1.jpg) · [960/p28-2](renders/960x540/p28-2.jpg) |
| P29 `step 0`–`step 2` | [g5/p29-1.jpg](../slidev-v2-4.7-g5/renders/p29-1.jpg) · [g5/p29-2.jpg](../slidev-v2-4.7-g5/renders/p29-2.jpg) | [p29-0](renders/p29-0.jpg) · [p29-1](renders/p29-1.jpg) · [p29-2](renders/p29-2.jpg) | [960/p29-0](renders/960x540/p29-0.jpg) · [960/p29-1](renders/960x540/p29-1.jpg) · [960/p29-2](renders/960x540/p29-2.jpg) |
| P34 `step 0`–`step 2` | [g5/p34-0.jpg](../slidev-v2-4.7-g5/renders/p34-0.jpg) · [g5/p34-1.jpg](../slidev-v2-4.7-g5/renders/p34-1.jpg) · [g5/p34-2.jpg](../slidev-v2-4.7-g5/renders/p34-2.jpg) | [p34-0](renders/p34-0.jpg) · [p34-1](renders/p34-1.jpg) · [p34-2](renders/p34-2.jpg) | [960/p34-0](renders/960x540/p34-0.jpg) · [960/p34-1](renders/960x540/p34-1.jpg) · [960/p34-2](renders/960x540/p34-2.jpg) |

---

## 二、G6 十七页常规核查逐页判定与渲染证据（45 态）

按方案分三组完成 17 页共 45 个状态的源码检查、跨页一致性核对、双分辨率渲染扫描与目视复核。遵循“有真实必要才修改源码”原则：**2 页实施最小组件局部修正（P25 落实 T03、P26 消除终态底栏孤字换行）**、**1 页画面保留并同步更新滞后讲者备注（P40）**、**1 页源码保留并将首态底栏孤字换行登记延后至排版专项（P36）**、**其余 13 页完整保留零改动**。

### 2.1 第一组：P01–P13（9 页 / 26 态）

| 页码 / 组件 | 态数 | 判定 | 核查结论、保留依据与跨页衔接 | `1280×720` 全态图册 | `960×540` 重点态 |
| --- | ---: | --- | --- | --- | --- |
| P01 [TitlePage.vue](../../materials/slidev-v2/components/TitlePage.vue) | 1 | **保留** | Dify 标识、主副标题、案例副题与五章导览层级清晰、边距均衡；未因风格统一新增插图；备注与五章 40 页结构一致。 | [p01-0](renders/p01-0.jpg) | — |
| P02 [MeetingTasks.vue](../../materials/slidev-v2/components/MeetingTasks.vue) | 3 | **保留** | `step 0` 先呈现原文与规则提问而不泄底；`step 1` 一一对应小林周五前、小周“未明确”不补猜；`step 2` 止步符排除未决讨论“签到”。 | [p02-0](renders/p02-0.jpg) · [p02-1](renders/p02-1.jpg) · [p02-2](renders/p02-2.jpg) | [960/p02-2](renders/960x540/p02-2.jpg) |
| P03 [PlatformRoles.vue](../../materials/slidev-v2/components/PlatformRoles.vue) | 2 | **保留** | 右侧四类工程角色（终端产品、模型服务、代码框架、业务服务）与左侧 Dify 编排平台定位边界明确，底栏限定“同一产品可兼任多项职责”，与 P04/P06/P19 衔接一致。 | [p03-0](renders/p03-0.jpg) · [p03-1](renders/p03-1.jpg) | — |
| P05 [AppChoices.vue](../../materials/slidev-v2/components/AppChoices.vue) | 3 | **保留** | 明确限定 `Dify 1.18.0 经典工作室`；双维展开五类起点；底栏明确 Workflow/Chatflow 均可调工具或编排 Agent 节点，未混淆平台应用类型与通用 Agent 范式。 | [p05-0](renders/p05-0.jpg) · [p05-1](renders/p05-1.jpg) · [p05-2](renders/p05-2.jpg) | [960/p05-2](renders/960x540/p05-2.jpg) |
| P07 [ReleaseCycle.vue](../../materials/slidev-v2/components/ReleaseCycle.vue) | 3 | **保留** | 五阶段与逆向复测闭环清晰，区分草稿预览与已发布版本快照，下方案例显式标注“待核对清单（教学假设输出）”，未将历史发布混同为本轮新草稿已发布。 | [p07-0](renders/p07-0.jpg) · [p07-1](renders/p07-1.jpg) · [p07-2](renders/p07-2.jpg) | [960/p07-2](renders/960x540/p07-2.jpg) |
| P09 [PromptEvidence.vue](../../materials/slidev-v2/components/PromptEvidence.vue) | 3 | **保留** | 实机截图 `/evidence/meeting-prompt.jpg` 保持只读、外侧蓝括号零压图；将四类组成、依据核对与输出边界清晰分离，明确文本约定存在解析波动、结构化输出未开启。 | [p09-0](renders/p09-0.jpg) · [p09-1](renders/p09-1.jpg) · [p09-2](renders/p09-2.jpg) | [960/p09-2](renders/960x540/p09-2.jpg) |
| P11 [ModelOutputs.vue](../../materials/slidev-v2/components/ModelOutputs.vue) | 3 | **保留** | 先示三种输出形态再揭晓 Embedding / Rerank / LLM 职责；末态落点“重排衡量相关性；最终选用条款须逐项核对书种、到期与预约条件”，与 P16–P18、P28、P31 口径贯通。 | [p11-0](renders/p11-0.jpg) · [p11-1](renders/p11-1.jpg) · [p11-2](renders/p11-2.jpg) | [960/p11-2](renders/960x540/p11-2.jpg) |
| P12 [WorkflowTrace.vue](../../materials/slidev-v2/components/WorkflowTrace.vue) | 4 | **保留** | 原生画布 `/evidence/meeting-workflow.png` 等比展示，控制流（显式说明仅实测串行）与数据流（名称、类型、执行与作用域条件）分开标识，与 P21/P29/P30 变量核验逻辑一致。 | [p12-0](renders/p12-0.jpg) · [p12-1](renders/p12-1.jpg) · [p12-2](renders/p12-2.jpg) · [p12-3](renders/p12-3.jpg) | [960/p12-0](renders/960x540/p12-0.jpg) · [960/p12-3](renders/960x540/p12-3.jpg) |
| P13 [ConversationHistory.vue](../../materials/slidev-v2/components/ConversationHistory.vue) | 4 | **保留** | 逐态对比新会话与同会话条件演进，区分本轮输入、节点记忆（Memory）与显式会话变量；备注严格保护 K03/A02（历史导出配置与 V05–V16 实测不可互换，V01/V02–V04 无改写节点）。 | [p13-0](renders/p13-0.jpg) · [p13-1](renders/p13-1.jpg) · [p13-2](renders/p13-2.jpg) · [p13-3](renders/p13-3.jpg) | [960/p13-3](renders/960x540/p13-3.jpg) |

### 2.2 第二组：P22、P23、P25、P26（4 页 / 9 态，含 T03）

| 页码 / 组件 | 态数 | 判定 | 核查结论、局部修正详情与保护说明 | `1280×720` 全态图册 | `960×540` 重点态 |
| --- | ---: | --- | --- | --- | --- |
| P22 [ServiceScope.vue](../../materials/slidev-v2/components/ServiceScope.vue) | 2 | **保留** | 三列明确区分查规则（静态 L1 指南）、查个人记录（授权读取实时账户）与代办续借（业务写权限、用户确认与回执），与 P30/P34 边界完全一致。 | [p22-0](renders/p22-0.jpg) · [p22-1](renders/p22-1.jpg) | [960/p22-1](renders/960x540/p22-1.jpg) |
| P23 [AcceptanceCases.vue](../../materials/slidev-v2/components/AcceptanceCases.vue) | 3 | **保留（严格保护 P0）** | 零源码改动；保留 `.case-conditions`（无 `.fixed` 类名复用）；全 3 态条件条与用例表零重叠、零越界。 | [p23-0](renders/p23-0.jpg) · [p23-1](renders/p23-1.jpg) · [p23-2](renders/p23-2.jpg) | [960/p23-2](renders/960x540/p23-2.jpg) |
| P25 [LabStart.vue](../../materials/slidev-v2/components/LabStart.vue) | 2 | **局部修正（落实 T03）** | 将模型截图上方图注由“工作区模型 · 已有配置（权限核验独立于普通成员账号）”改为“**工作区模型 · 本机已有配置，普通成员权限须另行核验**”；`step 0`“前置连通核验”同步明确“**普通成员建应用/库、读共享 B 库、调模型及条款召回仍待实操账号逐项验证。**”；同步更新 `slides.md` P25 备注；自建、借用预建 B 库与观摩分类保持不变，原生截图未改。 | [p25-0](renders/p25-0.jpg) · [p25-1](renders/p25-1.jpg) | [960/p25-0](renders/960x540/p25-0.jpg) · [960/p25-1](renders/960x540/p25-1.jpg) |
| P26 [BuildLibrary.vue](../../materials/slidev-v2/components/BuildLibrary.vue) | 2 | **局部修正（最小排版优化）** | 三层配置（分段规则、索引方式、库内检索参数）及 Chunk-03/04 身份与 P15/P27/P29 吻合，原图未改。仅在局部样式增加 `.salon .summary { font-size: 23.5px; }`（零改文字内容），消除终态底栏末字“号。”孤字换行；双分辨率实测底栏均为 1 行。 | [p26-0](renders/p26-0.jpg) · [p26-1](renders/p26-1.jpg) | [960/p26-0](renders/960x540/p26-0.jpg) · [960/p26-1](renders/960x540/p26-1.jpg) |

### 2.3 第三组：P35、P36、P37、P40（4 页 / 10 态）

| 页码 / 组件 | 态数 | 判定 | 核查结论、保护项与处理记录 | `1280×720` 全态图册 | `960×540` 重点态 |
| --- | ---: | --- | --- | --- | --- |
| P35 [AppHandoff.vue](../../materials/slidev-v2/components/AppHandoff.vue) | 2 | **保留（保护 K07）** | 零源码改动；严格隔离本批三份未发布草稿与历史已发布应用/同工作区副本；保留 `.ifpkg`（DSL 0.7.0）、不含指南全文与索引、关闭密钥导出、人工敏感信息与资源依赖审查及“待验证”底栏边界。 | [p35-0](renders/p35-0.jpg) · [p35-1](renders/p35-1.jpg) | [960/p35-1](renders/960x540/p35-1.jpg) |
| P36 [ReliabilityReview.vue](../../materials/slidev-v2/components/ReliabilityReview.vue) | 2 | **源码保留（保护 K08）＋ 延后排版专项** | 零源码改动；严格保护 K08 三层状态徽标（`历史实测`、`后续实验复测`、`待执行`），与 P34 诊断矩阵分工清晰，未将扩样排序或补库复测写成已完成。**本轮目视复核发现 `step 0` 底栏末字“因。”存在孤字换行（`step 1` 为单行）**，登记转入下一阶段全稿页面排版专项统一收拢，不提前扩大本批源码改动面。 | [p36-0](renders/p36-0.jpg) · [p36-1](renders/p36-1.jpg) | [960/p36-1](renders/960x540/p36-1.jpg) |
| P37 [ChoiceMatrix.vue](../../materials/slidev-v2/components/ChoiceMatrix.vue) | 5 | **保留（保护矩阵）** | 零源码改动；完整保留六行五列选型矩阵及 5 态渐进焦点（单行横读 → 权限纵读 → 证据纵读 → 写系统变体 → 最小必要原则），与 P19/P20/P38 严格对齐，未改卡片化。 | [p37-0](renders/p37-0.jpg) · [p37-1](renders/p37-1.jpg) · [p37-2](renders/p37-2.jpg) · [p37-3](renders/p37-3.jpg) · [p37-4](renders/p37-4.jpg) | [960/p37-4](renders/960x540/p37-4.jpg) |
| P40 [CourseSources.vue](../../materials/slidev-v2/components/CourseSources.vue) | 1 | **画面保留（保护 K09）＋ 局部修正备注** | `CourseSources.vue` 零改动；经 `git ls-tree` 逐路径核验：锚定提交 `193c70ba05cc292dd30f0c0c265aaf5dc717d5d7` 下全部 12 处仓库文档路径存在，3 份本地离线 L1 语料（`guide-original.md`、`guide-clean.md`、`guide-limited.md`）完整打入 `dist/practicum/`，官方在线文档与本地离线资源区分明确。仅更新 `slides.md` P40 讲者备注滞后末句（移除“后续将进入技术绘图”，如实更新为技术绘图专项待评审收尾、后续推进页面排版、动画播放回归并重打最终离线包，明确历史离线包尚未重打）。 | [p40-0](renders/p40-0.jpg) | [960/p40-0](renders/960x540/p40-0.jpg) |

---

## 三、变更范围、素材溯源与非改动保护声明

- **实际变更源码文件（共 6 个）**：
  1. [RankingEvidence.vue](../../materials/slidev-v2/components/RankingEvidence.vue)（G5-R01：P28 `step 1` 收敛排序原因解释与 `<desc>`）
  2. [MinimalAssistant.vue](../../materials/slidev-v2/components/MinimalAssistant.vue)（G5-R02：P29 `step 1` 区分 3 段全文送达与下表分数转录/内容摘要、`step 2` 限定 `#3` 核验范围与 `#5` 指向并微调右下框边距）
  3. [BoundaryChecks.vue](../../materials/slidev-v2/components/BoundaryChecks.vue)（G5-R03：P34 `step 0` 收敛知识库完整性措辞、`step 1` 终止于直接回复 3 并独立“本轮未执行区域（互斥分支）”、`step 2` 明确 V12/V13 空/缺项仍须排查）
  4. [LabStart.vue](../../materials/slidev-v2/components/LabStart.vue)（G6 / T03：P25 落实现场图注与普通成员前置核验表述）
  5. [BuildLibrary.vue](../../materials/slidev-v2/components/BuildLibrary.vue)（G6：P26 仅微调 `.salon .summary` 字号至 `23.5px`，消除 `step 1` 孤字换行）
  6. [slides.md](../../materials/slidev-v2/slides.md)（同步 P25、P28、P29、P34、P40 五页讲者备注，零变动页数与 `[click]` 计数）
- **原件与素材溯源**：本批次不涉及新绘图立项，未新增、替换或修改任何 `public/practicum/`、`public/evidence/`、`public/art/` 图片或 `docs/runs/` 原始实验数据；全部原生 Dify 截图继续沿用前序 G1–G5 已核验的只读原件。
- **未改页与历史产物保护**：14 个 G6 保留组件（P01–P03、P05、P07、P09、P11–P13、P22、P23、P35–P37 及 P40 组件）与其余 20 个已完成重点图形组件零改动；`3e9efe4` 初稿包、`25cb91b` 知识版包、`478b3d6` 文字专项图册、G1–G5 验收图册、本地 6 个环境/部署文件及 `.mineru-service.lock` 均保持隔离未混入提交。

---

## 四、集中工程构建、双分辨率、几何穿字与键盘回归验收结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态资源 | **通过** | `npm run build` 退出码 `0`（Vite `12.75 s`）；`dist/` 中 `0` 个 KaTeX 冗余字体；`7` 枚 `/art/p39-*.png`、`3` 份 `/evidence/*`、`41` 份 `/practicum/*`（含全部 3 份 L1 `.md` 离线语料）完整打包 |
| 结构、备注与字号规范 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次揭示 / 124 个投影状态**；40 页讲者备注 `[click]` 标记与 frontmatter `clicks` 偏差 `0` 处；本批核查的全部 20 个组件（3 个 G5 修订页＋17 个 G6 常规核查页）无单位 SVG `font-size` 冲突 `0` 处 |
| `1280×720` 全态几何与穿字检测 | **通过（0 异常）** | 20 个核查页全部 **54 个目标状态**（G5 局部修正 9 态＋G6 常规核查 45 态）经无头 Edge CDP 全量采集与自动扫描：`0` 处 HTTP 404、`0` 处越界、`0` 处文本重叠、`0` 处破图、`0` 处原图宽高比失真、`0` 处实际裸线条穿字（原始路径采样检出的 P29-1 白底标签胶囊遮罩经目视确认为不透明白底胶囊覆于连线之上，无穿字）；P26 `step 1` 底栏视觉行数实测 `1` 行 |
| `960×540` 缩屏验收 | **通过（0 异常）** | 覆盖全部 9 个 G5 修订态及 18 个 G6 修改/密集/保护重点态共 **27 张**缩屏图，均 `0` 越界、`0` 重叠、`0` 破图、`0` 实际裸线条穿字；P26 `step 1` 缩屏底栏仍保持 `1` 行 |
| 保护页与相邻页回归核验 | **通过（0 异常）** | 实测渲染 10 个保护/相邻页终态（[P16](renders/adj-p16-2.jpg)、[P18](renders/adj-p18-3.jpg)、[P24](renders/adj-p24-3.jpg)、[P27](renders/adj-p27-1.jpg)、[P30](renders/adj-p30-3.jpg)、[P31](renders/adj-p31-3.jpg)、[P32](renders/adj-p32-2.jpg)、[P33](renders/adj-p33-1.jpg)、[P38](renders/adj-p38-2.jpg)、[P39](renders/adj-p39-1.jpg)，另 P23 与 P40 已纳入上方 54 态），均 `0` 越界、`0` 重叠、`0` 破图，无回归（路径采样中 P16 坐标背景网格与 P24/P32/P39 白底标签胶囊均经目视确认为既有设计，无裸线穿字） |
| 键盘前翻与回退验收 | **通过（20/20）** | 无头 Edge CDP 实测 `ArrowRight` / `ArrowLeft` 全程步进与回退：P28（`0↔2`）、P29（`0↔2`）、P34（`0↔2`）及 G6 全部 17 页（P01 `0`、P02 `0↔2`、P03 `0↔1`、P05 `0↔2`、P07 `0↔2`、P09 `0↔2`、P11 `0↔2`、P12 `0↔3`、P13 `0↔3`、P22 `0↔1`、P23 `0↔2`、P25 `0↔1`、P26 `0↔1`、P35 `0↔1`、P36 `0↔1`、P37 `0↔4`、P40 `0`）全部状态互异（`distinct=true`）且完全可逆（`reversible=true`） |

---

## 五、阶段收尾状态、延后排版清单与未验项边界

- **技术绘图专项覆盖进度**：已完成 23 页重点图形精修（G1–G5）＋17 页常规核查（G6）＝ **40 / 40 页覆盖**，G5-R01–R03 与 T03 已落实，待本轮评审确认后即可正式关闭 4.7 技术绘图专项。
- **转入下一阶段（全稿页面排版专项）的已知清单**：
  1. P21、P31、P32、P34、P38 等 `960×540` 缩屏密集证据页的细字与局部证据放大优化（承接 G5 评审记录）；
  2. P36 `step 0` 底栏末字“因。”孤字换行统一收拢（本轮目视复核新增发现，已保护 K08 源码未动）；
  3. 全稿字号层级、留白与图文比例统一校准。
- **后续阶段与真实课堂未验边界声明**：本轮生产构建、双分辨率自动扫描、目视复核与无头 Edge CDP 键盘回归，不替代下一阶段的 40 页/84 次揭示/124 态完整动画播放回归与最终离线包重打（当前仓库历史离线包尚未重打），也不替代第五阶段的普通成员权限实操、真实教室后排投影可读性、目标电脑离线验证、40 分钟实操、100 分钟全场预演以及新草稿发布、导出与跨环境复现验收。

## 六、后续独立评审与绘图专项关闭

G5-R01–R03、T03 复核关闭；G6 通过阶段评审，4.7 技术绘图专项正式关闭（23 页重点图形＋17 页常规核查，覆盖 40/40 页）。原制作记录保留；第三节 G6 保留组件数应为 15（17−2），P40 当前仓库资源为 14 个链接条目、9 个去重文档路径（对应冻结版本与章节锚点已复核），制作端原“12 处”统计口径以此补充纠偏。详见[绘图收尾评审与全稿排版播放实施方案](../沙龙第四阶段4.7技术绘图收尾评审与全稿排版播放实施方案.md)。P36 孤字换行、密集证据页读图区及其他排版核查留待下一专项；尚未重新构建最终离线包或完成真实课堂验收。
