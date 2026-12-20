# Dify 沙龙 4.7 · G2 局部修正与技术绘图 G3（P14–P18 连续 RAG 原理图）实施与验收记录

**前序绘图基线**：[0cc0e06](https://github.com/xupengfeng/Dify_salong/commit/0cc0e06296ce146487e055110f77ac54ed43baf1) · **方案基线**：[ec2c837](https://github.com/xupengfeng/Dify_salong/commit/ec2c837c6abfe50a362c591d8db58e4810d9588d) · **文字与知识冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f)  
**执行依据**：[4.7 G2 绘图评审与 G3 实施方案](../沙龙第四阶段4.7G2绘图评审与G3实施方案.md) · [4.7 文字专项评审与技术绘图实施方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md) · [4.2 整体视觉规范 V1.0](../沙龙第四阶段4.2整体视觉规范V1.0.md#vs)

本批次按既定顺序完成 **步骤 0（P04、P06、P08、P10 落实 G2-R01–R04 局部语义修正，共 15 态）** 与 **步骤 1–5（G3 连续 RAG 原理图组 P14 → P15 → P16 → P17 → P18 精修，同步落实 T01 与 T02，共 17 态）**，变更页基准合计 **32 个投影状态**。全稿继续保持 **40 页、84 次页内揭示、124 个投影状态** 及知识与文字冻结主干；沿用统一 AI 协同绘图规范（本轮零新增 AI 图片，仅在 P14 适度复用 2 枚 G1 共享资产，P15–P18 全部采用精确可编辑 SVG/Vue），并完成 13/14 项参考原件的本机下载、SHA-256 核验与目视查证（D13 59.86 MB 下载超时如实记录）。

---

## 一、步骤 0：G2 遗留局部修正落实（G2-R01–R04）

保留 G2 四页已通过评审的总体构图，仅落实标签、短语、限定边界及对应讲者备注修正，不增加页内揭示次数。

| 编号 | 页面 | 修订落实详情 | 对应源码 |
| --- | --- | --- | --- |
| G2-R01 | P04 | 将 K01 回环标注由“高质量向量索引按需调用向量模型”修正为“向量索引与向量检索依赖向量模型”，避免误读为向量路径可省去向量模型；将底栏由“经济与全文索引”修正为“向量索引与向量检索依赖相应向量表示；经济索引或纯全文检索路径不以向量模型为必需条件（固定版本经典知识库路径）”，同步修订 P04 讲者备注。 | [PlatformMap.vue](../../materials/slidev-v2/components/PlatformMap.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G2-R02 | P06 | 在下部运行期全三态固定标明“接口关系示意 · 未接真实日历”，将中心节点与日历副标分别明确为“已发布应用（示意）”与“外部业务系统（示意）”，区分上部真实模型列表截图；将授权域 1 与三态底部结论修订为“三类逻辑授权域须分别核验：一类授权不自动授予另一类权限（不等同于物理隔离或绝对安全保证）”，同步更新 P06 讲者备注。 | [ResourceCalls.vue](../../materials/slidev-v2/components/ResourceCalls.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G2-R03 | P08 | 在 `step 1` 明确 `T1–T4 / T1–T2` 为本例 Token 位置编号（非真实词表 ID），并将“逐字切分 / 按词合并”修订为“本例切分为四个单元 / 本例合并为两个单元”；在 `step 2–4` 将“候选词”改为“候选 Token”（二轮精修同步调整列间距消除与 `logits` 贴合），维持选择前中性同等强调而条长仍不同；在 `step 4` 明确“周五前”是“从原始前缀‘截止时间’另一路续写”，非追加“未”后的同一步候选，同步 P08 备注。 | [TokenSequence.vue](../../materials/slidev-v2/components/TokenSequence.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G2-R04 | P10 | 去除易被误读为独立实测的“案例验证”标签，将会议记录 A/B 明确标注为“教学情景示意 · 会议记录”与“假设补充记录 B（反事实）”，并标明“× 未选入本轮消息（非容量截断）”；将借阅助手末态标注为“配置示意节选 · 借阅助手（依据配置示意 · 非完整 API 载荷）”；将 `history` 改为虚线框“历史分组”（过往 `user/assistant` 消息，非独立标准角色），保留 K02 容量限制与模板引用语法，同步 P10 备注。 | [ContextWindow.vue](../../materials/slidev-v2/components/ContextWindow.vue) · [slides.md](../../materials/slidev-v2/slides.md) |

### G2 局部修正前后对照（P04、P06、P08、P10，共 15 态）

| 页面与状态 | 修正前（G2 · `0cc0e06`） | 修正后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| P04 `step 0` / `step 1` / `step 2` | [g2/p04-2.jpg](../slidev-v2-4.7-g2/renders/p04-2.jpg) | [p04-0](renders/p04-0.jpg) · [p04-1](renders/p04-1.jpg) · [p04-2](renders/p04-2.jpg) | [960/p04-2.jpg](renders/960x540/p04-2.jpg) |
| P06 `step 0` / `step 1` / `step 2` | [g2/p06-0.jpg](../slidev-v2-4.7-g2/renders/p06-0.jpg) · [g2/p06-2.jpg](../slidev-v2-4.7-g2/renders/p06-2.jpg) | [p06-0](renders/p06-0.jpg) · [p06-1](renders/p06-1.jpg) · [p06-2](renders/p06-2.jpg) | [960/p06-0.jpg](renders/960x540/p06-0.jpg) · [960/p06-2.jpg](renders/960x540/p06-2.jpg) |
| P08 `step 0`–`step 4` | [g2/p08-1.jpg](../slidev-v2-4.7-g2/renders/p08-1.jpg) · [g2/p08-4.jpg](../slidev-v2-4.7-g2/renders/p08-4.jpg) | [p08-0](renders/p08-0.jpg) · [p08-1](renders/p08-1.jpg) · [p08-2](renders/p08-2.jpg) · [p08-3](renders/p08-3.jpg) · [p08-4](renders/p08-4.jpg) | [960/p08-1.jpg](renders/960x540/p08-1.jpg) · [960/p08-2.jpg](renders/960x540/p08-2.jpg) · [960/p08-4.jpg](renders/960x540/p08-4.jpg) |
| P10 `step 0`–`step 3` | [g2/p10-0.jpg](../slidev-v2-4.7-g2/renders/p10-0.jpg) · [g2/p10-2.jpg](../slidev-v2-4.7-g2/renders/p10-2.jpg) · [g2/p10-3.jpg](../slidev-v2-4.7-g2/renders/p10-3.jpg) | [p10-0](renders/p10-0.jpg) · [p10-1](renders/p10-1.jpg) · [p10-2](renders/p10-2.jpg) · [p10-3](renders/p10-3.jpg) | [960/p10-0.jpg](renders/960x540/p10-0.jpg) · [960/p10-2.jpg](renders/960x540/p10-2.jpg) · [960/p10-3.jpg](renders/960x540/p10-3.jpg) |

---

## 二、G3 原图查证与共享资产复用清单

### 2.1 本轮参考原件实测查证表（13/14 项已本机核验，1 项如实记录超时限制）

所有第三方原件均仅在会话临时工作区下载、计算 SHA-256 并渲染目标物理页目视查证，未上传或打包至公开仓库。

| 编号 | 对应页码 | 原版定位与核验物理页 | 本机实测 SHA-256（前 12 位） | 与索引一致性 | 实际查证状态与借鉴方法 |
| --- | --- | --- | --- | --- | --- |
| D02 | P14、P15 | [AWS DAT319](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/dat/DAT319_A-practitioners-guide-to-data-for-generative-AI.pdf) 第 13、44 页 | `0dbac0e2fd8d` | 一致 | **已本机渲染目视核验**：第 13 页清晰呈现查询进入多类资源并在生成模型汇合的读写分工；第 44 页横行对照分段策略权衡。不采用暗底与云产品标识。 |
| D08 | P14、P17 | [USENIX SREcon25 EMEA](https://www.usenix.org/system/files/srecon25emea_slides-jausovec.pdf) 第 8、11 页 | `5f891610002f` | 一致 | **已本机渲染目视核验**：第 8 页明确“消息＋指令＋结果”送入 LLM 的消息载荷层次用于 P14；第 11 页多通道汇集至统一资源边界的对照思路用于 P17。 |
| R03（AIM341） | P14、P17 | [AWS AIM341-S](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/aim/AIM341-S_How-to-build-a-real-time-gen-AI-app-with-AWS-Confluent-and-Anthropic-sponsored-by-Confluent.pdf) 第 22 页（Standard RAG） | `483fe2640357` | 本机核验留档 | **已本机渲染目视核验**：借鉴 `PREPROCESSING`（语料→分段→索引）与 `RUNTIME`（查询→检索→生成）的双阶段清晰分区，在 P14 用显式时序边界隔离离线入库与在线问答。 |
| R03（SMB304） | P14 | [AWS SMB304](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/smb/SMB304_Generative-AI-architecture-patterns-in-production-for-SMBs.pdf) 第 18 页（Advanced RAG） | `233953194d6b` | 一致 | **已本机渲染目视核验**：区分 Document data flow（离线数据流）与 Query data flow（在线查询流），仅取通用教学路径，不引入缓存或额外路由。 |
| R03（Lewis） | P14 | [Lewis et al. 2020](https://arxiv.org/pdf/2005.11401) 第 2 页（图 1） | `23e3249e9a1e` | 本机核验留档 | **已本机渲染目视核验**：核对非参数文档索引与参数化生成器的结合边界，在 P14 备注与图面明确本课离线入库不执行联合训练。 |
| R18 | P14、P17、P18 | [InformationRetrieval.png](https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/img/InformationRetrieval.png) · [CrossEncoder.png](https://raw.githubusercontent.com/huggingface/sentence-transformers/main/docs/img/CrossEncoder.png) | `36aa9b103383` / `085b4c169bb7` | 一致 | **已本机目视核验**：借鉴检索召回候选（Retrieve candidates）与重排成对打分（Sentence A + Sentence B → 0..1）的分工表达，贯穿 P17 候选汇集与 P18 库内成对重排。 |
| D06 | P15、P16 | [Stanford CS231n L2](https://cs231n.stanford.edu/slides/2025/lecture_2.pdf) 第 26、33 页 | `191488d0a96f` | 一致 | **已本机渲染目视核验**：第 26 页“固定源文底图＋移动框选范围＋同高注释”直接用于 P15 原表稳定不动而左侧片段/重叠括号逐态上移；第 33 页对照距离度量用于 P16。 |
| R05 | P15 | [Sebastian Gingter Splitting](https://files.speakerdeck.com/presentations/4102a4e78cdd4eab88b91101e226df55/slide_32.jpg)（播放 33 / 页角 34） | `19ddadc43b3b` | 本机核验留档 | **已本机目视核验**：借鉴整份文档拆分为独立片段并列举切分控制因素（分隔符、块长、重叠）的表达，在 P15 末态将其升级为“文档治理 → 自定义分段 → 建立索引”三阶段转换。 |
| D03 | P16 | [MIT 6.S191 L1](https://introtodeeplearning.com/2025/slides/6S191_MIT_DeepLearning_L1.pdf) 第 31 页 | `5914ba2dda90` | 一致 | **已本机渲染目视核验**：借鉴“精确坐标图＋具体数值代入计算”同屏联动，在 P16 右侧将 `q · v` 分量内积与 `‖q‖ ‖v‖` 模长乘积直接对应到甲 `(4,3)`、乙 `(3,4)`。 |
| R10 | P16 | [Google ML Crash Course Fig 4](https://developers.google.com/static/machine-learning/crash-course/images/embeddings_2D.png) | `b8861f7f7952` | 本机核验留档 | **已本机目视核验**：理解人为命名坐标轴的二维教学类比及局限，在 P16 明确标注“二维坐标轴不对应‘预约’或‘到期’等具体属性”。 |
| R17 | P16 | [Stanford CS124 ir-2.pdf](https://web.stanford.edu/class/cs124/lec/ir-2.pdf) 第 41、48、49、50 页 | `5472f170e4da` | 一致 | **已本机渲染目视核验**：第 41 页长度干扰与第 48 页等长圆弧及夹角 `θ` 表达用于 P16 左侧精确等比例坐标系（以 `‖甲‖ = ‖乙‖ = 5` 等半径虚弧辅助辨认，不画单位圆也不把 `(4,3)` 标在单位圆上）。 |
| D05 | P18 | [CMU 15-445 08-indexes1.pdf](https://15445.courses.cs.cmu.edu/fall2024/slides/08-indexes1.pdf) 第 42 页 | `ce2b8b16231c` | 一致 | **已本机渲染目视核验**：借鉴固定主干结构、退淡非当前项、单点高亮状态变化的渐进表达，用于 P18 保持左侧候选身份不动而右侧依次切换 Top K 与 0.85 阈值筛选。 |
| D13 | P17、P18 | [rstudio::conf 2022 04_data_communication.pdf](https://rstudio-conf-2022.github.io/ggplot2-graphic-design/materials/04_data_communication.pdf) 第 83、87 页 | *未完整取得* | 受限留记 | **本机下载超时（59.86 MB，40 秒接收 8.59 MB 后中断）**：按 G3 实施方案如实记录访问限制，不伪称重新查看原页；P17/P18 改以已本机核验的 R18、D05、D08 及已审核的 4.1/4.2 视觉读法为依据。 |

### 2.2 G1 共享 AI 视觉资产复用台账（零新增 AI 图片）

严格遵守“不为统一风格强制添加等轴测插图”原则：仅在 P14 的外部索引容器与回答模型处克制复用 2 枚既有 G1 透明资产，P15–P18 全部采用精确可编辑 SVG 表格、几何坐标、集合图与量化条形图。

| 共享资产文件 | 概念锚点 | 本轮复用位置与尺寸 |
| --- | --- | --- |
| `p39-rag.png` | 数据库与知识检索 | P14（`50×46`，上部离线入库 `外部索引库` 卡片锚点） |
| `p39-llm.png` | 序列与模型 | P14（`42×36`，下部在线问答 `回答模型（实际输入消息）` 卡片徽标） |

---

## 三、G3 五页连续 RAG 原理图逐页精修记录（P14 → P18）

五页统一使用共享 [loanRules.js](../../materials/slidev-v2/data/loanRules.js) 及 [L1 原稿](../../materials/slidev/public/library/guide-original.md)、[L1 清洗稿](../../materials/slidev/public/library/guide-clean.md) 的同一问题与条款身份（甲＝表一第 2 行无人预约、乙＝表一第 3 行已被预约、丙＝表一第 1 行已逾期），但按各自核心机制采用五种差异化构图。

### 3.1 P14 · RAG 的知识索引与在线生成机制（3 态，落实 T01）

- **构图策略**：离线/在线双阶段架构＋显式时序边界＋与 P10 一致的 `Context` 注入语法。
- **核心落实与 T01**：
  - 上部浅灰容器为“提问前 · 离线入库”（`L1 借阅指南 → 清洗与分段 → 外部索引库`＋`索引出处 · 第一节 表一`），明确“不随每次问答重建、不修改模型权重、文档变更须同步更新索引”。
  - `step 0` 下部对照四种知识利用方式，**完整落实 T01**：将微调修订为“适配稳定任务模式与输出风格，不保证知识时效”，彻底删除“知识更新依赖重训”；同时在 RAG 行明确“更新须同步建索引”，不暗示更新自动即时生效。
  - `step 1–2` 下部切入“提问后 · 在线问答”，以正交跨边界连线“查询已有索引”衔接离线索引库与在线检索；右侧 `回答模型（实际输入消息）` 沿用 P10 的 `system`（内嵌蓝色虚线 `+ Context 引用：乙（表一第 3 行）`）＋ `user` 消息槽图形语法，`step 2` 展示下方蓝色“原问携带业务条件 → 与条款汇合”路径并给出表一第 3 行原文结论；底部明确通用教学 RAG 路径限定。
  - **二轮目视精修**：微调右上角 `索引出处` 虚线卡宽度至 `306 px` 并收紧字号至 `17 px`，扩大右内距留白。
- **源码与许可**：[RagStages.vue](../../materials/slidev-v2/components/RagStages.vue)（原创可编辑 SVG，复用 2 枚 G1 原创共享资产）。

| 状态 | 基线图 | G3 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（离线入库＋四种方式 T01） | [text-polish/p14-0.jpg](../slidev-v2-4.7-text-polish/renders/p14-0.jpg) | [renders/p14-0.jpg](renders/p14-0.jpg) | [960/p14-0.jpg](renders/960x540/p14-0.jpg) |
| `step 1`（在线检索与 Context 注入） | [kr/p14-1.jpg](../slidev-v2-4.7-knowledge-review/p14-1.jpg) | [renders/p14-1.jpg](renders/p14-1.jpg) | [960/p14-1.jpg](renders/960x540/p14-1.jpg) |
| `step 2`（原问与规则汇合） | [text-polish/p14-2.jpg](../slidev-v2-4.7-text-polish/renders/p14-2.jpg) | [renders/p14-2.jpg](renders/p14-2.jpg) | [960/p14-2.jpg](renders/960x540/p14-2.jpg) |

---

### 3.2 P15 · 文档治理、指代补全与分段机制（4 态）

- **构图策略**：L1 原表稳定置顶＋左侧动态边界括号与列内向上指代箭线＋下部机制诊断与三阶段转换。
- **核心落实**：
  - 完整保留 `guide-original.md` 表一行号、服务对象、当前状态、办理方式及列对齐；`step 0 → 1 → 2` 左侧括号由“孤立段（行 3）”→“Overlap 向上 +1 行（行 2–3）”→“跨两行才闭合（行 1–3）”递进，列内向上箭头逐跳追溯 `同上 ↑ 同上 ↑ 普通图书`。
  - `step 1` 下部增加 `前一段 / 重叠区 / 当前段` 相邻重叠窗口图示，直证 Overlap 仅是边界缓冲，不能保证跨行指代语义完整；`step 2` 以“块长过短 ↔ 块长过长”双向权衡卡引出文档治理先行的工程结论。
  - `step 3` 以三段式色带清晰分离 **① 文档治理（分段前）→ ② 分段 Chunking（本课 `===CHUNK===` 自定义路径）→ ③ 建立索引**，明确分隔符、块长上限与重叠只是配置控制因素，语义完整性仍须人工检查；下方并置来自现有 `guide-clean.md` 的甲、乙独立片段，并与原表第 2、3 行号对齐，底栏保留 P27 中 `A→A′` 同改清洗与分段不拆分归因的限定。
  - **二轮目视精修**：优化 `step 1` 重叠窗口内文字居中与字号避免贴边；固定向上指代箭线于 `x=416` 稳定列位避免跨步跳动；加宽末态左侧 `行2 → 甲`、`行3 → 乙` 胶囊至 `84 px`。
- **源码与许可**：[ChunkBoundaries.vue](../../materials/slidev-v2/components/ChunkBoundaries.vue)（纯原创可编辑 SVG）。

| 状态 | 基线图 | G3 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（孤立第 3 行语义缺口） | [kr/p15-0.jpg](../slidev-v2-4.7-knowledge-review/p15-0.jpg) | [renders/p15-0.jpg](renders/p15-0.jpg) | [960/p15-0.jpg](renders/960x540/p15-0.jpg) |
| `step 1`（Overlap +1 行局限） | [kr/p15-1.jpg](../slidev-v2-4.7-knowledge-review/p15-1.jpg) | [renders/p15-1.jpg](renders/p15-1.jpg) | [960/p15-1.jpg](renders/960x540/p15-1.jpg) |
| `step 2`（跨两行追溯与块长权衡） | [kr/p15-2.jpg](../slidev-v2-4.7-knowledge-review/p15-2.jpg) | [renders/p15-2.jpg](renders/p15-2.jpg) | [960/p15-2.jpg](renders/960x540/p15-2.jpg) |
| `step 3`（三环节分离与清洗片段） | [text-polish/p15-3.jpg](../slidev-v2-4.7-text-polish/renders/p15-3.jpg) | [renders/p15-3.jpg](renders/p15-3.jpg) | [960/p15-3.jpg](renders/960x540/p15-3.jpg) |

---

### 3.3 P16 · Embedding 表示与余弦相似度（3 态，落实 T02）

- **构图策略**：精确等比例二维几何（纯 SVG，严禁 AI 生成坐标或公式）＋分量/范数联动公式＋业务条件核对。
- **核心落实与 T02**：
  - 坐标原点 `(130, 568)`、横纵等比例 `unit = 82 px`：`q=(1,0)` 尖端 `(212,568)`，`甲=(4,3)` 尖端 `(458,322)`，`乙=(3,4)` 尖端 `(376,240)`，模长均为 `5`（附等半径 `r=5` 轻虚弧证明等长，不画单位圆），余弦分别为 `0.8`（`≈ 36.87°`）与 `0.6`（`≈ 53.13°`），角弧与标签严格按同比例映射。
  - **严格落实 VS01/VS04 与色彩分离**：`step 0` 仅突出 `q`，甲、乙双向量及预览胶囊完全对称中性；`step 1` 仅强调方向更接近的甲并揭示余弦与夹角；`step 2` **撤去甲的蓝色强调**（退回中性灰标“无人预约（不适用）”），转而仅强调业务适用的乙（“✓ 已被预约（适用）”），绝不用蓝色同时代表“最相近”和“业务正确”。
  - **T02 全三态持续显示**：右上角 `.scope` 与底部注脚在全部三态持续保留“二维教学示例 · 非实测向量”，明确非高维实际投影、坐标轴无业务属性、与 P28 实测分严格隔离。
  - **二轮目视精修**：调整甲角弧半径至 `106 px` 并校准 `≈ 36.87°` 与 `≈ 53.13°` 标注位，使两角度值完全避开乙角弧与射线。
- **源码与许可**：[EmbeddingAngles.vue](../../materials/slidev-v2/components/EmbeddingAngles.vue)（纯原创可编辑 SVG）。

| 状态 | 基线图 | G3 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（等比例坐标与中性提问） | [kr/p16-0.jpg](../slidev-v2-4.7-knowledge-review/p16-0.jpg) | [renders/p16-0.jpg](renders/p16-0.jpg) | [960/p16-0.jpg](renders/960x540/p16-0.jpg) |
| `step 1`（公式与余弦夹角计算） | [kr/p16-1.jpg](../slidev-v2-4.7-knowledge-review/p16-1.jpg) | [renders/p16-1.jpg](renders/p16-1.jpg) | [960/p16-1.jpg](renders/960x540/p16-1.jpg) |
| `step 2`（撤甲强调·核对业务适用乙） | [text-polish/p16-2.jpg](../slidev-v2-4.7-text-polish/renders/p16-2.jpg) | [renders/p16-2.jpg](renders/p16-2.jpg) | [960/p16-2.jpg](renders/960x540/p16-2.jpg) |

---

### 3.4 P17 · 向量检索、全文检索与混合召回（3 态，落实 T02）

- **构图策略**：左栏双路机制卡＋片段标识对照表，右栏三态集合演进（分路独立集合 → 交集乙识别 → 按片段标识去重并集），保持与 P16/P18 差异化。
- **核心落实与 T02**：
  - 固定教学集合向量 `{甲, 乙}`、全文 `{乙, 丙}`（引入丙＝表一第 1 行已逾期），右栏右上角常驻“集合合并 · 未排序无分”护栏，不提前引入排序名次或分值。
  - 全文检索卡片及讲者备注明确为“基于分词词项匹配与词项相关排序机制（非严格字面等值）”，不将自然语言词项匹配一概表述为精确匹配。
  - 明确 4 个返回项对应 3 个独立片段，乙按片段标识（表一第 3 行）归并去重（非按分数或字面去重），两路同中不保证名次或业务适用，混合检索不等同于简单求并集。
  - **T02 全三态持续显示**：右上角 `.scope` 与底部注脚全程标明“候选集合教学示例 · 非实测分路日志”，并与 P28 实测第 3 项为第二节区分（不将丙视作实测第 3 名）。
  - **二轮/三轮目视精修**：修复左下角 `<tspan class="hint">` 命中全局 `21px` 样式导致的右框溢出，适度扩宽左卡至 `446 px`、收紧维恩圆半径至 `134 px`（交集偏心 `76 px`）并拓宽底部结论胶囊，令圆弧、文字与卡片边界留白均衡。
- **源码与许可**：[HybridSets.vue](../../materials/slidev-v2/components/HybridSets.vue)（纯原创可编辑 SVG）。

| 状态 | 基线图 | G3 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（双路分列 4 返回项） | [kr/p17-0.jpg](../slidev-v2-4.7-knowledge-review/p17-0.jpg) | [renders/p17-0.jpg](renders/p17-0.jpg) | [960/p17-0.jpg](renders/960x540/p17-0.jpg) |
| `step 1`（交集乙按标识归并） | [kr/p17-1.jpg](../slidev-v2-4.7-knowledge-review/p17-1.jpg) | [renders/p17-1.jpg](renders/p17-1.jpg) | [960/p17-1.jpg](renders/960x540/p17-1.jpg) |
| `step 2`（去重并集 3 独立片段） | [text-polish/p17-2.jpg](../slidev-v2-4.7-text-polish/renders/p17-2.jpg) | [renders/p17-2.jpg](renders/p17-2.jpg) | [960/p17-2.jpg](renders/960x540/p17-2.jpg) |

---

### 3.5 P18 · 重排评分、Top K 与阈值筛选机制（4 态）

- **构图策略**：顶部 K04 两层运行时处理＋独立观察入口；左侧“无序候选 → 成对打分排序”斜率追踪图；右侧“二选一库内排序 → 单库节点说明 → 统一 0–1 数值刻度轴筛选图”。
- **核心落实**：
  - 上部固定标识 `① 知识库内检索 → ② 应用知识检索节点 → 回答模型`，右侧独立虚线框单列“独立观察入口：召回测试面板（不参与运行）”，落实 K04 并保留“单库高质量索引教学路径”限定。
  - `step 0` 明确区分加权融合（“权重用于相关性分数融合，不是按比例分配候选条数配额”）与模型重排（查询＋单条候选成对打分），强调重排不能补回未召回条款。
  - `step 1–3` 保持教学设定分甲 `0.94`、乙 `0.76`、丙 `0.31`，并在 `step 2` 与 `step 3` 均**从同一份库返回列表独立重筛**，于统一 `0.0 — 0.5 — 1.0` 数值刻度基线上绘制等比例条长、水平 `Top K = 2` 截断线与垂直 `0.85` 阈值线，明确区分“超出 Top K”与“低于阈值”。
  - **严格消除蓝色多义冲突**：以深墨黑实心徽标“本题适用”及文字标签固定标识乙的业务适用身份，高分保留条形采用深墨黑 `#141923`（绝不用蓝色表示高分），Dify 蓝严格只指示当前步骤的焦点机制（`step 0` 库内检索、`step 1` 排序追踪、`step 2` Top K 截断、`step 3` 0.85 阈值筛除乙）。明确教学设定分非事实正确概率或实测模型分，与 P16/P17 及 P28/P31 严格隔离。
  - **二轮目视精修**：精简右上角 `.scope` 为“单库高质量索引 · 教学设定分”消除与主标题贴合；拓宽 `step 0` 方式 A 蓝框至 `482 px`；将条形分值（`0.94 / 0.76 / 0.31`）左对齐置于各条形左端形成整齐竖列，彻底避开 `0.85` 垂直阈值虚线。
- **源码与许可**：[CandidateRanking.vue](../../materials/slidev-v2/components/CandidateRanking.vue)（纯原创可编辑 SVG）。

| 状态 | 基线图 | G3 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（两层结构与库内二选一） | [text-polish/p18-0.jpg](../slidev-v2-4.7-text-polish/renders/p18-0.jpg) | [renders/p18-0.jpg](renders/p18-0.jpg) | [960/p18-0.jpg](renders/960x540/p18-0.jpg) |
| `step 1`（成对重排追踪与节点职责） | [kr/p18-1.jpg](../slidev-v2-4.7-knowledge-review/p18-1.jpg) | [renders/p18-1.jpg](renders/p18-1.jpg) | [960/p18-1.jpg](renders/960x540/p18-1.jpg) |
| `step 2`（同尺度 Top K=2 阈值关） | [kr/p18-2.jpg](../slidev-v2-4.7-knowledge-review/p18-2.jpg) | [renders/p18-2.jpg](renders/p18-2.jpg) | [960/p18-2.jpg](renders/960x540/p18-2.jpg) |
| `step 3`（同库重筛 0.85 阈值截断乙） | [text-polish/p18-3.jpg](../slidev-v2-4.7-text-polish/renders/p18-3.jpg) | [renders/p18-3.jpg](renders/p18-3.jpg) | [960/p18-3.jpg](renders/960x540/p18-3.jpg) |

---

## 四、集中工程构建、双分辨率与交互验收结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态资源 | **通过** | `npm run build` 退出码 `0`（10.82 s）；`0` 个 KaTeX 冗余字体；7 枚 `/art/p39-*.png` 与 `/evidence/models.jpg` 完整打入 `dist/` |
| 结构与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次页内揭示 / 124 态**；40 页讲者备注 `[click]` 标记与 frontmatter `clicks` 偏差 `0` 处 |
| UnoCSS 与 SVG 字号规范 | **通过（0 冲突）** | 全部 9 个修改组件（P04/P06/P08/P10/P14–P18）零无单位 SVG `font-size` 属性，统一使用带 `px` 单位的 CSS 声明 |
| 1280×720 全态几何与视觉验收 | **通过（0 异常）** | 9 个变更页全部 **32 个状态**（G2 修正 15 态＋G3 新精修 17 态）实现 `0` 越界、`0` 文字/标题重叠、`0` 破图，并完成多轮人工逐图目视复核 |
| 960×540 缩屏验收 | **通过（0 异常）** | 覆盖 G3 五页全部 17 态及 G2 修正重点态共 **26 张** `960×540` 缩屏图，均 `0` 越界、`0` 重叠，核心公式、角弧、集合与刻度线清晰可辨 |
| 相邻与保护页无回归核验 | **通过（0 异常）** | 实测渲染 9 个相邻/保护页（[P03](renders/adj-p03-1.jpg)、[P05](renders/adj-p05-2.jpg)、[P07](renders/adj-p07-2.jpg)、[P09](renders/adj-p09-2.jpg)、[P11](renders/adj-p11-2.jpg)、[P13](renders/adj-p13-3.jpg)、[P19](renders/adj-p19-4.jpg)、[P23](renders/adj-p23-2.jpg)、[P40](renders/adj-p40-0.jpg)），均 `0` 越界、`0` 重叠；P23 P0 布局修复、P40 K09 锚定及 T03/T04/T05 对应页未受影响 |
| 键盘前翻与回退验收 | **通过（9/9）** | Headless Chrome CDP 实测 `ArrowRight` / `ArrowLeft` 全程步进与回退：P04（`0↔2`）、P06（`0↔2`）、P08（`0↔4`）、P10（`0↔3`）、P14（`0↔2`）、P15（`0↔3`）、P16（`0↔2`）、P17（`0↔2`）、P18（`0↔3`）全部状态互异（`distinct=true`）且完全可逆（`reversible=true`） |
| 历史交付与工作区隔离 | **完整保留** | 原 `3e9efe4` 初稿包、`25cb91b` 知识版包、`478b3d6` 文字专项图册、`5906540` G1 与 `0cc0e06` G2 验收图册、真实实验证据只读状态及本地 6 个环境/部署文件与 `.mineru-service.lock` 均保持隔离未混入提交 |

---

## 五、阶段进度与后续批次衔接

**评审更新**：351ce5e 的 G2-R01–R04 通过复核并关闭，G3 五页及 T01/T02 通过阶段评审。[G3 绘图评审与 G4 实施方案](../沙龙第四阶段4.7G3绘图评审与G4实施方案.md)明确 G3-R01–R04 局部修正及下一批 P19–P21、P38，以下制作端原描述保留为历史记录。

- **当前技术绘图进度**：已完成 G1（P39、P24，含 G1-R01–R06）、G2（P04、P06、P08、P10，含 G2-R01–R04）与 G3（P14–P18，含 T01/T02），累计完成重点图形 **11 / 23 页（约 47.8%）**。
- **下一批次**：待 G3 审阅确认后，按[技术绘图总方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md)进入 **G4（P19–P21、P38，时序、执行决策、追踪与状态演进）**，随后推进 G5（P27–P34，落实 T04/T05）与 G6（17 页常规核查，落实 T03），完成后统一开展页面排版与动画播放专项。
- **未验项边界声明**：本轮本机生产构建、双分辨率几何检测与 CDP 键盘验证不替代第五阶段的实际教室后排投影可读性、目标电脑离线播放、真人讲授与实操耗时、普通成员权限及新草稿发布交接验收。
