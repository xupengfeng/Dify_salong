# Dify 沙龙 4.7 · 技术绘图专项 G1（P39、P24）重绘与验收记录

**文字与知识冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f) · **规划基线**：[7907c43](https://github.com/xupengfeng/Dify_salong/commit/7907c43c306d333054583c6d1a937d300d0e0e0d)  
**执行依据**：[4.7 文字专项评审与技术绘图实施方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md) · [4.2 整体视觉规范 V1.0](../沙龙第四阶段4.2整体视觉规范V1.0.md#vs)

本批次按实施顺序完成 **G1 重点架构图重绘（先 P39，后 P24）**，同时确立面向 G1–G6 的 **统一 AI 协同绘图风格规范**，在保持 40 页知识结构、84 次页内揭示（124 态）及全部科学限定零丢失的前提下，以空间层次、视觉重心与精密图形语法替代原有的多框堆叠式排版。

---

## 一、面向 G1–G6 的统一 AI 协同绘图风格规范

为响应“适当引入 AI 绘图提升视觉精致度，同时保证全稿风格高度协调”的要求，本轮建立并验证了以下 **AI 视觉层 + 可编辑 SVG/Vue 语义层** 协同规范：

| 规范维度 | 统一约束 | 工程落点 |
| --- | --- | --- |
| 背景与融合 | 原图采用纯平白底（`#FFFFFF`），经外边缘连通域去底提取为高分透明 PNG，杜绝灰底框痕与阴影毛边 | `materials/slidev-v2/public/art/*.png` |
| 色彩纪律 | 严格锁定 4.2 视觉规范主色：深墨线 `#141923`、次灰 `#66758A`、浅冰蓝体面 `#EDF2FF`/`#DCE6FF`、Dify 蓝焦点 `#0033FF`；禁用霓虹紫青、多色渐变与暗底 | 与 `style.css` 零色差衔接 |
| 视觉范式 | 瑞士精密科技图解风格（30° 微等轴测几何结构 + 均匀细中线宽 + 充裕负空间），以首批核验通过的插图集作为后续批次风格锚点 | 保证跨页插图笔触与透视统一 |
| 图文分工原则 | **AI 插图严格零内嵌文字**；全部中文标题、技术变量（`sys.query` 等）、公式、实验分值与 `$clicks` 交互揭示由可编辑 SVG/Vue 承载 | 零错字、零模糊、改字不返工、支持回退 |
| 适用边界 | 概念与架构隐喻页（如 P39、G2–G4 概念区）优先使用 AI 配套插图；严格拓扑/数学几何/实机截图页（如 P24、P16、P27–P34）以精密矢量或原始截图为主 | 兼顾审美提升与工程严谨性 |

---

## 二、逐页绘图任务记录

### 2.1 P39　AI 应用开发知识体系与工程闭环（优先重绘）

- **页码与阅读状态**：P39，`clicks: 1`，共 2 个状态（`step 0` 体系主轴与按需能力装配；`step 1` 工程反馈闭环）。
- **需要表达的知识关系**：
  1. 横向主轴：业务需求与边界 → Dify 应用编排（Workflow / Chatflow）→ 可核验结果（规则查原文、实时查询核时点、业务写入核回执）。
  2. 主轴下方：模型与上下文、知识检索 RAG、外部工具接入、执行决策方式作为 **按需装配的能力模块**，遵循最小必要组合原则，而非必经串联流水线。
  3. 底部闭环：结果核验经单次运行追踪、成组测试评价与工程迭代交接，同时反馈至“需求与边界”及“Dify 应用编排”；保持“全课知识关系示意 · 非 Dify 内部架构”限定。
- **原图查证与定位**：
  - [D01 原 PDF 第 35 页](https://raw.githubusercontent.com/antfu/talks/master/2021-05-22/2021-05-22-vueconf-china.pdf#page=35)（`sha256: 67c942d0...` 与索引一致，**已本机打开渲染核验**）：收束页保持克制克简的视觉重心，避免堆砌细碎卡片。
  - [R03 · AWS AIM341-S 第 22 页](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/aim/AIM341-S_How-to-build-a-real-time-gen-AI-app-with-AWS-Confluent-and-Anthropic-sponsored-by-Confluent.pdf#page=22)（**已本机打开渲染核验**）：借鉴浅色托盘分区与洁净正交圆角连线，减少框中套框。
  - 课程内部参照 [P04 能力架构](../slidev-v2-4.7-text-polish/renders/p04-2.jpg)：延续中轴分层、开放式图标锚点与 `#EDF2FF` 蓝框聚焦语法。
  - **原件未完整获取如实记录**：[D13 原 PDF 第 95 页](https://rstudio-conf-2022.github.io/ggplot2-graphic-design/materials/04_data_communication.pdf#page=95)（原文件约 59.8 MB）本轮本机下载在 60 秒传输 7.6 MB 后超时中断，未能完整打开原 PDF 物理页；本轮仅参照已归档阅读记录（[整页课件与章节节奏 · D13](../视觉案例库/整页课件与章节节奏.md#d13)，摘要 `9f8584fc...`）中“回收评价尺度、退后次要项”的构图原则，未声称本轮复看其原页。
- **具体构图适配与设计取舍**：
  - **打破七框平铺**：废弃初版 `478b3d6` 中“1·需求 → 2·编排 → 虚线大框内 2×2 四个子框 → 3·结果”的平级串联感，改为 **严格中轴（`x=640`）对称的三层空间架构**。
  - **以空间连接替代“非串联”解释文字**：将四类能力置于主轴下方的单一浅灰托盘（`#F8FAFC`）内，仅由中央 `Dify 应用编排` 向下发射四条独立虚线支干接入，模块之间不绘横向箭头，视觉上直接消除“必须按序经过四模块”的误读。
  - **AI 协同插图统一视觉锚点**：使用同一风格规范生成 7 枚无字透明底微等轴测插图（[p39-scope.png](../../materials/slidev-v2/public/art/p39-scope.png)、[p39-orchestrate.png](../../materials/slidev-v2/public/art/p39-orchestrate.png)、[p39-evidence.png](../../materials/slidev-v2/public/art/p39-evidence.png)、[p39-llm.png](../../materials/slidev-v2/public/art/p39-llm.png)、[p39-rag.png](../../materials/slidev-v2/public/art/p39-rag.png)、[p39-tools.png](../../materials/slidev-v2/public/art/p39-tools.png)、[p39-decision.png](../../materials/slidev-v2/public/art/p39-decision.png)），替代框内小字堆砌，能力区文字字号由 `15px` 提升至 `16px–19px`。
  - **双目标反馈闭环**：`step 1` 中 Dify 蓝反馈回路沿能力坞外侧独立左右通道回传，并在无交叉净空（`y=346`）分出一条正交支线直指 `Dify 应用编排` 底部，同时指向“需求与边界”与“应用编排”。
  - **目视二轮精修**：首轮出图后目视发现主轴中枢偏左 `22px`、左右装饰条略超出圆角以及支线箭头略斜，二轮精修全部校正为严格中轴 `x=640` 对称、圆角内嵌竖条及纯垂直入端箭头。
- **可编辑源码**：[EvidenceSummary.vue](../../materials/slidev-v2/components/EvidenceSummary.vue)
- **出处与许可说明**：全图结构为本课原创可编辑 SVG，7 枚等轴测插图为本轮 AI 原创生成（不含任何第三方版权素材或品牌商标），离线随包可用。

#### P39 前后渲染对照

| 状态 | 修订前（`478b3d6` 基线） | 修订后（G1 · `1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（主轴与按需能力） | [knowledge-review/p39-0.jpg](../slidev-v2-4.7-knowledge-review/p39-0.jpg) | [renders/p39-0.jpg](renders/p39-0.jpg) | [renders/960x540/p39-0.jpg](renders/960x540/p39-0.jpg) |
| `step 1`（工程反馈闭环） | [text-polish/p39-1.jpg](../slidev-v2-4.7-text-polish/renders/p39-1.jpg) | [renders/p39-1.jpg](renders/p39-1.jpg) | [renders/960x540/p39-1.jpg](renders/960x540/p39-1.jpg) |

---

### 2.2 P24　智能问答工作流的递进式架构

- **页码与阅读状态**：P24，`clicks: 3`，共 4 个状态（`step 0` 4 节点 `V01`；`step 1` 7 节点 `V02–V04`；`step 2` 8 节点 `V05–V10`；`step 3` 10 节点 `V11–V13`）。
- **需要表达的知识关系**：
  1. 四个真实实测版本（`4 节点 3 线` → `7 节点 6 线` → `8 节点 7 线` → `10 节点 9 线`）均由具体业务缺口驱动演进，底层拓扑保持位置稳定。
  2. 严格区分 **控制流（实线、分支出口互斥）** 与 **核心变量数据流（顶部三轨虚线 + 等宽变量徽标）**，确保 `sys.query`、`查询改写.text`、`知识检索.result`、`LLM.text` 四大对象均能追至实际消费方。
  3. 落实 A02（两处 LLM 开启记忆限定于 8/10 节点，4/7 节点显示“单轮生成”）与 A04（空数组 `IF` 仅跳过下游回答 LLM，前置分类与改写仍可已执行）。
- **原图查证与定位**（**全部已本机下载并目视打开核验**）：
  - [D05 · CMU 15-445 第 39、42、47 页](https://15445.courses.cs.cmu.edu/fall2024/slides/08-indexes1.pdf#page=42)（`sha256: ce2b8b16...` 与索引一致）：顶部左侧渐进任务列表（已完成项灰退、当前项高亮）+ 保持主体位置不动仅高亮新增变更。
  - [D03 · MIT 6.S191 第 34–36 页](https://introtodeeplearning.com/2025/slides/6S191_MIT_DeepLearning_L1.pdf#page=35)（`sha256: 5914ba2d...` 与索引一致）：已讲过的节点在后续步进中退回中性态，降低认知负荷。
  - [R04 · Anthropic Routing](https://assets.claude.com/65050af354d6cb7a930735dc3c6f6e693b9385a4.png) & [Prompt Chaining](https://assets.claude.com/430f593e41769039c477d3e4d6222dc9ad304816.png)：输入/结束端点采用柔和胶囊形（pill），与处理节点、路由/关卡节点形成明确几何区分；互斥出口用柔和圆角分支并就近标注条件。
  - [R03 · AWS AIM341-S 第 22 页](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/aim/AIM341-S_How-to-build-a-real-time-gen-AI-app-with-AWS-Confluent-and-Anthropic-sponsored-by-Confluent.pdf#page=22) & [SMB304 第 18 页](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/smb/SMB304_Generative-AI-architecture-patterns-in-production-for-SMBs.pdf#page=18)：洁净圆角正交连线与数据/控制分层通道。
  - 实测依据：[V01–V13 本机运行记录](../runs/2026-12-15-p29-p34/README.md)。
- **具体构图适配与设计取舍**：
  - **D05 渐进需求条**：顶部新增按步揭示的需求胶囊（已完成灰退、当前蓝框高亮，符合 VS01 不提前剧透后续节点），右侧同步显示 `节点 · 连线` 实时计数。
  - **全节点可计数化（R04 端点胶囊）**：原版中三条短出口（用法、权限边界、空列表）仅为裸文字，画面无法直接数出 7/8/10 节点；新版全部升级为标准端点胶囊，使 4/7/8/10 个节点与 3/6/7/9 条执行线在投影上可逐一核对。
  - **三泳道彻底消除交汇拥挤**：
    - 上泳道（`y=245..354`）专供跨节点数据总线，三条圆角虚线轨间距扩大至 `40px`、`回答 LLM` 顶部接入口间距扩大至 `32px`；新增 `查询改写.text` 向下虚线分接直指 `知识检索`，直观证明改写句同时供给检索与回答端。
    - 中泳道（`y=376..446`）锁定七个主干槽位坐标，任何步进均无跳动；通过顶部色带区分关卡节点（`意图分类`、`条件分支`），副标严谨区分 `单轮生成` 与 `LLM · 有记忆`（落实 A02）。
    - 下泳道（`y=450..585`）专供互斥短出口分支、`非空 ELSE` 徽标与 `LLM.text` 变量标签，与上泳道零干扰。
  - **目视二轮精修**：首轮出图后将“知识检索”副标由 `B 库 Top K` 修正为 `单库检索 · Top K`（严谨覆盖 V12/V13 缺项库实测），并在 `step >= 2` 后柔化左下“两条互斥短出口”字重以贯彻 VS04 焦点转移原则。
- **可编辑源码**：[AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue)
- **出处与许可说明**：纯原创可编辑 SVG，不嵌入第三方原稿；仅在设计上借鉴上述公开资料的阅读结构与端点语法。

#### P24 前后渲染对照

| 状态 | 修订前基线 | 修订后（G1 · `1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（4 节点 · V01） | [knowledge-review/p24-0.jpg](../slidev-v2-4.7-knowledge-review/p24-0.jpg) | [renders/p24-0.jpg](renders/p24-0.jpg) | [renders/960x540/p24-0.jpg](renders/960x540/p24-0.jpg) |
| `step 1`（7 节点 · V02–V04） | [knowledge-review/p24-1.jpg](../slidev-v2-4.7-knowledge-review/p24-1.jpg) | [renders/p24-1.jpg](renders/p24-1.jpg) | — |
| `step 2`（8 节点 · V05–V10） | [knowledge-review/p24-2.jpg](../slidev-v2-4.7-knowledge-review/p24-2.jpg) | [renders/p24-2.jpg](renders/p24-2.jpg) | — |
| `step 3`（10 节点 · V11–V13） | [text-polish/p24-3.jpg](../slidev-v2-4.7-text-polish/renders/p24-3.jpg) | [renders/p24-3.jpg](renders/p24-3.jpg) | [renders/960x540/p24-3.jpg](renders/960x540/p24-3.jpg) |

---

## 三、工程构建、双分辨率与交互验收结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态资源 | **通过** | `npm run build` 退出码 `0`；`0` 个 KaTeX 冗余字体；7 枚 `/art/p39-*.png` 正常打入静态产物 |
| 结构与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次页内揭示 / 124 态**，`slides.md` 无需修改，`[click]` 与 frontmatter 偏差 `0` 处 |
| UnoCSS 冲突检查 | **通过（0 冲突）** | `EvidenceSummary.vue` 与 `AssistantPlan.vue` 全部 SVG 字号均使用带 `px` 单位的 CSS 声明 |
| 1280×720 全态几何与视觉验收 | **通过（0 异常）** | P39（2 态）、P24（4 态）及相邻页（[P23](renders/p23-2.jpg)、[P25](renders/p25-1.jpg)、[P38](renders/p38-2.jpg)、[P40](renders/p40-0.jpg)）均通过自动越界/重叠检测与人工目视二轮复核 |
| 960×540 缩屏验收 | **通过（0 异常）** | P39（2 态）、P24（首末态）在 `960×540` 下文字清晰、无裁切重叠 |
| 键盘前翻与回退验收 | **通过** | CDP 实测 `P24: 0→1→2→3→2→1→0`、`P39: 0→1→0` 状态切换与回退完全准确，拓扑无跳动 |
| 历史交付与工作区隔离 | **完整保留** | 原 `3e9efe4` 初稿包、`25cb91b` 知识版包、`478b3d6` 文字专项图册及本地 6 个环境/部署文件均未受影响 |

---

## 四、后续批次衔接

**评审更新**　[5906540](https://github.com/xupengfeng/Dify_salong/commit/5906540e0558778c32e013f6c2b7df83b4c2b5f2) 的 G1 两页视觉方向已通过评审，AI 协同插图与精确拓扑语法正式采用；[G1 绘图评审与 G2 实施方案](../沙龙第四阶段4.7G1绘图评审与G2实施方案.md)明确的 G1-R01–R06 局部修订及 G2 四页精修现已全部落实验收，详见 [G1 局部修订与 G2 验收记录](../slidev-v2-4.7-g2/README.md)。以下原制作端待评审描述保留为当时记录。

- 本批次为 G1 阶段交付，待审阅确认 P39 的 **AI 协同插图风格规范** 与 P24 的 **拓扑/数据流视觉语法** 后，即可沿同一视觉语言连续推进 **G2（P04、P06、P08、P10）** 与 **G3（P14–P18，同步落实 T01/T02）**。
- 实际教室后排投影可读性、目标电脑离线播放与真人讲授时长仍归属第五阶段预演验收范围。
