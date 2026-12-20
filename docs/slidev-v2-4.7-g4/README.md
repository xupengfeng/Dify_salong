# Dify 沙龙 4.7 · G3 局部修正与技术绘图 G4（P19–P21、P38 时序、决策、追踪与状态演进）实施与验收记录

**前序源码基线**：[6942622](https://github.com/xupengfeng/Dify_salong/commit/6942622a8e256be93c6e9fbed79d54d47e9a7d42) · **方案与复核基线**：[64faf45](https://github.com/xupengfeng/Dify_salong/commit/64faf45c34c7e97d1f581f5049c48a4a85744254)（[d24e81c](https://github.com/xupengfeng/Dify_salong/commit/d24e81c5fb4f3da42d80ae0f1b8a6a84bbf6e577)） · **文字与知识冻结基线**：[478b3d6](https://github.com/xupengfeng/Dify_salong/commit/478b3d69ec619a08e9ead5cd85ec90b748a07d0f)  
**执行依据**：[4.7 G3 绘图评审与 G4 实施方案](../沙龙第四阶段4.7G3绘图评审与G4实施方案.md) · [4.7 文字专项评审与技术绘图实施方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md) · [4.2 整体视觉规范 V1.0](../沙龙第四阶段4.2整体视觉规范V1.0.md#vs)

本批次以远端 `main` 最新基线 `64faf45` 为起点，按既定顺序依次完成 **步骤 0（P14、P15、P17、P18 落实 G3-R01–R04 局部修正，共 14 态）** 与 **步骤 1–4（G4 四页技术原理图 P19 → P20 → P21 → P38 重绘精修，共 17 态）**，变更页基准合计 **31 个投影状态**。全稿继续保持 **40 页、84 次页内揭示、124 个投影状态** 及知识与文字冻结主干；沿用统一 AI 协同绘图规范（本轮零新增 AI 图片，仅在 P19 与 P38 授权门控克制复用既有 G1 透明资产，核心时序、决策、追踪与状态分支全部采用精确可编辑 SVG/Vue），并完成 **13/13 项** 参考原件的本机下载、SHA-256 核验与目视/结构查证（有索引哈希项 100% 吻合）。

---

## 一、步骤 0：G3 遗留局部修正落实（G3-R01–R04）

保留 G3 五页已通过阶段评审的总体构图、共享 L1 案例与原揭示次数，仅对 P14、P15、P17、P18 落实四项最小必要修正并同步讲者备注（P16 作为相邻页保持不变并完成无回归抽验）。

| 编号 | 页面 | 修订落实详情 | 对应源码 |
| --- | --- | --- | --- |
| G3-R01 | P14 `step 1–2` | 彻底消除跨阶段竖线穿越“每次提问只查询已有索引，不重建知识库”的穿字缺陷：将跨边界连线重构为右廊独立双向正交通道——实线向上（`↑ 查询已有索引`：知识检索 → 外部索引库）与虚线向下（`↓ 返回候选`：外部索引库 → 知识检索），与文字区零交叉且请求/返回方向语义统一；将右侧回答消息框标题改为“回答模型（教学消息布局示意）”，在 `step 1` 的 `user` 槽与底部注脚明确分步揭示不等于先发送缺原问消息；同步修订 P14 讲者备注。 | [RagStages.vue](../../materials/slidev-v2/components/RagStages.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G3-R02 | P15 `step 0–2` | 保留 L1 原表与既有重叠窗口构图，在 `step 0` 检验栏、`step 1` 左侧括号/状态标签/窗口标题及 `step 0–2` 底栏显式补充短标识“按行示意（非参数值）”，明确“+1 行”是演示跨行指代范围的教学类比而非 Dify 实际重叠配置单位，实际块长、重叠单位及分段规则须按所用配置/版本核验；同步修订 P15 讲者备注。 | [ChunkBoundaries.vue](../../materials/slidev-v2/components/ChunkBoundaries.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G3-R03 | P17 `step 0` | 严格落实 VS01“先判断后揭示”：移除首态右栏提示与底栏中提前泄露的“3 个不同片段”结论，首态仅中性陈述“两路合计返回 4 项候选（未排序、无分值）；请先判断其中实际对应几段独立原文”，将去重合并为 3 段的结论延后至 `step 1` / `step 2` 随交集归并与并集同步揭示；全程保留 T02 集合教学示例常驻标识；同步 P17 备注。 | [HybridSets.vue](../../materials/slidev-v2/components/HybridSets.vue) · [slides.md](../../materials/slidev-v2/slides.md) |
| G3-R04 | P18 `step 1–3` | 修正 `step 1` K04 排查框中将节点输出等同于模型实际消息的表述，改为显式核验链“节点输出 → 变量绑定 → 模板引用 → 模型实际输入（以节点输出核查候选，须继续核对绑定、引用与实际消息）”，与 P10/P14 及 P21 形成一致检查链；将 `step 3` 节点输出汇总与备注限定为“节点仅输出甲；如按配置传入回答模型，候选依据只剩甲”。同步落实非阻塞排版微调：将右侧柱图三行抬升至独立行距，使最下方丙（0.31）条形与 0.0–1.0 横轴保持 23 px 清晰间距并微调刻度字号。 | [CandidateRanking.vue](../../materials/slidev-v2/components/CandidateRanking.vue) · [slides.md](../../materials/slidev-v2/slides.md) |

### G3 局部修正前后对照（P14、P15、P17、P18，共 14 态）

| 页面与状态 | 修正前（G3 · `6942622`） | 修正后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| P14 `step 0`–`step 2` | [g3/p14-1.jpg](../slidev-v2-4.7-g3/renders/p14-1.jpg) · [g3/p14-2.jpg](../slidev-v2-4.7-g3/renders/p14-2.jpg) | [p14-0](renders/p14-0.jpg) · [p14-1](renders/p14-1.jpg) · [p14-2](renders/p14-2.jpg) | [960/p14-1.jpg](renders/960x540/p14-1.jpg) · [960/p14-2.jpg](renders/960x540/p14-2.jpg) |
| P15 `step 0`–`step 3` | [g3/p15-0.jpg](../slidev-v2-4.7-g3/renders/p15-0.jpg) · [g3/p15-1.jpg](../slidev-v2-4.7-g3/renders/p15-1.jpg) | [p15-0](renders/p15-0.jpg) · [p15-1](renders/p15-1.jpg) · [p15-2](renders/p15-2.jpg) · [p15-3](renders/p15-3.jpg) | [960/p15-0.jpg](renders/960x540/p15-0.jpg) · [960/p15-1.jpg](renders/960x540/p15-1.jpg) · [960/p15-2.jpg](renders/960x540/p15-2.jpg) · [960/p15-3.jpg](renders/960x540/p15-3.jpg) |
| P17 `step 0`–`step 2` | [g3/p17-0.jpg](../slidev-v2-4.7-g3/renders/p17-0.jpg) · [g3/p17-2.jpg](../slidev-v2-4.7-g3/renders/p17-2.jpg) | [p17-0](renders/p17-0.jpg) · [p17-1](renders/p17-1.jpg) · [p17-2](renders/p17-2.jpg) | [960/p17-0.jpg](renders/960x540/p17-0.jpg) · [960/p17-1.jpg](renders/960x540/p17-1.jpg) · [960/p17-2.jpg](renders/960x540/p17-2.jpg) |
| P18 `step 0`–`step 3` | [g3/p18-1.jpg](../slidev-v2-4.7-g3/renders/p18-1.jpg) · [g3/p18-3.jpg](../slidev-v2-4.7-g3/renders/p18-3.jpg) | [p18-0](renders/p18-0.jpg) · [p18-1](renders/p18-1.jpg) · [p18-2](renders/p18-2.jpg) · [p18-3](renders/p18-3.jpg) | [960/p18-1.jpg](renders/960x540/p18-1.jpg) · [960/p18-2.jpg](renders/960x540/p18-2.jpg) · [960/p18-3.jpg](renders/960x540/p18-3.jpg) |

---

## 二、G4 原图查证与共享资产复用清单

### 2.1 本轮参考原件实测查证表（13/13 项全部本机核验通过）

所有第三方原件均仅在会话临时工作区下载、计算 SHA-256 并渲染目标物理页/读取图元结构目视核验，未上传或打包至公开仓库；原创绘图严格遵守第三方许可边界。

| 编号 | 对应页码 | 原版定位与核验物理页 | 本机实测 SHA-256（前 12 位） | 与索引一致性 | 实际查证状态与借鉴方法 |
| --- | --- | --- | --- | --- | --- |
| D08 | P19、P20 | [USENIX SREcon25 EMEA](https://www.usenix.org/system/files/srecon25emea_slides-jausovec.pdf) 第 8、11 页 | `5f891610002f` | 一致 | **已本机渲染目视核验**：第 8 页纵向时序区分发送问题+工具描述、返回工具名与参数、调用外部与回传结果用于 P19；第 11 页区分调用方与外部服务边界用于 P20。不移植厂商徽标与真实 `tool_call_id`。 |
| D04 | P19 | [台大机器学习 2025 introduction.pdf](https://speech.ee.ntu.edu.tw/~hylee/ml/ml2025-course-data/introduction.pdf) 第 22 页 | `ed28de620b0a` | 一致 | **已本机渲染目视核验**：借鉴同一订餐场景按参与方往返展示“提议—查外部—观察反馈”的阅读节奏，去掉卡通角色与外部品牌，改用会议室只读设计示例。 |
| R11 | P19、P38 | [OpenAI Tool Calling Flow](https://cdn.openai.com/API/docs/images/function-calling-diagram-steps.png) | `2be4f36462d1` | 本机核验留档 | **已本机目视核验**：借鉴编号步骤与将“模型提出工具调用”同“应用执行函数代码并回传结果”明确分离的时序读法，P19 扩展为三参与方并增加服务端鉴权边界，P38 进一步与业务写入提交分离。 |
| D10 | P20、P38 | [OpenIntro os3_slides_05.pdf](https://openintro.org/go/?id=os3_slides_05) 第 54、55 页 | `842c269af9d8` | 一致 | **已本机渲染目视核验**：借鉴固定上方题干与条件位置不动、仅逐步揭示判别分支的互动读法，用于 P20 共同目标与 P38 独立预约场景在三态间保持零跳动。 |
| R04 | P20 | [Anthropic Routing](https://assets.claude.com/65050af354d6cb7a930735dc3c6f6e693b9385a4.png) | `9405b5b96ec8` | 本机核验留档 | **已本机目视核验**：借鉴分类路由指向预先定义出口的拓扑，用于 P20 左侧明确“模型分类路由仍属预设路径”。 |
| R12 | P20 | [Anthropic Agents](https://assets.claude.com/ecba32d35b19d94e892c3c89c3bf59b130e25eb0.png) | `559ecede6ed8` | 本机核验留档 | **已本机目视核验**：借鉴 `Human ↔ LLM Call`（等待用户输入）与 `LLM Call ⇄ Environment`（行动与反馈循环）及 `Stop` 出口的三向分离，在 P20 右侧严格区分用户补问与授权工具执行。 |
| R19（顺序） | P20、P38 | [Azure Sequential Pattern](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/_images/sequential-pattern.svg) | `34d6ee351213` | 一致 | **已本机结构核验**：借鉴沿单向主干显式传递前置状态与步骤依赖的表达，用于 P38 四检查点顺序推进；明确区分单链顺序与动态循环。 |
| R19（并行） | P20、P38 | [Azure Concurrent Pattern](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/_images/concurrent-pattern.svg) | `4eda015e2785` | 一致 | **已本机结构核验**：对照多路分发与单选互斥出口的区别，确保 P20 预设分支与 P38 三类提交结果不误画为并行执行。 |
| D07 | P21、P38 | [USENIX SREcon25 Americas](https://www.usenix.org/system/files/sre25amer_slides-flemming.pdf) 第 7、23 页 | `b42bb058764d` | 一致 | **已本机渲染目视核验**：第 7 页原句与变更字段的上下/并置反差用于 P21 原文与错答矛盾配对及 P38 竞态前后的状态反转；第 23 页按时序逐条定位故障事实用于 P21 排查链（但不虚构时间戳）。 |
| D06 | P21 | [Stanford CS231n L2](https://cs231n.stanford.edu/slides/2025/lecture_2.pdf) 第 26 页 | `191488d0a96f` | 一致 | **已本机渲染目视核验**：借鉴“固定左侧结构底图＋移动高亮焦点＋右侧同高对应解释”的布局，用于 P21 左侧固定五项检查链与右侧逐层证据面板。 |
| R07 | P21 | [Langfuse Overview PDF](https://static.langfuse.com/langfuse_overview_oct_25_24.pdf) 第 5、12 页 | `d8f2e148134a` | 本机核验留档 | **已本机渲染目视核验**：第 5 页单次 Trace 详情（输入、输出、分层 Span）与第 12 页 Datasets 成组评测表的职责分工，直接映射至 P21 末态“单次运行追踪 vs 成组测试评价”；不仿制深色商用界面或宣称接入 Langfuse。 |
| R20（瀑布） | P21 | [OpenTelemetry Waterfall SVG](https://opentelemetry.io/img/waterfall-trace.svg) | `ac894fcf4cd1` | 一致 | **已本机结构核验**：借鉴层级包含与主干缩进关系构建 P21 左侧五项检查链，不引入任何虚构延迟条或毫秒值。 |
| R20（Jaeger） | P21 | [Jaeger Trace View PNG](https://opentelemetry.io/docs/demo/screenshots/jaeger-trace-view.png) | `99ab648cffc8` | 一致 | **已本机目视核验**：借鉴顶部请求汇总条配左侧操作层次树的信息架构，同时明确 P21 为浅色教学分析示例而非实机日志截图。 |

### 2.2 G1 共享 AI 视觉资产复用台账（零新增 AI 图片）

严格遵守“不让概念插图承担精确技术语义、不为统一风格强制贴图”原则：仅在 P19 参与方/契约锚点与 P38 确认加写授权门控处克制复用既有 4 枚 G1 透明资产；P20 与 P21 全部采用纯精确可编辑 SVG。

| 共享资产文件 | 概念锚点 | 本轮复用位置与尺寸 |
| --- | --- | --- |
| `p39-tools.png` | 工具契约与外部接口 | P19 `step 0`（`46×42`，工具契约锚点）、`step 1–4`（`38×36`，日历服务参与方徽标） |
| `p39-llm.png` | 序列与模型 | P19 `step 1–4`（`38×36`，模型参与方徽标） |
| `p39-orchestrate.png` | 编排与运行环境 | P19 `step 1–4`（`38×36`，应用运行环境参与方徽标） |
| `p39-scope.png` | 边界与授权门控 | P38 全三态（`32×34`，仅置于检查点 ③“本人确认＋写授权”上轨门控，不暗示写入预先成功） |

---

## 三、G4 四页技术原理图逐页精修记录（P19 → P21、P38）

四页紧扣“执行主体、决策机制、运行证据及业务状态变化”主线，分别采用 **三方时序图**、**预设决策树 vs 受控反馈闭环并列图**、**同案分层追踪证据链** 与 **双轨时间轴＋三路提交分支图** 四种差异化构图，全态保留设计/分析示例及未接真实日历标识，零虚构真实 `tool_call_id`、时刻、延迟、trace ID、返回码或预订编号。

### 3.1 P19 · 外部能力接入与 Tool Calling 机制（5 态）

- **构图策略**：工具契约示例（`step 0`）＋ 模型 / 应用运行环境 / 日历服务三参与方精确时序图（`step 1–4`），延续 [P06 接口授权域](../slidev-v2-4.7-g3/renders/p06-2.jpg) 边界而不重复平台架构图。
- **核心落实**：
  - `step 0` 左侧展示工具能力名称、示意输入参数 Schema（房间编号、按时区解析的具体日期、起止时段）与返回结果，底部以蓝框明确固定工具节点可直接按变量调用；右侧以四块独立职责区区分 API、Plugin、MCP、Tool Calling，显式标明“按需组合 · 非四级必经链（K05）”。
  - `step 1–4` 固定三条生命线、左侧纵向 `时间 ↓` 轴与顶部线型图例（实线请求/传递、虚线返回意图或结果），按 `①–⑥` 编号逐步揭示：`step 1` 明确模型返回工具请求仅是执行意图，右侧日历服务生命线标明“此时尚未调用日历服务”；`step 2` 体现运行环境按实际时区解析“明天”、校验参数与读权限，服务端鉴权返回“已占用”，并注明“若报错或无有效返回 → 状态未知（不推断空闲）”；`step 3` 回传结构化结果并由模型答复；`step 4` 底部紧凑分界条区分“① 工具返回 ≠ ② 模型答复 ≠ ③ 业务写入（另须确认、写授权与可信回执）”。
  - **二轮目视精修**：修正左侧时间轴 `<marker>` 因 `orient="auto"` 导致的箭头朝向偏转，使其垂直向下；微调 `step 0` 右下 `Tool Calling` 说明长度扩大右内距；微调 `step 4` 三分界条纵距令结论行留白更均衡。
- **源码与许可**：[ToolSequence.vue](../../materials/slidev-v2/components/ToolSequence.vue)（原创可编辑 SVG，克制复用 3 枚 G1 原创共享资产）。

| 状态 | 基线图 | G4 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（工具契约与 K05 分工） | [text-polish/p19-0.jpg](../slidev-v2-4.7-text-polish/renders/p19-0.jpg) | [renders/p19-0.jpg](renders/p19-0.jpg) | [960/p19-0.jpg](renders/960x540/p19-0.jpg) |
| `step 1`（①② 提出调用意图·未查日历） | [kr/p19-1.jpg](../slidev-v2-4.7-knowledge-review/p19-1.jpg) | [renders/p19-1.jpg](renders/p19-1.jpg) | [960/p19-1.jpg](renders/960x540/p19-1.jpg) |
| `step 2`（③④ 解析校验·只读查询返回） | [kr/p19-2.jpg](../slidev-v2-4.7-knowledge-review/p19-2.jpg) | [renders/p19-2.jpg](renders/p19-2.jpg) | [960/p19-2.jpg](renders/960x540/p19-2.jpg) |
| `step 3`（⑤⑥ 回传结果·生成答复） | [kr/p19-3.jpg](../slidev-v2-4.7-knowledge-review/p19-3.jpg) | [renders/p19-3.jpg](renders/p19-3.jpg) | [960/p19-3.jpg](renders/960x540/p19-3.jpg) |
| `step 4`（全闭环·三类边界分界） | [text-polish/p19-4.jpg](../slidev-v2-4.7-text-polish/renders/p19-4.jpg) | [renders/p19-4.jpg](renders/p19-4.jpg) | [960/p19-4.jpg](renders/960x540/p19-4.jpg) |

---

### 3.2 P20 · 预设编排与 Agent 动态决策机制（4 态）

- **构图策略**：顶部固定共同目标＋左右等权分栏（左：固定预设决策树；右：受控反馈闭环）＋底部选型边界 / 四类停止护栏条。
- **核心落实**：
  - `step 0` 保持共同目标“A301 已占用，在同一时段另找一间 6 人会议室”，左右卡片完全对称同等视觉权重（VS01）；左栏顶部明示 Workflow“可调用模型、工具与预设循环；关键在下一步出口与动作预先定义”，右栏顶部明示“限定目标 · 授权只读工具集 · 权限边界 · 步数/预算（不自动扩权）”。
  - `step 1` 展开左侧预设决策树：确定性规则（IF/ELSE）或模型分类路由至既定出口，固定查 B302 并分出“条件：空闲 → 推荐 B302”与“条件：已占用 → 告知备选已占用”两条互斥出口。
  - `step 2` 撤去左侧蓝框（落实 VS04），展开右侧受控闭环（借鉴 R12 拓扑）：右侧主环展示 `决策（LLM）` ──(实线 调工具)──▶ `授权工具（仅限只读）` ──(虚线 观察反馈)──▶ `决策（LLM）`；左侧独立虚线双向通道呈现 `用户补问（等待用户输入，非工具调用）`，严防将补问混同为工具执行；下方留出受控停止/移交出口。
  - `step 3` 底部亮起四类停止与移交护栏（① 达成目标、② 预算/候选耗尽、③ 缺少权限、④ 持续失败），强调按任务选最小必要方案（同 P37），底栏全程保留“未接真实日历或实测自主 Agent；蓝色仅指当前讲解环节，不表示 Agent 更优”。
  - **二轮目视精修**：加高 `step 2–3` 右侧 `用户补问` 与 `授权工具` 卡片高度至 `84 px` 及末态四护栏卡片至 `44 px`，令上下内边距均衡舒展。
- **源码与许可**：[DecisionPaths.vue](../../materials/slidev-v2/components/DecisionPaths.vue)（纯原创可编辑 SVG）。

| 状态 | 基线图 | G4 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（共同目标与左右等权总览） | [kr/p20-0.jpg](../slidev-v2-4.7-knowledge-review/p20-0.jpg) | [renders/p20-0.jpg](renders/p20-0.jpg) | [960/p20-0.jpg](renders/960x540/p20-0.jpg) |
| `step 1`（Workflow 预设决策树） | [kr/p20-1.jpg](../slidev-v2-4.7-knowledge-review/p20-1.jpg) | [renders/p20-1.jpg](renders/p20-1.jpg) | [960/p20-1.jpg](renders/960x540/p20-1.jpg) |
| `step 2`（Agent 受控闭环与独立补问） | [kr/p20-2.jpg](../slidev-v2-4.7-knowledge-review/p20-2.jpg) | [renders/p20-2.jpg](renders/p20-2.jpg) | [960/p20-2.jpg](renders/960x540/p20-2.jpg) |
| `step 3`（四类停止护栏与最小必要选型） | [text-polish/p20-3.jpg](../slidev-v2-4.7-text-polish/renders/p20-3.jpg) | [renders/p20-3.jpg](renders/p20-3.jpg) | [960/p20-3.jpg](renders/960x540/p20-3.jpg) |

---

### 3.3 P21 · 运行追踪与回答可靠性评价（5 态）

- **构图策略**：顶部固定同案错答案卷横条＋左侧五项垂直分层检查链＋右侧同高证据与矛盾配对检查板，与 P24 拓扑及 P34 五类故障矩阵明确分工。
- **核心落实**：
  - 顶部常驻同一原问、错误答复“可以申请续借。”、表一第 3 行引用、“运行成功（示例 · 节点无报错）”与隔离标记（独立于 V05–V16、P28 实测及历史 401，非实机日志截图）。
  - 左侧固定 `01 执行路径` → `02 实际检索句` → `03 检索节点输出` → `04 模型实际输入` → `05 引用原文 / 答复` 五项检查链，逐态标明核验状态；`step 2`（检索输出甲/乙）与 `step 3`（`知识检索.result → 变量绑定＋模板引用 → 模型实际输入消息`，沿用 P10/P14 `system` + `Context` 槽语法）与 **P18 G3-R04** 形成实质衔接。
  - `step 4` 右侧上半部并置 `引用原文（乙 · 表一第 3 行：无法续借）` 与 `示例输出答复（可以申请续借）` 并以 `#B42318` 红标配对“≠ 矛盾”文字，将最早可观察矛盾定位到回答/输出阶段并声明单案不作唯一根因定论；下半部清晰区分单次运行追踪与成组测试三维度评价（检索覆盖 · 条件适用性 · 引用忠实性），明确保留 A03（人工核对、未跑自动评测器、不虚构整体可靠率）。
  - **二轮目视精修**：收紧 `step 2` 条款乙行内说明文字消除与“本题适用 · 已召回”徽标碰撞；加大 `step 3` `system` 内嵌虚线框高度至 `86 px` 避开底线贴边；精简 `step 4` 红色诊断行并收紧三维度胶囊宽度，为右侧 A03 说明留出充足白边。
- **源码与许可**：[AnswerTrace.vue](../../materials/slidev-v2/components/AnswerTrace.vue)（纯原创可编辑 SVG）。

| 状态 | 基线图 | G4 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（01 执行路径·节点完成） | [kr/p21-0.jpg](../slidev-v2-4.7-knowledge-review/p21-0.jpg) | [renders/p21-0.jpg](renders/p21-0.jpg) | [960/p21-0.jpg](renders/960x540/p21-0.jpg) |
| `step 1`（02 实际检索句·条件配对） | [kr/p21-1.jpg](../slidev-v2-4.7-knowledge-review/p21-1.jpg) | [renders/p21-1.jpg](renders/p21-1.jpg) | [960/p21-1.jpg](renders/960x540/p21-1.jpg) |
| `step 2`（03 检索节点输出·甲乙召回） | [kr/p21-2.jpg](../slidev-v2-4.7-knowledge-review/p21-2.jpg) | [renders/p21-2.jpg](renders/p21-2.jpg) | [960/p21-2.jpg](renders/960x540/p21-2.jpg) |
| `step 3`（04 模型实际输入·衔接 P18） | [kr/p21-3.jpg](../slidev-v2-4.7-knowledge-review/p21-3.jpg) | [renders/p21-3.jpg](renders/p21-3.jpg) | [960/p21-3.jpg](renders/960x540/p21-3.jpg) |
| `step 4`（05 矛盾定位与评价分工） | [text-polish/p21-4.jpg](../slidev-v2-4.7-text-polish/renders/p21-4.jpg) | [renders/p21-4.jpg](renders/p21-4.jpg) | [960/p21-4.jpg](renders/960x540/p21-4.jpg) |

---

### 3.4 P38 · 会议室预约的状态演进与权限控制（3 态）

- **构图策略**：上部双轨时间轴（上轨：授权与条件；下轨：业务动作与状态，中置 `读 → 写权限边界` 与并发竞态窗口括号）＋下部服务端提交判定三路正交结果分支图。
- **核心落实**：
  - 全三态明确为“独立迁移设计 · 未接真实日历（独立于 P19/P20 已占用场景，非连续日历日志）”，顶部交代须按实际时区解析“明天”；四个连续检查点 `① 核对规则 → ② 查询空闲 → ③ 用户确认 → ④ 提交请求` 清晰展现从无写权、只读（Read）跨过 `读 → 写权限边界` 到本人确认加写授权（克制复用盾牌锚点 `p39-scope.png`，不把写入绘成预先成功）再到服务端落库校验的演进。
  - `step 0` 展示四检查点、权限跃迁与第一路分支 `已确认成功`（区分请求提交 ≠ 实际落库，须核验房间、时段、预订编号与服务端可信回执后再告知成功）。
  - `step 1` 在检查点 ② 与 ④ 间高亮标示并发竞态窗口，展开第二路分支 `已确认冲突`（旧空闲结果已因并发失效，说明冲突并给备选，必须经用户重新确认、严禁自动改订）。
  - `step 2` 以虚线分支展开第三路 `超时 · 结果未知`（显式标明 `≠ 已确认失败`）：先查权威预订记录/回执核对，仍未知时不盲报成败、不盲目重发，必要时转人工；底部交代条件化幂等说明（仅当目标接口支持相应机制时讨论幂等键或请求号，不保证所有日历服务具备原子冲突或防重发能力）。
  - **二轮目视精修**：将并发竞态窗口胶囊扩宽至 `512 px` 并令左右括号精准衔接胶囊两端，彻底消除文字溢出胶囊边缘与线穿标签隐患。
- **源码与许可**：[BookingTransfer.vue](../../materials/slidev-v2/components/BookingTransfer.vue)（原创可编辑 SVG，克制复用 1 枚 G1 原创共享资产）。

| 状态 | 基线图 | G4 精修后（`1280×720`） | 缩屏核验（`960×540`） |
| --- | --- | --- | --- |
| `step 0`（双轨时间轴·权限跃迁·成功回执） | [kr/p38-0.jpg](../slidev-v2-4.7-knowledge-review/p38-0.jpg) | [renders/p38-0.jpg](renders/p38-0.jpg) | [960/p38-0.jpg](renders/960x540/p38-0.jpg) |
| `step 1`（并发竞态窗口与冲突重确认） | [kr/p38-1.jpg](../slidev-v2-4.7-knowledge-review/p38-1.jpg) | [renders/p38-1.jpg](renders/p38-1.jpg) | [960/p38-1.jpg](renders/960x540/p38-1.jpg) |
| `step 2`（超时/结果未知分支与条件幂等） | [text-polish/p38-2.jpg](../slidev-v2-4.7-text-polish/renders/p38-2.jpg) | [renders/p38-2.jpg](renders/p38-2.jpg) | [960/p38-2.jpg](renders/960x540/p38-2.jpg) |

---

## 四、集中工程构建、双分辨率、穿字检测与交互验收结果

| 核验项 | 验收结果 | 实测详情 |
| --- | --- | --- |
| 生产构建与静态资源 | **通过** | 二轮精修后 `npm run build` 退出码 `0`（Vite 9.82 s）；`0` 个 KaTeX 冗余字体；7 枚 `/art/p39-*.png` 与 `/evidence/models.jpg` 完整打入 `dist/` |
| 结构与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页 / 84 次页内揭示 / 124 态**；40 页讲者备注 `[click]` 标记与 frontmatter `clicks` 偏差 `0` 处 |
| UnoCSS 与 SVG 字号规范 | **通过（0 冲突）** | 全部 8 个修改组件（P14/P15/P17/P18/P19–P21/P38）零无单位 SVG `font-size` 属性，统一使用带 `px` 单位的 CSS 声明 |
| 1280×720 全态几何与穿字检测 | **通过（0 异常）** | 8 个变更页全部 **31 个状态**（G3 修正 14 态＋G4 新精修 17 态）经无头 Chrome 几何扫描与新增 SVG 线条穿字采样检测，实现 `0` 破图、`0` 越界、`0` 真实文本重叠、`0` 处裸线条穿越文字（仅有的 4 处几何命中均证实为遮罩在线条上方的不透明标签胶囊），并完成两轮人工逐图目视复核 |
| 960×540 缩屏验收 | **通过（0 异常）** | 覆盖 G4 四页全部 17 态及 G3 修正重点态共 **29 张** `960×540` 缩屏图，均 `0` 越界、`0` 重叠、`0` 穿字，时序编号、闭环箭头、矛盾配对与三路提交分支清晰可辨 |
| 相邻与保护页无回归核验 | **通过（0 异常）** | 实测渲染 7 个相邻/保护页（[P13](renders/adj-p13-3.jpg)、[P16](renders/adj-p16-2.jpg)、[P22](renders/adj-p22-1.jpg)、[P23](renders/adj-p23-2.jpg)、[P37](renders/adj-p37-4.jpg)、[P39](renders/adj-p39-1.jpg)、[P40](renders/adj-p40-0.jpg)），均 `0` 破图、`0` 越界、`0` 真实重叠；P16 保持未改动、P23 P0 布局修复、P40 K09 锚定及 T03/T04/T05 对应页未受影响 |
| 键盘前翻与回退验收 | **通过（8/8）** | Headless Chrome CDP 实测 `ArrowRight` / `ArrowLeft` 全程步进与回退：P14（`0↔2`）、P15（`0↔3`）、P17（`0↔2`）、P18（`0↔3`）、P19（`0↔4`）、P20（`0↔3`）、P21（`0↔4`）、P38（`0↔2`）全部状态互异（`distinct=true`）且完全可逆（`reversible=true`） |
| 历史交付与工作区隔离 | **完整保留** | 原 `3e9efe4` 初稿包、`25cb91b` 知识版包、`478b3d6` 文字专项图册、`5906540` G1、`0cc0e06` G2 与 `6942622` G3 验收图册、真实实验证据只读状态及本地 6 个环境/部署文件与 `.mineru-service.lock` 均保持隔离未混入提交 |

---

## 五、阶段进度与后续批次衔接

- **当前技术绘图进度**：已完成 G1（P39、P24，含 G1-R01–R06）、G2（P04、P06、P08、P10，含 G2-R01–R04）、G3（P14–P18，含 T01/T02 与 G3-R01–R04）及 G4（P19–P21、P38），累计完成重点图形 **15 / 23 页（65.2%）**。
- **下一批次**：待 G4 专项评审确认后，按[技术绘图总方案](../沙龙第四阶段4.7文字专项评审与技术绘图实施方案.md)进入 **G5（P27–P34，实验证据与分析图优化，落实 T04/T05）** 与 **G6（17 页常规核查，不计入 23 页重点图形分母，落实 T03）**，完成后统一开展全稿页面排版与动画播放专项。
- **未验项边界声明**：本轮本机生产构建、双分辨率几何与穿字检测及 CDP 键盘验证不替代第五阶段的实际教室后排投影可读性、目标电脑离线播放、真人讲授与实操耗时、普通成员权限及新草稿发布交接验收。

## 六、后续专项评审（制作记录保留）

G4 已通过阶段评审，G3-R01–R04 复核关闭；保留 G4-R01–R04 四项局部修正，随 G5 实施。详见[4.7 G4 绘图评审与 G5 实施方案](../沙龙第四阶段4.7G4绘图评审与G5实施方案.md)。本次评审仅归档，不代表 G4 局部修正或 G5 已实际实施。
