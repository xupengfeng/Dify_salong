# Dify 沙龙 4.7 · 动画与播放专项（A01–A07）及三件套交付验收报告

**构建输入源码基线**：[725541d](https://github.com/xupengfeng/Dify_salong/commit/725541dfd388992a9b5adb9e9983ea6ee5a1497f)（完整 SHA：`725541dfd388992a9b5adb9e9983ea6ee5a1497f`）  
**执行依据**：[4.7 全稿排版评审与动画播放实施方案（含第五节 PowerPoint 补充交付要求）](../沙龙第四阶段4.7全稿排版评审与动画播放实施方案.md) · [4.7 技术绘图收尾评审与全稿排版播放实施方案](../沙龙第四阶段4.7技术绘图收尾评审与全稿排版播放实施方案.md)  
**前序冻结基线**：排版冻结 `4c17b60`（[248 态排版验收](../slidev-v2-4.7-layout/README.md)） · 知识与文字冻结 `478b3d6` · K09 仓库参考锚定 `193c70b`

---

## 一、总验收结论与三件套同源交付清单

基于固定构建输入源码 `725541d`（仅含 `A01-R01` 单文件最小修正），已完成 **A01 静态结构核查与 P33 入场修正、A02 连续正向 123 次状态转移（124 态）、A03 连续逆向 123 次状态转移（合计 246 次双向有效状态转移）与路由/刷新恢复、A04 同浏览器投影/讲者双窗 40 页同步与备注防泄露、A05 同源三件套构建打包、A06 中文空格全新目录断网实测及本机 Microsoft PowerPoint 16.0 实机兼容性检验**，所有已测项零阻断通过。

> **状态边界声明**：本批产物为 **4.7 全稿精修候选交付版**，尚待第五阶段真实教室后排投影、目标电脑离线与物理双屏讲者模式、普通成员 Dify 实操权限、40 分钟实操计时及 100 分钟全场预演终验，暂不宣称为最终课堂终验版。仓库内历史初稿包（`3e9efe4`）与知识内容修订版包（`25cb91b`）原样保留，未覆盖。

| 交付成品（均严格同源于 `725541d`） | 定位与规格 | 大小 | 完整 SHA-256 | 下载入口 |
| --- | --- | --- | --- | --- |
| Slidev 独立离线候选包（交互主版本） | 40 页 / 84 次揭示 / 124 态，含 `dist`、`play.mjs`、`播放.cmd`、`播放说明.txt`、`LICENSES.txt`、7 枚 `art` 资产及 3 份 L1 语料（164 文件） | 2.288 MB（2,399,368 B） | `c479371d8fa235b9f40517a49037160845e01baf6a1c3a6764da298c9f3cb609` | [下载 Slidev 候选离线 ZIP](../../materials/Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip) |
| PowerPoint 分步演示版（PPTX 主交付） | 124 页物理幻灯片（P01–P40 step0 至末态），16:9 标准宽屏（`12192000×6858000 EMU`），`1920×1080` 无损 PNG，按 `[click]` 分段讲者备注，P40 含 18 条原生超链接 | 37.601 MB（39,427,601 B） | `ea2ca91ce8101363917563f4ca48ddf8c5e6e4f489b327e63ac8e7a3fc3c12b6` | [下载 124 页分步 PPTX](../../materials/Dify技术沙龙-P01-P40-PowerPoint分步演示版.pptx) |
| PowerPoint 完整画面版（浏览/分享版） | 40 页物理幻灯片（每逻辑页精确取最终态），16:9 标准宽屏，`1920×1080` 无损 PNG，每页保留完整讲者备注，P40 含 18 条原生超链接 | 13.125 MB（13,762,352 B） | `293cbe829bf21d1ae5c4c285b30bba62f6309864451ef9627fb6158dba4363c0` | [下载 40 页完整 PPTX](../../materials/Dify技术沙龙-P01-P40-PowerPoint完整画面版.pptx) |

---

## 二、A01：入场修正（A01-R01）与全稿静态结构核查

### 2.1 A01-R01（P33 精确按钮名称恢复）

- **源码变更白名单**：仅修改 `materials/slidev-v2/components/CrossReference.vue` L86（`+1/-1` 行），将右上卡片路径标注由 `→ 我的借阅 · 续借` 恢复为精确按钮名称 `→ 我的借阅 · 申请续借`，其余构图、原图裁切与 `#3/#5` 对应关系未改。
- **固定提交 SHA**：`725541dfd388992a9b5adb9e9983ea6ee5a1497f`（独立单文件提交，未混入本地 6 个环境/部署改动与 `.mineru-service.lock`）。
- **几何与双分辨率复验**：CDP SVG `getBBox()` 实测 `x=1020`, `width=160.66px`, `right=1180.66px`，距右上卡片右边界 `x=1216` 留白 **`35.34px`**，单行清晰无溢出；P33 两态前进/回退、讲者备注与控制台零报错均通过。

| 版本与分辨率 | P33 Step 0（首态） | P33 Step 1（终态） |
| --- | --- | --- |
| 修正前 `4c17b60` · `1280×720` | [before-p33-0 (1280)](p33-a01-r01/before-4c17b60-1280x720-p33-0.jpg) | [before-p33-1 (1280)](p33-a01-r01/before-4c17b60-1280x720-p33-1.jpg) |
| 修正后 `725541d` · `1280×720` | [after-p33-0 (1280)](p33-a01-r01/after-725541d-1280x720-p33-0.jpg) | [after-p33-1 (1280)](p33-a01-r01/after-725541d-1280x720-p33-1.jpg) |
| 修正前 `4c17b60` · `960×540` | [before-p33-0 (960)](p33-a01-r01/before-4c17b60-960x540-p33-0.jpg) | [before-p33-1 (960)](p33-a01-r01/before-4c17b60-960x540-p33-1.jpg) |
| 修正后 `725541d` · `960×540` | [after-p33-0 (960)](p33-a01-r01/after-725541d-960x540-p33-0.jpg) | [after-p33-1 (960)](p33-a01-r01/after-725541d-960x540-p33-1.jpg) |

### 2.2 全稿静态结构核查结果

- **页面与状态**：**40 页**连续、**84 次** `clicks` 与 **84 个** `[click]` 讲者备注标记逐页一一对应（零偏差）、合计 **124 态**；`P02–P40` 页眉 `folio` 全匹配。
- **代码与资源**：无单位 SVG/CSS `font-size` **0 处**；UnoCSS 工具类冲突 **0 处**；组件引用缺失 **0 处**（40 个页面组件 + 1 个子组件 `LabShot.vue`）；`public/` 固定资产零缺项（根图标 `dify.svg` 1 枚、`public/art/` 7 枚共享插图、`public/practicum/` 41 份文件含 3 份 L1 语料）。完整结构 JSON 见 [a01_structure.json](ledgers/a01_structure.json)。

<details>
<summary>展开查看 40 页逐页静态结构明细表</summary>

| 页码 | Folio | 标题 | 组件 | Clicks | `[click]` 标记 | 状态数 |
| --- | --- | --- | --- | ---: | ---: | ---: |
| P01 | 封面（无页眉） | Dify 与大模型应用开发 | `TitlePage` | 0 | 0 | 1 |
| P02 | P02 | 从单次模型调用到可复用 AI 应用 | `MeetingTasks` | 2 | 2 | 3 |
| P03 | P03 | Dify 的平台定位与工程分工 | `PlatformRoles` | 1 | 1 | 2 |
| P04 | P04 | Dify 平台总体能力架构 | `PlatformMap` | 2 | 2 | 3 |
| P05 | P05 | Dify 应用类型与选型维度 | `AppChoices` | 2 | 2 | 3 |
| P06 | P06 | 资源接入与三类接口授权域 | `ResourceCalls` | 2 | 2 | 3 |
| P07 | P07 | AI 应用的生命周期与迭代闭环 | `ReleaseCycle` | 2 | 2 | 3 |
| P08 | P08 | Token 编码与自回归生成机制 | `TokenSequence` | 4 | 4 | 5 |
| P09 | P09 | Prompt 任务规则与输出约束 | `PromptEvidence` | 2 | 2 | 3 |
| P10 | P10 | 上下文组织与容量约束 | `ContextWindow` | 3 | 3 | 4 |
| P11 | P11 | LLM、Embedding 与 Rerank 职责分工 | `ModelOutputs` | 2 | 2 | 3 |
| P12 | P12 | Workflow 控制流与数据流机制 | `WorkflowTrace` | 3 | 3 | 4 |
| P13 | P13 | Chatflow 会话状态与历史信息 | `ConversationHistory` | 3 | 3 | 4 |
| P14 | P14 | RAG 的知识索引与在线生成机制 | `RagStages` | 2 | 2 | 3 |
| P15 | P15 | 文档治理、指代补全与分段机制 | `ChunkBoundaries` | 3 | 3 | 4 |
| P16 | P16 | Embedding 表示与余弦相似度 | `EmbeddingAngles` | 2 | 2 | 3 |
| P17 | P17 | 向量检索、全文检索与混合召回 | `HybridSets` | 2 | 2 | 3 |
| P18 | P18 | 重排评分、Top K 与阈值筛选机制 | `CandidateRanking` | 3 | 3 | 4 |
| P19 | P19 | 外部能力接入与 Tool Calling 机制 | `ToolSequence` | 4 | 4 | 5 |
| P20 | P20 | 预设编排与 Agent 动态决策机制 | `DecisionPaths` | 3 | 3 | 4 |
| P21 | P21 | 运行追踪与回答可靠性评价 | `AnswerTrace` | 4 | 4 | 5 |
| P22 | P22 | 应用服务范围与数据权限 | `ServiceScope` | 1 | 1 | 2 |
| P23 | P23 | 业务需求与验收用例设计 | `AcceptanceCases` | 2 | 2 | 3 |
| P24 | P24 | 智能问答工作流的递进式架构 | `AssistantPlan` | 3 | 3 | 4 |
| P25 | P25 | 实验环境、权限边界与验收目标 | `LabStart` | 1 | 1 | 2 |
| P26 | P26 | 知识库 B 分段、索引与检索配置 | `BuildLibrary` | 1 | 1 | 2 |
| P27 | P27 | 三库同题召回对照与片段完整性 | `CompareLibraries` | 1 | 1 | 2 |
| P28 | P28 | 检索排序策略对照实验 | `RankingEvidence` | 2 | 2 | 3 |
| P29 | P29 | 最小 RAG 问答链配置与变量实证 | `MinimalAssistant` | 2 | 2 | 3 |
| P30 | P30 | 意图分类路由与互斥执行路径 | `IntentRouting` | 3 | 3 | 4 |
| P31 | P31 | 多轮追问的查询改写与提示词优化 | `RewriteHistory` | 3 | 3 | 4 |
| P32 | P32 | 条件判空分支与条款适用性判定 | `EvidenceGates` | 2 | 2 | 3 |
| P33 | P33 | 跨段多依据回答与原文核验 | `CrossReference` | 1 | 1 | 2 |
| P34 | P34 | 边界测试与五类异常诊断矩阵 | `BoundaryChecks` | 2 | 2 | 3 |
| P35 | P35 | 应用发布、导出与复现 | `AppHandoff` | 1 | 1 | 2 |
| P36 | P36 | 应用故障诊断与优化方法 | `ReliabilityReview` | 1 | 1 | 2 |
| P37 | P37 | AI 应用技术方案选型矩阵 | `ChoiceMatrix` | 4 | 4 | 5 |
| P38 | P38 | 会议室预约的状态演进与权限控制 | `BookingTransfer` | 2 | 2 | 3 |
| P39 | P39 | AI 应用开发知识体系与工程闭环 | `EvidenceSummary` | 1 | 1 | 2 |
| P40 | P40 | 参考资料、实验语料与出处索引 | `CourseSources` | 0 | 0 | 1 |

</details>

---

## 三、A02 与 A03：全稿连续双向播放（246 次状态转移）与路由刷新验收

### 3.1 A02 连续正向播放（P01/step0 → P40/step0）

- 预期状态表直接由 `slides.md` 解析生成（124 态），从 `/1` 连续触发键盘 `ArrowRight` **123 次**（84 次页内揭示 + 39 次跨页推进），未以跳页直达替代跨页。
- **实测结果**：页码与 DOM 激活页匹配 **124/124**、步进状态匹配 **124/124**、123 次转移均产生可观察画面变化（**123/123**）、破损图片 **0**、控制台报错 **0**、HTTP `>=400` 响应 **0**。
- **起止边界额外按键**：`P01/step0` 按 `ArrowLeft` 停留在 `/1`；`P40/step0` 按 `ArrowRight` 停留在 `/40`（单态页不以 distinct 冒充页内动画）。完整逐态台账见 [a02_ledger.json](ledgers/a02_ledger.json)。

### 3.2 A03 连续逆向回退（P40/step0 → P01/step0）、重复进退与路由刷新

- 紧接 A02 终态从 `P40/step0` 连续触发 `ArrowLeft` **123 次**（84 次页内回退 + 39 次跨页回落至上一页末态），正反向合计 **246 次有效状态转移**。
- **逆向一致性**：页码与步进匹配 **124/124**、可见文本与正向逐态 **124/124 完全一致**；124 对正/反向截图逐一图像校验，其中 **105/124** JPEG 字节级 SHA-256 完全相同，全部 124 态最大 RMSE 仅 **`0.7666`**（纯抗锯齿/编码微差，**0 个异常点**，无残留高亮或内容泄露）。与冻结 `4c17b60` 124 张基准图比对中，变化最高的两态正是预期修正的 `p33-1.jpg`（RMSE 5.69）与 `p33-0.jpg`（RMSE 5.56），详见 [a02_a03_img_diff.json](ledgers/a02_a03_img_diff.json)。
- **重复进退与焦点清除**：在 `P04/P08/P14/P21/P23/P24/P31/P32/P33/P38` 共 10 页执行 `Right→Left→Right` 往返测试 **10/10 完全复原**；在 `P40` 聚焦并点击链接后 `activeElement` 由 `A` 清除回 `BODY`，按 `ArrowLeft` 准确回落至 `/39?clicks=1`。
- **章节直达、刷新与指定状态恢复矩阵**（Slidev `52.14.2` 原生路由在直达与 `Page.reload` 后均精确保持页码与 `?clicks=N` 步进状态）：

| 测试项 | 请求路径 | 直达后实际状态 | 浏览器刷新后实际状态 | 文本比对 | 恢复语义 |
| --- | --- | --- | --- | --- | --- |
| Ch1_P01 | `/1` | P01 / step 0 | P01 / step 0 | 完全一致 | `direct_and_reload_exact` |
| Ch2_P08 | `/8` | P08 / step 0 | P08 / step 0 | 完全一致 | `direct_and_reload_exact` |
| Ch3_P22 | `/22` | P22 / step 0 | P22 / step 0 | 完全一致 | `direct_and_reload_exact` |
| Ch4_P25 | `/25` | P25 / step 0 | P25 / step 0 | 完全一致 | `direct_and_reload_exact` |
| Ch5_P36 | `/36` | P36 / step 0 | P36 / step 0 | 完全一致 | `direct_and_reload_exact` |
| Res_P40 | `/40` | P40 / step 0 | P40 / step 0 | 完全一致 | `direct_and_reload_exact` |
| Mid_P21_s4 | `/21?clicks=4` | P21 / step 4 | P21 / step 4 | 完全一致 | `direct_and_reload_exact` |
| Mid_P31_s3 | `/31?clicks=3` | P31 / step 3 | P31 / step 3 | 完全一致 | `direct_and_reload_exact` |
| Mid_P33_s1 | `/33?clicks=1` | P33 / step 1 | P33 / step 1 | 完全一致 | `direct_and_reload_exact` |

完整逆向与路由台账见 [a03_ledger.json](ledgers/a03_ledger.json)。

---

## 四、A04：同浏览器投影与讲者双窗口同步验收

在同一 Chrome 浏览器会话内同时打开投影 `/1`（`1280×720`）与讲者 `/presenter/1`（`1440×900`）：

- **双向键控同步**：讲者端推进/回退驱动投影端、投影端推进/回退反向驱动讲者端，**7/7 项**跨页与页内操作 100% 同步。
- **全稿 40 页备注与防泄露**：**40/40 页**投影与讲者 URL 及激活 DOM 同步通过；**40/40 页**讲者控制台备注匹配 `slides.md` 原稿；**0/40 页**讲者备注泄露至投影端；15 个覆盖五章与密集页的末态同步 **15/15 通过**；`P40` 点击外链与下载链接不意外改变双窗当前页与步进状态；双窗控制台与 HTTP 报错均为 **0**。完整记录见 [a04_ledger.json](ledgers/a04_ledger.json)。

| 代表页（末态） | 投影画面 | 讲者控制台 | 同步结果 | 备注核查 |
| --- | --- | --- | --- | --- |
| P01 | [投影画面](presenter/p01-0-projection.jpg) | [讲者控制台](presenter/p01-0-presenter.jpg) | 通过 | 匹配，无泄露 |
| P04 | [投影画面](presenter/p04-2-projection.jpg) | [讲者控制台](presenter/p04-2-presenter.jpg) | 通过 | 匹配，无泄露 |
| P08 | [投影画面](presenter/p08-4-projection.jpg) | [讲者控制台](presenter/p08-4-presenter.jpg) | 通过 | 匹配，无泄露 |
| P16 | [投影画面](presenter/p16-2-projection.jpg) | [讲者控制台](presenter/p16-2-presenter.jpg) | 通过 | 匹配，无泄露 |
| P21 | [投影画面](presenter/p21-4-projection.jpg) | [讲者控制台](presenter/p21-4-presenter.jpg) | 通过 | 匹配，无泄露 |
| P23 | [投影画面](presenter/p23-2-projection.jpg) | [讲者控制台](presenter/p23-2-presenter.jpg) | 通过 | 匹配，无泄露 |
| P24 | [投影画面](presenter/p24-3-projection.jpg) | [讲者控制台](presenter/p24-3-presenter.jpg) | 通过 | 匹配，无泄露 |
| P29 | [投影画面](presenter/p29-2-projection.jpg) | [讲者控制台](presenter/p29-2-presenter.jpg) | 通过 | 匹配，无泄露 |
| P31 | [投影画面](presenter/p31-3-projection.jpg) | [讲者控制台](presenter/p31-3-presenter.jpg) | 通过 | 匹配，无泄露 |
| P32 | [投影画面](presenter/p32-2-projection.jpg) | [讲者控制台](presenter/p32-2-presenter.jpg) | 通过 | 匹配，无泄露 |
| P33 | [投影画面](presenter/p33-1-projection.jpg) | [讲者控制台](presenter/p33-1-presenter.jpg) | 通过 | 匹配，无泄露 |
| P36 | [投影画面](presenter/p36-1-projection.jpg) | [讲者控制台](presenter/p36-1-presenter.jpg) | 通过 | 匹配，无泄露 |
| P37 | [投影画面](presenter/p37-4-projection.jpg) | [讲者控制台](presenter/p37-4-presenter.jpg) | 通过 | 匹配，无泄露 |
| P38 | [投影画面](presenter/p38-2-projection.jpg) | [讲者控制台](presenter/p38-2-presenter.jpg) | 通过 | 匹配，无泄露 |
| P40 | [投影画面](presenter/p40-0-projection.jpg) | [讲者控制台](presenter/p40-0-presenter.jpg) | 通过 | 匹配，无泄露 |

---

## 五、A05：同源构建、候选 ZIP 与双版 PowerPoint 转换实现

- **构建与依赖锁定**：保持 `materials/slidev-v2/package.json` 与 `package-lock.json` **原样未改**；环境为 Node `v22.12.0` / npm `10.9.0` / `@slidev/cli` `52.14.2` / `@slidev/theme-default` `0.25.0` / `vue` `3.5.32`。在 `materials/slidev-v2` 清理 `dist/` 后执行 `npm run build`，退出码 **`0`**，668 个模块 `12.07s` 完成（日志见 [a05_build.log](ledgers/a05_build.log)）。
- **Slidev 原生 PPTX 导出核查与高质量回退依据**：
  1. 按方案 5.1 先实测 `npx --no-install slidev export slides.md --format pptx`：锁定依赖未装 `playwright-chromium`（CLI 明确提示需额外安装，按约束不改正式工程锁文件）。
  2. 核读锁定版本 `node_modules/@slidev/cli/dist/export-C4evmDwN.mjs`（L321–L345）：其内置 `pptxgenjs 4.0.1` 封装 PNG，但 L339 `slide.addNotes(slides[slideIndex].note)` 会对每个点击页重复写入含原始 `[click]` 标记的整段备注，且不生成 P40 可点击超链接。
  3. 因此严格按方案 5.1/5.2 约定，直接基于已验收的 `725541d` 生产构建（`play.mjs`），以 `1280×720 × 1.5x = 1920×1080` 无损 PNG 逐态连续键控采集全部 124 态，使用锁定依赖树内自带的 **`pptxgenjs 4.0.1`** 组装 16:9 标准宽屏 `.pptx`：
     - **124 页分步版**：按 `[click]` 拆分为首态与各揭示态分段备注，附 `[当前位置：Pxx · 第 s/N 态]` 标识，100% 保留原备注零删失、零冗余重复。
     - **40 页完整版**：每逻辑页取最终态 `step = clicks`，保留完整讲者备注并以 `【揭示 k/N】` 清晰分隔各揭示段。
     - **P40 链接与语料边界**：精确测量 18 条在线链接（4 条 Dify 官方 + 14 条 `193c70b` 仓库锚定）坐标并叠加标准透明 PowerPoint 超链接热区；3 份 L1 语料不伪造相对下载链接，明确随离线 ZIP 及仓库目录独立提供。
- **逐页映射与清单台账**：[a05_zip_meta.json](ledgers/a05_zip_meta.json) · [a05_pptx_meta.json](ledgers/a05_pptx_meta.json) · [124 页映射表](ledgers/a05_pptx_124_mapping.json) · [40 页映射表](ledgers/a05_pptx_40_mapping.json)。

---

## 六、A06：断网新目录实测、L1 下载比对与 Microsoft PowerPoint 实机验收

### 6.1 候选离线 ZIP 断网与中文空格路径实测

- **解压与零依赖运行**：将实际归档 ZIP 解压至全新含中文与空格路径 `<TEMP>\Dify沙龙 A06离线验收 中文空格目录`，目录内不含 `node_modules`，未执行任何 `npm` 安装，未启动 Dify。
- **端口与命令行行为**：`node play.mjs --no-open` 默认监听 `http://127.0.0.1:4174`；保持 4174 占用时启动第二个实例自动回退至 `http://127.0.0.1:50701` 并返回 HTTP 200，`SIGINT` 正常退出；验证 `播放.cmd` 在中文空格工作目录可定位路径。
- **严苛断网隔离**：在全新 Chrome 会话启用 CDP `Fetch.enable`，强制拦截并中止全部非 `127.0.0.1` 请求（`InternetDisconnected`）。实测遍历全部 **40/40 页**、`/33?clicks=1` 断网刷新、投影/讲者双窗断网同步及全屏能力检测（`fullscreenEnabled=true`），**外网拦截请求数 = `0`**（零核心 CDN 依赖）、破损图片 **`0`**、控制台错误 **`0`**、HTTP `>=400` **`0`**；7 枚 `art/` 与 41 枚 `practicum/` 资产 **48/48 返回 HTTP 200**。
- **离线实测截图**：[P01 离线](offline-and-ppt/p01-offline.jpg) · [P33-1 断网刷新](offline-and-ppt/p33-1-reloaded-offline.jpg) · [P33 离线讲者](offline-and-ppt/p33-presenter-offline.jpg) · [P39 离线](offline-and-ppt/p39-offline.jpg) · [P40 离线](offline-and-ppt/p40-offline.jpg)。

### 6.2 P40 三份 L1 语料离线实点下载与 SHA-256 比对

在严苛断网状态下于 `/40` 真实点击三项下载链接，实际落盘文件与源稿 `materials/slidev-v2/public/practicum/` 逐一校验：

| 文件名 | 下载大小 | SHA-256 | 与源文件比对 |
| --- | ---: | --- | --- |
| `guide-original.md` | 676 B | `0cb3c8feab0689b63dda4faea9e36e7be0d422c47f2e6d0eca648a5230d0e8a5` | 100% 一致 |
| `guide-clean.md` | 779 B | `734e0bce84e6856cd59daba0e5b15af5d7b9dac12f1c31fdcacce2f4c00e54f7` | 100% 一致 |
| `guide-limited.md` | 200 B | `cf1087347aba13620972497c8c29a3a801622e51c9e412cb9ee6f318bf8e76a9` | 100% 一致 |

### 6.3 联网外链与冻结锚点核验（独立于核心断网验收）

恢复联网后核验 P40 全部 **18 条在线链接**（14 条冻结提交 `193c70b` 仓库链接 + 4 条 Dify 官方文档链接），**18/18 返回 HTTP 200**；同时在仓库 `193c70ba05cc292dd30f0c0c265aaf5dc717d5d7` 核验全部 **9 个显式 `#anchor` 章节锚点**，**9/9 存在**（详见 [a06_offline_zip_report.json](ledgers/a06_offline_zip_report.json) 与 [a06_anchors_verified.json](ledgers/a06_anchors_verified.json)）。

<details>
<summary>展开查看 18 条在线链接逐条核验结果</summary>

| 链接文本 | 分类 | 状态 | 结论 |
| --- | --- | --- | --- |
| 1.18.0 发行说明 | Dify 官方文档 | HTTP 200 | 可达 |
| Workflow 与 Chatflow | Dify 官方文档 | HTTP 200 | 可达 |
| LLM 节点 | Dify 官方文档 | HTTP 200 | 可达 |
| 知识检索 | Dify 官方文档 | HTTP 200 | 可达 |
| 核心技术调研 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 原始文献 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 技术选型矩阵 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 版本与实现依据 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 4.7 知识修订 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| V01–V16 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 脱敏运行数据 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 六次召回对照 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 引用与历史故障 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| D01–D13 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| R01–R12 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| R13–R21 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 实验截图 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |
| 标识与出处 | 冻结仓库 `193c70b` | HTTP 200 | 可达 |

</details>

### 6.4 双版 PPTX 的 OOXML 结构与真实 Microsoft PowerPoint 16.0 实机验收

- **OOXML 包结构审计**（[a06_pptx_ooxml_audit.json](ledgers/a06_pptx_ooxml_audit.json)）：
  - `124 页分步版` 与 `40 页完整版` 的 ZIP CRC 检验全部通过；幻灯片尺寸均为标准 16:9 `12192000 × 6858000 EMU`（比例 `1.7778`）；嵌入 PNG 全部实测为 `1920×1080`；漏图 **`0`**、漏 `notesSlide` **`0`**、与 `slides.md` 备注内容比对失配 **`0`**（已覆盖 `P01/P11/P21/P29/P31/P32/P33/P37/P40` 及跨页首末态）；两份文件末页 `P40` 均含 **18 条**外部 `a:hlinkClick` 关系（14 条锚定 `193c70ba05cc292dd30f0c0c265aaf5dc717d5d7` + 4 条 Dify 官方链接）。
- **本机真实 Microsoft PowerPoint 16.0（Build 20326）COM 实测**（[a06_powerpoint_com_report.json](ledgers/a06_powerpoint_com_report.json)）：
  - 两份 `.pptx` 均无报错/修复提示正常打开，PowerPoint 识别页数精确为 **124 页** 与 **40 页**，页面尺寸 **`960 × 540 pt`**（16:9），讲者备注占位符完整可读，`P40` 原生识别 **`18`** 条超链接；
  - 窗口化放映模式（`SlideShowSettings.Run()`）实测前进（`1→2`）、回退（`2→1`）、跳至末页（`124` / `40`）、末页回退（`123` / `39`）与正常退出均通过；
  - 真实 Microsoft PowerPoint 渲染导出样例核查（无黑边、无拉伸、无裁切、P40 透明超链接无可见边框）：[PPT 40页版 P01](offline-and-ppt/ms-powerpoint-40-p01.jpg) · [PPT 40页版 P33](offline-and-ppt/ms-powerpoint-40-p33.jpg) · [PPT 40页版 P40](offline-and-ppt/ms-powerpoint-40-p40.jpg) · [PPT 124页版 S102(P32-0)](offline-and-ppt/ms-powerpoint-124-s102-p32-0.jpg) · [PPT 124页版 S124(P40)](offline-and-ppt/ms-powerpoint-124-s124-p40.jpg)。
- **如实登记的兼容性边界**：
  - 本机已通过 Microsoft PowerPoint 16.0 打开、备注读取、超链接识别、画面渲染与单屏窗口放映验证；**目标教室电脑双屏演讲者视图物理实测、断网环境 PowerPoint 实机放映及 WPS Office 兼容性尚未实测**，保留在第五阶段待验清单，不提前保证 WPS 兼容。
  - PPTX 静态画面不保留 Vue 动态交互、浏览器双窗同步或图内 HTML 链接；P40 三份 L1 语料需随离线包或仓库目录独立携带。

---

## 七、可复现验收脚本与全稿正向 124 态图册索引

本轮验收全部脚本已脱敏归档于 [scripts/](scripts/)，可基于源码 `725541d` 复跑：`a01_static_audit.py`、`cdp_p33_verify.mjs`、`run_a02_a03_a04.mjs`、`verify_a02_a03_images.py`、`verify_a04_dom.mjs`、`build_a05_zip.py`、`capture_a05_pngs.mjs`、`optimize_a05_pngs.py`、`assemble_a05_pptx.mjs`、`run_a06_offline_zip.mjs`、`run_a06_pptx_verify.py`、`run_a06_ppt_clean.ps1`。

<details>
<summary>展开查看 A02 正向连续播放全稿 124 态图册索引（1280×720）</summary>

| 页面 | Clicks | 状态数 | 逐态截图链接 |
| --- | ---: | ---: | --- |
| P01 | 0 | 1 | [step 0](renders-forward/p01-0.jpg) |
| P02 | 2 | 3 | [step 0](renders-forward/p02-0.jpg) · [step 1](renders-forward/p02-1.jpg) · [step 2](renders-forward/p02-2.jpg) |
| P03 | 1 | 2 | [step 0](renders-forward/p03-0.jpg) · [step 1](renders-forward/p03-1.jpg) |
| P04 | 2 | 3 | [step 0](renders-forward/p04-0.jpg) · [step 1](renders-forward/p04-1.jpg) · [step 2](renders-forward/p04-2.jpg) |
| P05 | 2 | 3 | [step 0](renders-forward/p05-0.jpg) · [step 1](renders-forward/p05-1.jpg) · [step 2](renders-forward/p05-2.jpg) |
| P06 | 2 | 3 | [step 0](renders-forward/p06-0.jpg) · [step 1](renders-forward/p06-1.jpg) · [step 2](renders-forward/p06-2.jpg) |
| P07 | 2 | 3 | [step 0](renders-forward/p07-0.jpg) · [step 1](renders-forward/p07-1.jpg) · [step 2](renders-forward/p07-2.jpg) |
| P08 | 4 | 5 | [step 0](renders-forward/p08-0.jpg) · [step 1](renders-forward/p08-1.jpg) · [step 2](renders-forward/p08-2.jpg) · [step 3](renders-forward/p08-3.jpg) · [step 4](renders-forward/p08-4.jpg) |
| P09 | 2 | 3 | [step 0](renders-forward/p09-0.jpg) · [step 1](renders-forward/p09-1.jpg) · [step 2](renders-forward/p09-2.jpg) |
| P10 | 3 | 4 | [step 0](renders-forward/p10-0.jpg) · [step 1](renders-forward/p10-1.jpg) · [step 2](renders-forward/p10-2.jpg) · [step 3](renders-forward/p10-3.jpg) |
| P11 | 2 | 3 | [step 0](renders-forward/p11-0.jpg) · [step 1](renders-forward/p11-1.jpg) · [step 2](renders-forward/p11-2.jpg) |
| P12 | 3 | 4 | [step 0](renders-forward/p12-0.jpg) · [step 1](renders-forward/p12-1.jpg) · [step 2](renders-forward/p12-2.jpg) · [step 3](renders-forward/p12-3.jpg) |
| P13 | 3 | 4 | [step 0](renders-forward/p13-0.jpg) · [step 1](renders-forward/p13-1.jpg) · [step 2](renders-forward/p13-2.jpg) · [step 3](renders-forward/p13-3.jpg) |
| P14 | 2 | 3 | [step 0](renders-forward/p14-0.jpg) · [step 1](renders-forward/p14-1.jpg) · [step 2](renders-forward/p14-2.jpg) |
| P15 | 3 | 4 | [step 0](renders-forward/p15-0.jpg) · [step 1](renders-forward/p15-1.jpg) · [step 2](renders-forward/p15-2.jpg) · [step 3](renders-forward/p15-3.jpg) |
| P16 | 2 | 3 | [step 0](renders-forward/p16-0.jpg) · [step 1](renders-forward/p16-1.jpg) · [step 2](renders-forward/p16-2.jpg) |
| P17 | 2 | 3 | [step 0](renders-forward/p17-0.jpg) · [step 1](renders-forward/p17-1.jpg) · [step 2](renders-forward/p17-2.jpg) |
| P18 | 3 | 4 | [step 0](renders-forward/p18-0.jpg) · [step 1](renders-forward/p18-1.jpg) · [step 2](renders-forward/p18-2.jpg) · [step 3](renders-forward/p18-3.jpg) |
| P19 | 4 | 5 | [step 0](renders-forward/p19-0.jpg) · [step 1](renders-forward/p19-1.jpg) · [step 2](renders-forward/p19-2.jpg) · [step 3](renders-forward/p19-3.jpg) · [step 4](renders-forward/p19-4.jpg) |
| P20 | 3 | 4 | [step 0](renders-forward/p20-0.jpg) · [step 1](renders-forward/p20-1.jpg) · [step 2](renders-forward/p20-2.jpg) · [step 3](renders-forward/p20-3.jpg) |
| P21 | 4 | 5 | [step 0](renders-forward/p21-0.jpg) · [step 1](renders-forward/p21-1.jpg) · [step 2](renders-forward/p21-2.jpg) · [step 3](renders-forward/p21-3.jpg) · [step 4](renders-forward/p21-4.jpg) |
| P22 | 1 | 2 | [step 0](renders-forward/p22-0.jpg) · [step 1](renders-forward/p22-1.jpg) |
| P23 | 2 | 3 | [step 0](renders-forward/p23-0.jpg) · [step 1](renders-forward/p23-1.jpg) · [step 2](renders-forward/p23-2.jpg) |
| P24 | 3 | 4 | [step 0](renders-forward/p24-0.jpg) · [step 1](renders-forward/p24-1.jpg) · [step 2](renders-forward/p24-2.jpg) · [step 3](renders-forward/p24-3.jpg) |
| P25 | 1 | 2 | [step 0](renders-forward/p25-0.jpg) · [step 1](renders-forward/p25-1.jpg) |
| P26 | 1 | 2 | [step 0](renders-forward/p26-0.jpg) · [step 1](renders-forward/p26-1.jpg) |
| P27 | 1 | 2 | [step 0](renders-forward/p27-0.jpg) · [step 1](renders-forward/p27-1.jpg) |
| P28 | 2 | 3 | [step 0](renders-forward/p28-0.jpg) · [step 1](renders-forward/p28-1.jpg) · [step 2](renders-forward/p28-2.jpg) |
| P29 | 2 | 3 | [step 0](renders-forward/p29-0.jpg) · [step 1](renders-forward/p29-1.jpg) · [step 2](renders-forward/p29-2.jpg) |
| P30 | 3 | 4 | [step 0](renders-forward/p30-0.jpg) · [step 1](renders-forward/p30-1.jpg) · [step 2](renders-forward/p30-2.jpg) · [step 3](renders-forward/p30-3.jpg) |
| P31 | 3 | 4 | [step 0](renders-forward/p31-0.jpg) · [step 1](renders-forward/p31-1.jpg) · [step 2](renders-forward/p31-2.jpg) · [step 3](renders-forward/p31-3.jpg) |
| P32 | 2 | 3 | [step 0](renders-forward/p32-0.jpg) · [step 1](renders-forward/p32-1.jpg) · [step 2](renders-forward/p32-2.jpg) |
| P33 | 1 | 2 | [step 0](renders-forward/p33-0.jpg) · [step 1](renders-forward/p33-1.jpg) |
| P34 | 2 | 3 | [step 0](renders-forward/p34-0.jpg) · [step 1](renders-forward/p34-1.jpg) · [step 2](renders-forward/p34-2.jpg) |
| P35 | 1 | 2 | [step 0](renders-forward/p35-0.jpg) · [step 1](renders-forward/p35-1.jpg) |
| P36 | 1 | 2 | [step 0](renders-forward/p36-0.jpg) · [step 1](renders-forward/p36-1.jpg) |
| P37 | 4 | 5 | [step 0](renders-forward/p37-0.jpg) · [step 1](renders-forward/p37-1.jpg) · [step 2](renders-forward/p37-2.jpg) · [step 3](renders-forward/p37-3.jpg) · [step 4](renders-forward/p37-4.jpg) |
| P38 | 2 | 3 | [step 0](renders-forward/p38-0.jpg) · [step 1](renders-forward/p38-1.jpg) · [step 2](renders-forward/p38-2.jpg) |
| P39 | 1 | 2 | [step 0](renders-forward/p39-0.jpg) · [step 1](renders-forward/p39-1.jpg) |
| P40 | 0 | 1 | [step 0](renders-forward/p40-0.jpg) |

</details>

---

## 八、第五阶段现场与真实课堂待验清单（未验，不得宣称通过）

4.7 动画与播放专项（A01–A07）审阅关闭后，方可以本批候选交付进入第五阶段实地验收；若第五阶段产生任何课件源码修改，Slidev 候选 ZIP 与两份 PPTX 须按新同源 SHA 同步重打并复验：

1. **真实教室后排投影可读性**：重点核查 `P21 / P29 / P31 / P32 / P34 / P38` 的 `14–18px` 局部小字与原生截图细字；优先使用讲者端/实机局部放大，确有必要再做受控修正。
2. **目标电脑实机离线与物理双屏**：在授课目标电脑完成 Slidev 离线 ZIP 断网播放与双屏 `/presenter/1` 讲者模式；在目标电脑离线实测两份 `.pptx` 的 Microsoft PowerPoint 双屏演讲者视图（及按需实测 WPS 兼容性）。
3. **普通成员 Dify 账号权限与并发**：首次使用 Dify 的普通成员账号建应用/知识库、读共享 B 库、调模型、核对引用与发布交接权限。
4. **真人节奏与实操预算**：40 分钟实操（区分自建/借库/观摩，外部计时）与 100 分钟全场预演。
5. **新草稿发布、安全导出与跨环境复现**：独立验证新草稿发布、脱敏导出与跨工作区复现，以及配套独立实验手册和迁移练习。
