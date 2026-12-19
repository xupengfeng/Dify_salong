# Dify 沙龙 4.7 · G1 局部修订与技术绘图 G2（P04、P06、P08、P10）实施与验收记录

**前序绘图基线**：[5906540](https://github.com/xupengfeng/Dify_salong/commit/5906540e0558778c32e013f6c2b7df83b4c2b5f2) · **方案基线**：[bce2e9b](https://github.com/xupengfeng/Dify_salong/commit/bce2e9b0673f8de45238c5447dbc2779685cd7c6) · **文字与知识冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f)  
**执行依据**：[4.7 G1 绘图评审与 G2 实施方案](../沙龙第四阶段4.7G1绘图评审与G2实施方案.md) · [4.7 文字专项评审与技术绘图实施方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md) · [4.2 整体视觉规范 V1.0](../沙龙第四阶段4.2整体视觉规范V1.0.md#vs)

本批次按实施顺序完成 **步骤 0（P39、P24 落实 G1-R01–R06 局部修订）** 与 **步骤 1–5（G2 四页 P04、P06、P08、P10 精修及集中双分辨率验收）**。全稿继续保持 **40 页、84 次页内揭示、124 个投影状态** 及知识与文字冻结主干；延续“AI 视觉层＋可编辑 SVG/Vue 语义层”协同规范，优先复用 7 枚 G1 透明等轴测共享资产（本轮未额外新生成 AI 图片），按知识关系为四页采用差异化构图，并完成全部 11 项参考原件的本机下载、SHA-256 核验与目视查证。

---

## 一、步骤 0：G1 局部修订落实（G1-R01–R06）

| 编号 | 页面 | 修订落实详情 | 对应源码 |
| --- | --- | --- | --- |
| G1-R01 | P39 | 取消底部三项反馈活动的 ①②③ 编号，调整为“单次运行追踪 / 成组测试评价 / 工程迭代交接”三类并列反馈活动；保留由“可核验结果”自右向左回到“需求与边界”及“Dify 应用编排”的回传方向，并在底轨右侧增加清晰向左方向提示，无必经串行暗示。 | [EvidenceSummary.vue](../../materials/slidev-v2/components/EvidenceSummary.vue) |
| G1-R02 | P39 | 重排能力坞图文结构（图标＋24 px 粗体核心对象名居上，19.5 px 核心技术词跨列居中居下），主轴对象名同步放大至 24–25 px、次级标注提至 19–20 px、反馈活动胶囊提至 20 px / 说明 19–19.5 px，贴合 4.2 规范的 24–28 px / 19–22 px 目标；删减的细碎表述（治理分段、库内/节点双层筛选、参数解析等）同步补入 [slides.md](../../materials/slidev-v2/slides.md) P39 讲者备注，点击标记与状态数不变。 | [EvidenceSummary.vue](../../materials/slidev-v2/components/EvidenceSummary.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G1-R03 | P39 / G2 共享 | 优先复用现有 7 枚 G1 透明 PNG 资产，本轮 G2 零新增 AI 插图；在 P04、P06、P08 首屏、P10 中克制控制插图面积，确保边界、接口、概率与容器结构为绝对视觉主体。 | [public/art/](../../materials/slidev-v2/public/art/) |
| G1-R04 | P24 | 顶部第二阶段胶囊由“拦截用法与代办”修订为“用法与代办分流”，消除将正常用法咨询与越界代办请求同质化的表述，保留三类互斥出口与权限边界。 | [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) |
| G1-R05 | P24 | 四/七节点“回答 LLM”副标由“单轮生成”修订为“原问＋检索证据”，避免暗示 Chatflow 不支持多轮会话；八/十节点继续标明“LLM · 有记忆”与实际变量绑定。 | [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) |
| G1-R06 | P24 | 八节点说明由“避免改写漂移”修订为“回答 LLM 同收原问、改写句与片段；保留原问以核对改写偏差”，不承诺完全消除偏差。 | [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) |
| 同步可读性优化 | P24 | 在不改变七槽稳定坐标的前提下，将主干处理节点卡片宽度由 116 px 扩至 126 px、高度增至 74 px，节点副标字号由 13.5 px 提升至 15.5 px，变量徽标与图例字号同步提升 1–1.5 px，提升缩屏可读性且未隐藏任何变量或连线。 | [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) |

### G1 修订前后对照（P39、P24）

| 页面与状态 | 修订前（G1 · `5906540`） | 修订后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| P39 `step 0`（主轴与按需能力） | [g1/p39-0.jpg](../slidev-v2-4.7-g1/renders/p39-0.jpg) | [renders/p39-0.jpg](renders/p39-0.jpg) | [renders/960x540/p39-0.jpg](renders/960x540/p39-0.jpg) |
| P39 `step 1`（无编号反馈闭环） | [g1/p39-1.jpg](../slidev-v2-4.7-g1/renders/p39-1.jpg) | [renders/p39-1.jpg](renders/p39-1.jpg) | [renders/960x540/p39-1.jpg](renders/960x540/p39-1.jpg) |
| P24 `step 0`（4 节点 · V01） | [g1/p24-0.jpg](../slidev-v2-4.7-g1/renders/p24-0.jpg) | [renders/p24-0.jpg](renders/p24-0.jpg) | [renders/960x540/p24-0.jpg](renders/960x540/p24-0.jpg) |
| P24 `step 1`（7 节点 · 用法与代办分流） | [g1/p24-1.jpg](../slidev-v2-4.7-g1/renders/p24-1.jpg) | [renders/p24-1.jpg](renders/p24-1.jpg) | — |
| P24 `step 2`（8 节点 · 保留原问核对偏差） | [g1/p24-2.jpg](../slidev-v2-4.7-g1/renders/p24-2.jpg) | [renders/p24-2.jpg](renders/p24-2.jpg) | — |
| P24 `step 3`（10 节点 · 完整拓扑） | [g1/p24-3.jpg](../slidev-v2-4.7-g1/renders/p24-3.jpg) | [renders/p24-3.jpg](renders/p24-3.jpg) | [renders/960x540/p24-3.jpg](renders/960x540/p24-3.jpg) |

---

## 二、G2 原图查证与共享资产复用清单

### 2.1 本轮参考原件实测查证表（全部 11 项已本机打开核验）

所有第三方原件仅在会话临时工作区下载并核验 SHA-256 与物理页画面，未上传或打包至公开仓库。

| 编号 | 对应页码 | 原版定位与核验物理页 | 本机实测 SHA-256（前 12 位） | 与索引一致性 | 实际查证状态与借鉴方法 |
| --- | --- | --- | --- | --- | --- |
| D08 | P04、P06 | [USENIX SREcon25 EMEA](https://www.usenix.org/system/files/srecon25emea_slides-jausovec.pdf) 第 5、8 页 | `5f891610002f` | 一致 | **已本机渲染目视核验**：第 5 页单层干净外框＋三模块水平并列用于 P04 边界与三资源分区；第 8 页左右方向箭线＋载荷标注用于 P06 运行接口方向分离。 |
| D02 | P04、P06、P10 | [AWS DAT319](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/dat/DAT319_A-practitioners-guide-to-data-for-generative-AI.pdf) 第 9、11、12、13 页 | `0dbac0e2fd8d` | 一致 | **已本机渲染目视核验**：第 13 页中枢向多类资源辐射正交连线用于 P04；第 9/11/12 页左固定源栏＋右分层装配区＋侧向结构标示用于 P10 容器装配。不采用 AWS 暗底与云组件标识。 |
| R01 | P04 | [AWS SMB304](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/smb/SMB304_Generative-AI-architecture-patterns-in-production-for-SMBs.pdf) 第 8 页 | `233953194d6b` | 本机核验留档 | **已本机渲染目视核验**：借鉴应用入口、编排构建与底层模型/服务三层职责划分，保留白底轻边界，不画部署容器清单。 |
| R13 | P04、P06 | [Kubernetes Cluster Architecture SVG](https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg) | `3042dc34eeee` | 一致 | **已本机光栅化目视核验**：借鉴单一清晰系统边界将平台内部组件与边界外外部服务商严格隔离的表达方式。 |
| R19 | P06 | [Azure Sequential](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/_images/sequential-pattern.svg) · [Concurrent](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/_images/concurrent-pattern.svg) | `34d6ee351213` / `4eda015e2785` | 一致 | **已本机下载检查 SVG 结构**：借鉴独立扇出（fan-out）与串行链区分，在 P06 下部令模型 API 与工具 API 从 Dify 应用独立端口分出，避免误读为固定执行先后顺序。 |
| D04 | P08 | [台大 ML 2025](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2025-course-data/introduction.pdf) 第 30 页 | `ed28de620b0a` | 一致 | **已本机渲染目视核验**：借鉴复杂文本拆解为有限基本生成单元（`y_i`）的直观引入方式，用于 P08 首屏原文到离散 Token 单元的过渡。 |
| D03 | P08 | [MIT 6.S191 L1](https://introtodeeplearning.com/2025/slides/6S191_MIT_DeepLearning_L1.pdf) 第 22 页 | `5914ba2dda90` | 一致 | **已本机渲染目视核验**：借鉴“左侧机制流程＋右侧带指线注释的数学公式”联动排布，在 P08 中用指线直接将 `z_i`、`τ`、`p_i`、`x_t`、`x_<t` 锚定到概念语义。 |
| R08 | P08 | [The Illustrated GPT-2 候选分数列](https://jalammar.github.io/images/gpt2/gpt2-output-scores-2.png) | `584fad1232e8` | 本机核验留档 | **已本机目视核验**：借鉴词表 logits 列与省略号 `…` 表达完整词表规模，在 P08 左栏显式区分原始 logits 符号列与 Softmax 示意条长，并附“词表其余候选”行。 |
| R14 | P08、P10 | [Transformer Explainer](https://arxiv.org/pdf/2408.04619v2) 第 1、8、9 页（图 1、5、7） | `85a30c92927d` | 一致 | **已本机渲染目视核验**：借鉴图 7B 的 `Tokens → Logits → Softmax 分布` 列式管道与图 7 下方内联前缀拼接栏，使“选出 Token 接回前缀”在 P08 连续可见。 |
| R09 | P10 | [Anthropic Effective Context Engineering](https://assets.claude.com/40cb719b19a16e6b505519933a19250177f25bb8.png) | `1415af40f916` | 本机核验留档 | **已本机目视核验**：借鉴“左侧可用上下文资源池 → 右侧带容量截断线的 Context Window 容器”空间隐喻，在 P10 全四态中以进入/未进入容器直示实际上下文与容量约束。 |

### 2.2 G1 共享 AI 视觉资产复用台账（零新增资产）

| 共享资产文件 | 概念锚点 | 本轮复用页面与控制策略 |
| --- | --- | --- |
| `p39-orchestrate.png` | 编排平台中枢 | P04（`84×68`，编排层左锚点）、P06（`64×46`，运行中心徽标） |
| `p39-llm.png` | 序列与模型 | P04（`52×44`，模型接入卡）、P06（`38×34`，配置表行徽标）、P08（`144×118`，仅用于 `step 0` 编码入口，进入 `step 1–4` 精确图形后退场）、P10（`52×46`，`step 0` 三状态辅助锚点） |
| `p39-rag.png` | 数据库与知识检索 | P04（`50×46`，知识库卡）、P06（`38×34`，配置表行徽标）、P10（`52×46` / `46×42`，Dify Context 检索绑定槽锚点） |
| `p39-tools.png` | 接口连接件 | P04（`50×44`，工具与插件卡）、P06（`38×34`，配置表行徽标） |

---

## 三、G2 四页逐页绘图与精修记录

### 3.1 P04 · Dify 平台总体能力架构（3 态）

- **页码与阅读状态**：P04，`clicks: 2`，共 3 个状态（`step 0` 应用入口与编排执行；`step 1` 三类按需资源与外部服务调用及 K01 向量索引限定；`step 2` 右侧贯穿式管理与运行治理）。
- **核心设计适配与取舍**：
  - 采用 **四层纵向边界架构＋右侧全高治理柱**（区别于 P39 的横向三段主轴与底部反馈闭环）：顶部“网页用户 / 调用方系统”与底部“模型服务 / 外部业务系统”严格置于 `Dify 逻辑职责边界` 外框之外，用虚线外部卡片明确物理/托管部署独立性。
  - 按 `slides.md` 三步讲解严格落实 VS04 焦点转移：`step 0` 聚焦入口与编排中枢；`step 1` 同步聚焦模型接入、知识库、工具与插件三项按需资源及跨边界出口，并用独立虚线回环标示 K01“高质量向量索引按需调用向量模型”；`step 2` 焦点移至右侧跨越全部三层的 `管理与运行` 支架柱，无任何请求箭头进入并注明“贯穿全周期 · 非请求末端节点”。
  - **二轮目视精修**：首轮渲染后发现右侧治理柱副标贴近右边框、K01 注释略触右侧工具出口箭线及底栏“平台边界外”文案偏紧；二轮拓宽治理柱至 `268 px`、将 K01 注释居中收敛至 `x=404..690` 净空廊道、底部分置“本地 / 云端部署”与“均位于平台逻辑边界之外”，全部消除拥挤与穿线。
- **可编辑源码与许可**：[PlatformMap.vue](../../materials/slidev-v2/components/PlatformMap.vue)（原创可编辑 SVG，复用 4 枚 G1 原创 AI 透明图标，无第三方版权素材）。

| 状态 | 基线图 | G2 修订后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（入口与编排） | [knowledge-review/p04-0.jpg](../slidev-v2-4.7-knowledge-review/p04-0.jpg) | [renders/p04-0.jpg](renders/p04-0.jpg) | [renders/960x540/p04-0.jpg](renders/960x540/p04-0.jpg) |
| `step 1`（按需资源与 K01） | [knowledge-review/p04-1.jpg](../slidev-v2-4.7-knowledge-review/p04-1.jpg) | [renders/p04-1.jpg](renders/p04-1.jpg) | [renders/960x540/p04-1.jpg](renders/960x540/p04-1.jpg) |
| `step 2`（贯穿式管理与运行） | [text-polish/p04-2.jpg](../slidev-v2-4.7-text-polish/renders/p04-2.jpg) | [renders/p04-2.jpg](renders/p04-2.jpg) | [renders/960x540/p04-2.jpg](renders/960x540/p04-2.jpg) |

---

### 3.2 P06 · 资源接入与三类接口授权域（3 态）

- **页码与阅读状态**：P06，`clicks: 2`，共 3 个状态（`step 0` 开发配置准备与节点绑定，下部保持对称提问态；`step 1` 揭晓外部调用方经应用 API 与授权域 1；`step 2` 展开模型 API / 工具 API 独立扇出与授权域 2、3）。
- **核心设计适配与取舍**：
  - 与 P04 彻底区分构图：以水平虚线明确划分 **上部“开发配置与节点绑定”** 与 **下部“运行期接口与授权”** 两个阶段域。
  - 上部保留原比例实机截图 [models.jpg](../../materials/slidev-v2/public/evidence/models.jpg)（不改字、不重绘），右侧升级为带 G1 小图标和 `工作区准备 → 应用节点绑定` 显式流向箭头的结构化对照卡。
  - 下部以 `Dify 应用` 为运行中心，将三类独立授权域（`授权域 1 · 应用密钥`、`授权域 2 · 工作区模型凭据`、`授权域 3 · 外部业务授权`）分别用虚线域卡显式挂接在各自请求方向下方；模型 API 与工具 API 从独立端口扇出，明确不表达固定先后顺序。
  - **二轮目视精修**：首轮核查发现 `step 0` 左侧路径曾单独标注“哪类接口？”，可能违反 VS01 暗示外部发起方答案；二轮彻底移除该单侧标签使左右三条中性虚线完全对称，并加宽授权域 1 域卡至 `246 px` 增加内边距。
- **可编辑源码与许可**：[ResourceCalls.vue](../../materials/slidev-v2/components/ResourceCalls.vue)（原创可编辑 SVG，结合本机实机截图与 4 枚 G1 原创共享资产）。

| 状态 | 基线图 | G2 修订后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（配置绑定与提问态） | [knowledge-review/p06-0.jpg](../slidev-v2-4.7-knowledge-review/p06-0.jpg) | [renders/p06-0.jpg](renders/p06-0.jpg) | [renders/960x540/p06-0.jpg](renders/960x540/p06-0.jpg) |
| `step 1`（应用 API 与授权域 1） | [knowledge-review/p06-1.jpg](../slidev-v2-4.7-knowledge-review/p06-1.jpg) | [renders/p06-1.jpg](renders/p06-1.jpg) | — |
| `step 2`（三类接口完整授权域） | [text-polish/p06-2.jpg](../slidev-v2-4.7-text-polish/renders/p06-2.jpg) | [renders/p06-2.jpg](renders/p06-2.jpg) | [renders/960x540/p06-2.jpg](renders/960x540/p06-2.jpg) |

---

### 3.3 P08 · Token 编码与自回归生成机制（5 态）

- **页码与阅读状态**：P08，`clicks: 4`，共 5 个状态（`step 0` 编码猜测入口；`step 1` `cl100k_base` 与 `o200k_base` 同原文对齐切分对照；`step 2` 第 1 步前缀与正温度 Softmax 分布；`step 3` 选出“未”接回前缀、链式分解与重算第 2 步分布；`step 4` 选出“明确”并区分生成概率与事实正确率）。
- **核心设计适配与取舍**：
  - **编码阶段（`step 0–1`）**：仅在 `step 0` 右侧适量复用 `p39-llm.png` 形成 `待切分短语 → 切分编码 → ? 个 Token → 送入模型` 的因果引导；`step 1` 建立四列垂直对齐标尺，直观对照同一“无人预约”在 `cl100k_base`（`T1–T4` 逐字 4 单元）与 `o200k_base`（`T1–T2` 按词 2 单元）的切分边界，保留 `tiktoken 0.12.0` 限定。
  - **自回归机制阶段（`step 2–4`）**：完全由精确可编辑 SVG/Vue 绘制，严禁 AI 生成公式或概率图。顶部五段管道下方增加显式 **自回归回传弧**（`解码选择 → 接回前缀，重算下一步条件分布`）；中部建立稳定不变的前缀拼接槽，逐步落入 `[ 未 ]` 与 `[ 明确 ]`；左下显式呈现 `候选词 | logits 符号列 | Softmax 示意条长 + 词表其余候选省略行`，在选词前（`step 2` 与 `step 3`）所有候选条保持中性等权（严格遵守 VS01 不提前泄答案）；右下采用 D03 式指线注释公式，将 `z_i`、`τ > 0`、`p_i`、`x_t`、`x_<t` 与文字说明直接对应。
  - **二轮目视精修**：首轮核查将 `step 0` 调整为严格自左向右的“短语 → Token → 模型”流向；校准 `step 2/3` 公式指线使其精准指向 `z_i`、`τ`、`x_t`、`x_<t` 字符中心；将 `step 3` 底部重算提示改为通用形式 `P(xₜ | …截止时间未)`，避免在 `step 4` 揭晓前点名“明确”。
- **可编辑源码与许可**：[TokenSequence.vue](../../materials/slidev-v2/components/TokenSequence.vue)（纯原创可编辑 SVG/Vue，仅首屏复用 1 枚 G1 共享图标）。

| 状态 | 基线图 | G2 修订后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（编码猜测入口） | [knowledge-review/p08-0.jpg](../slidev-v2-4.7-knowledge-review/p08-0.jpg) | [renders/p08-0.jpg](renders/p08-0.jpg) | — |
| `step 1`（双编码器对齐切分） | [knowledge-review/p08-1.jpg](../slidev-v2-4.7-knowledge-review/p08-1.jpg) | [renders/p08-1.jpg](renders/p08-1.jpg) | [renders/960x540/p08-1.jpg](renders/960x540/p08-1.jpg) |
| `step 2`（logits 与 Softmax） | [knowledge-review/p08-2.jpg](../slidev-v2-4.7-knowledge-review/p08-2.jpg) | [renders/p08-2.jpg](renders/p08-2.jpg) | [renders/960x540/p08-2.jpg](renders/960x540/p08-2.jpg) |
| `step 3`（选“未”接回与重算） | [knowledge-review/p08-3.jpg](../slidev-v2-4.7-knowledge-review/p08-3.jpg) | [renders/p08-3.jpg](renders/p08-3.jpg) | [renders/960x540/p08-3.jpg](renders/960x540/p08-3.jpg) |
| `step 4`（选“明确”与概率/事实界限） | [text-polish/p08-4.jpg](../slidev-v2-4.7-text-polish/renders/p08-4.jpg) | [renders/p08-4.jpg](renders/p08-4.jpg) | [renders/960x540/p08-4.jpg](renders/960x540/p08-4.jpg) |

---

### 3.4 P10 · 上下文组织与容量约束（4 态）

- **页码与阅读状态**：P10，`clicks: 3`，共 4 个状态（`step 0` 三种上下文概念嵌套空间蓝图；`step 1` 会议记录 A/B 可用区与右侧实际输入对照；`step 2` 核验记录 B 留在窗口外；`step 3` 借阅助手 Dify Context 模板引用合入系统消息）。
- **核心设计适配与取舍**：
  - **用嵌套容器蓝图取代纯文字概念表（`step 0`）**：将原有三行纯文字表格重绘为一眼可读的空间关系图——右侧外框代表 `Context Window` 容量边界（底部设虚线分隔的“输出预留区”并标明比例仅为示意）；内部托盘装入 `system / history / user / tool…` 消息块代表 `实际上下文`；左侧独立卡片为 `Dify Context 字段` 配置槽，通过蓝色“模板引用”箭线直接嵌入 `system` 消息内部虚线槽，从图形结构证明其不是新增 API 消息角色。
  - **贯穿四态的“左池 → 右窗”装配语法（`step 1–3`）**：左侧虚线资源池放置全部可用文档/历史，右侧固定尺寸实体容器代表本轮 `Context Window`。在案例一中通过“送入”箭线与“× 本轮未送入（窗口外）”徽标形成物理内外对照；在案例二中保留完全一致的容器骨架，展示 `借阅指南检索结果 → Context 字段 → 提示模板引用 → system 消息内部插槽` 的完整路径。
  - **二轮目视精修**：首轮核查发现 `step 3` 蓝色“模板引用”箭线的箭头末端被后绘制的右侧 `system` 矩形遮挡；二轮调整 SVG 图层顺序将连接箭线置顶，确保蓝色箭头清晰落于内嵌 `Context` 虚线槽左侧边缘。
- **可编辑源码与许可**：[ContextWindow.vue](../../materials/slidev-v2/components/ContextWindow.vue)（纯原创可编辑 SVG/Vue，适量复用 2 枚 G1 共享图标）。

| 状态 | 基线图 | G2 修订后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（三概念嵌套空间图） | [text-polish/p10-0.jpg](../slidev-v2-4.7-text-polish/renders/p10-0.jpg) | [renders/p10-0.jpg](renders/p10-0.jpg) | [renders/960x540/p10-0.jpg](renders/960x540/p10-0.jpg) |
| `step 1`（会议记录 A/B 对照） | [knowledge-review/p10-1.jpg](../slidev-v2-4.7-knowledge-review/p10-1.jpg) | [renders/p10-1.jpg](renders/p10-1.jpg) | — |
| `step 2`（记录 B 未送入核验） | [knowledge-review/p10-2.jpg](../slidev-v2-4.7-knowledge-review/p10-2.jpg) | [renders/p10-2.jpg](renders/p10-2.jpg) | [renders/960x540/p10-2.jpg](renders/960x540/p10-2.jpg) |
| `step 3`（Dify Context 模板引用） | [text-polish/p10-3.jpg](../slidev-v2-4.7-text-polish/renders/p10-3.jpg) | [renders/p10-3.jpg](renders/p10-3.jpg) | [renders/960x540/p10-3.jpg](renders/960x540/p10-3.jpg) |

---

## 四、集中工程构建、双分辨率与交互验收结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态资源 | **通过** | `npm run build` 退出码 `0`（12.55 s）；`0` 个 KaTeX 冗余字体；7 枚 `/art/p39-*.png` 与 `/evidence/models.jpg` 完整打入 `dist/` |
| 结构与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次页内揭示 / 124 态**；40 页讲者备注 `[click]` 标记与 frontmatter `clicks` 偏差 `0` 处 |
| UnoCSS 与 SVG 字号规范 | **通过（0 冲突）** | 全部 6 个修改组件零无单位 SVG `font-size` 属性，全部采用带 `px` 单位的 CSS 声明 |
| 1280×720 全态几何与视觉验收 | **通过（0 异常）** | 6 个改动页全部 **21 个状态**（P04×3、P06×3、P08×5、P10×4、P24×4、P39×2）均实现 `0` 越界、`0` 文字重叠、`0` 破图，并完成二轮人工目视复核 |
| 960×540 缩屏验收 | **通过（0 异常）** | 覆盖全部 6 页重点及最密态共 **16 张** `960×540` 缩屏图，无裁切重叠，核心图形语义与标注清晰可辨 |
| 相邻页无回归核验 | **通过（0 异常）** | 实测渲染 9 个相邻页（[P03](renders/adj-p03-1.jpg)、[P05](renders/adj-p05-2.jpg)、[P07](renders/adj-p07-2.jpg)、[P09](renders/adj-p09-2.jpg)、[P11](renders/adj-p11-2.jpg)、[P23](renders/adj-p23-2.jpg)、[P25](renders/adj-p25-1.jpg)、[P38](renders/adj-p38-2.jpg)、[P40](renders/adj-p40-0.jpg)），均 `0` 越界、`0` 重叠，P23 P0 修复与 P40 K09 锚定保持完好 |
| 键盘前翻与回退验收 | **通过（6/6）** | Headless Chrome CDP 实测 `ArrowRight` / `ArrowLeft` 全程步进与回退：P04（`0↔2`）、P06（`0↔2`）、P08（`0↔4`）、P10（`0↔3`）、P24（`0↔3`）、P39（`0↔1`）全部状态互异（`distinct=true`）且完全可逆（`reversible=true`） |
| 历史交付与工作区隔离 | **完整保留** | 原 `3e9efe4` 初稿包、`25cb91b` 知识版包、`478b3d6` 文字专项图册、`5906540` G1 验收图册、T01–T05 预定批次安排及本地 6 个环境/部署文件与 `.mineru-service.lock` 均未受影响 |

---

## 五、阶段进度与后续批次衔接

**评审更新**：7be1edd 的 G1-R01–R06 通过复核并关闭，G2 四页通过阶段评审。[G2 绘图评审与 G3 实施方案](../沙龙第四阶段4.7G2绘图评审与G3实施方案.md)明确 G2-R01–R04 及下一批 P14–P18/T01/T02，以下制作端描述保留为历史记录。

- **当前技术绘图进度**：已完成 G1（P39、P24，含 G1-R01–R06 局部修订）与 G2（P04、P06、P08、P10），累计完成重点图形 **6 / 23 页（约 26.1%）**。
- **下一批次**：待 G2 审阅确认后，按[技术绘图总方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md)进入 **G3（P14–P18，连续 RAG 原理图组，同步落实 T01/T02）**，随后推进 G4（P19–P21、P38）、G5（P27–P34，落实 T04/T05）与 G6（17 页常规核查，落实 T03）。
- **未验项边界声明**：本轮本机双分辨率、几何检测与 CDP 键盘验证不替代第五阶段的实际教室后排投影可读性、目标电脑离线播放、真人讲授与实操耗时及普通成员权限验收。
