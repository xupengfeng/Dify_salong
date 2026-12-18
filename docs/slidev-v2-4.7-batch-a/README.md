# Dify 沙龙 4.7 · A 批 16 页知识内容深化与渲染验收记录

**实施依据**：[4.7 知识专项评审与分批修订实施方案](../沙龙第四阶段4.7知识专项评审与分批修订实施方案.md)（基线 [cbddc44](https://github.com/xupengfeng/Dify_salong/commit/cbddc44)） · [40 页知识专项台账](../沙龙第四阶段4.7知识内容专项审查与修订台账.md)  
**修订范围**：A 批重点技术页共 16 页（P03–P06、P08–P10、P12–P15、P18–P21、P24）对应 Vue 组件及 [slides.md](../../materials/slidev-v2/slides.md) 讲者备注  
**历史基线保持**：[40 页初稿图册](../slidev-v2-p01-p40/README.md)、[P23 P0 修复记录](../slidev-v2-p23-fix/README.md) 及历次阶段播放包均原样保留

---

## 一、构建、工程一致性与双分辨率验收总览

| 核验维度 | 核验结果 | 说明 |
| --- | --- | --- |
| 生产构建 | **通过** | Node.js 22.12.0 / Slidev 52.14.2，`npm run build` 0 报错；未引入冗余 KaTeX 字体资源（0 个 KaTeX 文件） |
| 页数、揭示与备注一致性 | **通过（0 偏差）** | 全稿保持 **40 页**；仅 P10 因按 §3.2 落实“先概念后案例”新增 1 步（`clicks: 2 → 3`），全稿更新为 **84 次揭示、124 个投影状态**，40 页 `[click]` 标记与 frontmatter 100% 一致 |
| UnoCSS 冲突扫描 | **通过（0 冲突）** | 延续 P23 专用类名原则，全工程 40 个组件均无 UnoCSS 同名定位/布局工具类冲突 |
| 1280×720 全状态渲染 | **通过（60/60 态）** | Chrome CDP 实测 A 批 16 页全部 60 个画面，自动化越界/溢出检测 0 项，核心态全量目视复核并完成 6 处微调精校 |
| 960×540 缩屏核验 | **通过（16/16 末态）** | 全部 16 页最密态在 960×540 下 0 裁剪、0 溢出 |
| 键盘回退核验 | **通过（16/16 页）** | 每页 `ArrowRight` 推进至末态后再经 `ArrowLeft` 逐级回退至态 0，URL 与画面状态均准确复原 |
| 相邻未改动页核验 | **通过（8/8 页）** | 抽查 P02、P07、P11、P16、P17、P22、P23、P25，渲染与页眉页码未受任何影响 |

---

## 二、技术表述修正约束（K01–K05）逐项落实核对

| 编号 | 页面 | 实施方案要求 | 本轮落实情况 |
| --- | --- | --- | --- |
| **K01** | P04 | 将知识库依赖 Embedding 限定为采用向量表示的高质量索引方案，不泛化为所有/经济/全文索引必需条件 | **已落实**：[PlatformMap.vue](../../materials/slidev-v2/components/PlatformMap.vue) 知识库下标注明“高质量向量索引按需调用向量模型”，底注写明“经济/全文索引不强依赖向量模型”；备注同步限定 |
| **K02** | P10 | 区分 Context Window、实际上下文、Dify Context 字段；`system/user/assistant/tool` 标为典型接口示例；输入输出容量取决于具体模型与接口 | **已落实**：[ContextWindow.vue](../../materials/slidev-v2/components/ContextWindow.vue) 新增首屏概念页（态 0）先立三概念再入两例验证；显性标注角色示例非所有供应商统一规范、容量依模型与接口限制，位置效应标为一般文献提醒 |
| **K03** | P13 | 严格区分历史完整应用导出快照（改写窗口 50、回答关窗口仍有记忆）与 V01–V16 实测配置（两处均有记忆、条数限制均关闭） | **已落实**：[ConversationHistory.vue](../../materials/slidev-v2/components/ConversationHistory.vue) 末步显性对照本轮输入、节点记忆与显式会话变量；`slides.md` 备注单列两批配置并明示不可互相移植 |
| **K04** | P18 | 采用两层运行时处理（库内检索、应用知识检索节点）＋ 一个独立观察入口（召回测试面板），不将召回测试画成第三串行阶段 | **已落实**：[CandidateRanking.vue](../../materials/slidev-v2/components/CandidateRanking.vue) 顶部链路为 `① 知识库内检索 → ② 应用知识检索节点 → 下游回答模型`，右侧以独立虚线框单列“独立观察入口：召回测试面板（不参与运行）”；明确单库高质量索引路径与非配额权重说明 |
| **K05** | P19 | API、Plugin、MCP、Tool Calling 为不同职责层次，非必经四级串联链；固定工具节点也可直接调用，不要求模型选工具或经 MCP | **已落实**：[ToolSequence.vue](../../materials/slidev-v2/components/ToolSequence.vue) 态 0 右侧显性标明“四类概念的职责区分（非必经串联链）”，左侧加框强调“固定工具节点也可直接按变量调用，不要求模型自主选工具，也不强制经过 MCP” |

---

## 三、A 批 16 页逐页落实清单与渲染图册

| 页码与组件 | 揭示步数 | 本轮知识深化与必要图形调整 | 状态渲染图（1280×720 / 960×540） |
| --- | ---: | --- | --- |
| **P03** [PlatformRoles.vue](../../materials/slidev-v2/components/PlatformRoles.vue) | 1 | 将右侧拆清为终端 AI 产品、模型服务、代码框架、业务服务四项，明确可视化编排治理与细粒度代码定制的工程分工 | [p03-0](renders/p03-0.jpg) → [p03-1](renders/p03-1.jpg) · [960](renders/960x540/p03-1.jpg) |
| **P04** [PlatformMap.vue](../../materials/slidev-v2/components/PlatformMap.vue) | 2 | 补齐模型接入（LLM/向量/重排）、知识库（分段索引检索）、工具（API/插件/MCP）与管理项对应关系，严格执行 **K01** | [p04-0](renders/p04-0.jpg) → [p04-1](renders/p04-1.jpg) → [p04-2](renders/p04-2.jpg) · [960](renders/960x540/p04-2.jpg) |
| **P05** [AppChoices.vue](../../materials/slidev-v2/components/AppChoices.vue) | 2 | 升级为四列表格显性区分“交互形态 × 执行与决策方式”两维度，明确区分 Agent 应用、Agent 节点与普通工具调用 | [p05-0](renders/p05-0.jpg) → [p05-1](renders/p05-1.jpg) → [p05-2](renders/p05-2.jpg) · [960](renders/960x540/p05-2.jpg) |
| **P06** [ResourceCalls.vue](../../materials/slidev-v2/components/ResourceCalls.vue) | 2 | 补清“工作区准备 ≠ 节点绑定 ≠ 运行权限”三层核验，在三类接口方向图旁标注独立授权域（应用密钥 / 工作区模型凭据 / 外部业务授权） | [p06-0](renders/p06-0.jpg) → [p06-1](renders/p06-1.jpg) → [p06-2](renders/p06-2.jpg) · [960](renders/960x540/p06-2.jpg) |
| **P08** [TokenSequence.vue](../../materials/slidev-v2/components/TokenSequence.vue) | 4 | 按 §3.1 增加五步机制链、带正温度 τ 的 Softmax 公式与链式联合概率分解，保留公开编码对照并隔离 DeepSeek 实测概率与计费 | [p08-0](renders/p08-0.jpg) → [p08-1](renders/p08-1.jpg) → [p08-2](renders/p08-2.jpg) → [p08-3](renders/p08-3.jpg) → [p08-4](renders/p08-4.jpg) · [960](renders/960x540/p08-4.jpg) |
| **P09** [PromptEvidence.vue](../../materials/slidev-v2/components/PromptEvidence.vue) | 2 | 态 0 从实机 Prompt 提炼任务目标、判定规则、缺项处理、输出约束四类组成；末步区分文本格式约定与 JSON Schema 结构化输出 | [p09-0](renders/p09-0.jpg) → [p09-1](renders/p09-1.jpg) → [p09-2](renders/p09-2.jpg) · [960](renders/960x540/p09-2.jpg) |
| **P10** [ContextWindow.vue](../../materials/slidev-v2/components/ContextWindow.vue) | **3**（+1） | 按 §3.2 与 **K02** 新增态 0 先区分三种上下文概念，再以会议记录与借阅助手两例验证“可用≠收到、收到≠必然用好” | [p10-0](renders/p10-0.jpg) → [p10-1](renders/p10-1.jpg) → [p10-2](renders/p10-2.jpg) → [p10-3](renders/p10-3.jpg) · [960](renders/960x540/p10-3.jpg) |
| **P12** [WorkflowTrace.vue](../../materials/slidev-v2/components/WorkflowTrace.vue) | 3 | 态 0 双栏区分控制流（串行实测 vs 条件分支/并行/迭代扩展）与数据流（变量名称、String/Array 类型与上游执行作用域） | [p12-0](renders/p12-0.jpg) → [p12-1](renders/p12-1.jpg) → [p12-2](renders/p12-2.jpg) → [p12-3](renders/p12-3.jpg) · [960](renders/960x540/p12-3.jpg) |
| **P13** [ConversationHistory.vue](../../materials/slidev-v2/components/ConversationHistory.vue) | 3 | 末步三栏并列本轮输入、节点记忆（关条数限制≠关记忆）与显式会话变量（本课未定义）；备注严格落实 **K03** | [p13-0](renders/p13-0.jpg) → [p13-1](renders/p13-1.jpg) → [p13-2](renders/p13-2.jpg) → [p13-3](renders/p13-3.jpg) · [960](renders/960x540/p13-3.jpg) |
| **P14** [RagStages.vue](../../materials/slidev-v2/components/RagStages.vue) | 2 | 态 0 升级为四行对照表（直接上下文输入 / RAG / 微调 / 实时工具查询），按改变对象与适用条件明示“短文档不必一律用 RAG” | [p14-0](renders/p14-0.jpg) → [p14-1](renders/p14-1.jpg) → [p14-2](renders/p14-2.jpg) · [960](renders/960x540/p14-2.jpg) |
| **P15** [ChunkBoundaries.vue](../../materials/slidev-v2/components/ChunkBoundaries.vue) | 3 | 强化重叠与块长/语义完整性说明，态 3 以两阶段条显性分开“① 文档治理（分段前）”与“② 分段与索引（建库时）” | [p15-0](renders/p15-0.jpg) → [p15-1](renders/p15-1.jpg) → [p15-2](renders/p15-2.jpg) → [p15-3](renders/p15-3.jpg) · [960](renders/960x540/p15-3.jpg) |
| **P18** [CandidateRanking.vue](../../materials/slidev-v2/components/CandidateRanking.vue) | 3 | 按 §3.3 与 **K04** 构建顶部两层运行时＋独立观察入口架构条，明示“权重非候选条数配额”、单库高质量索引路径与四环丢证据可能 | [p18-0](renders/p18-0.jpg) → [p18-1](renders/p18-1.jpg) → [p18-2](renders/p18-2.jpg) → [p18-3](renders/p18-3.jpg) · [960](renders/960x540/p18-3.jpg) |
| **P19** [ToolSequence.vue](../../materials/slidev-v2/components/ToolSequence.vue) | 4 | 按 §3.4 与 **K05** 聚焦能力接入，态 0 区分四类职责并明示固定工具节点路径；时序细化日期/时区解析与参数校验，保持设计示例边界 | [p19-0](renders/p19-0.jpg) → [p19-1](renders/p19-1.jpg) → [p19-2](renders/p19-2.jpg) → [p19-3](renders/p19-3.jpg) → [p19-4](renders/p19-4.jpg) · [960](renders/960x540/p19-4.jpg) |
| **P20** [DecisionPaths.vue](../../materials/slidev-v2/components/DecisionPaths.vue) | 3 | 按 §3.4 聚焦执行决策，左列涵盖确定性规则分支与模型分类预设出口，右列显性标出 Agent 反馈循环与四类停止条件，保持设计示例边界 | [p20-0](renders/p20-0.jpg) → [p20-1](renders/p20-1.jpg) → [p20-2](renders/p20-2.jpg) → [p20-3](renders/p20-3.jpg) · [960](renders/960x540/p20-3.jpg) |
| **P21** [AnswerTrace.vue](../../materials/slidev-v2/components/AnswerTrace.vue) | 4 | 按 §3.4 聚焦质量评价，保留单次错答分析示例边界（不混真实 V05/V10/401），末步区分单次运行追踪与成组三维度评价（检索覆盖/条件适用性/引用忠实性） | [p21-0](renders/p21-0.jpg) → [p21-1](renders/p21-1.jpg) → [p21-2](renders/p21-2.jpg) → [p21-3](renders/p21-3.jpg) → [p21-4](renders/p21-4.jpg) · [960](renders/960x540/p21-4.jpg) |
| **P24** [AssistantPlan.vue](../../materials/slidev-v2/components/AssistantPlan.vue) | 3 | 按 §3.5 显性区分实线控制流（补全规则查询/用法/代办超范围/非空 ELSE/空数组 `[]` 全部互斥标签）与三条零交叉嵌套虚线数据流（`sys.query`、`查询改写.text`、`知识检索.result`、`LLM.text`） | [p24-0](renders/p24-0.jpg) → [p24-1](renders/p24-1.jpg) → [p24-2](renders/p24-2.jpg) → [p24-3](renders/p24-3.jpg) · [960](renders/960x540/p24-3.jpg) |

相邻页抽查图：[P02](renders/adjacent/p02-0.jpg) · [P07](renders/adjacent/p07-0.jpg) · [P11](renders/adjacent/p11-0.jpg) · [P16](renders/adjacent/p16-0.jpg) · [P17](renders/adjacent/p17-0.jpg) · [P22](renders/adjacent/p22-0.jpg) · [P23](renders/adjacent/p23-0.jpg) · [P25](renders/adjacent/p25-0.jpg)

---

## 四、后续边界与下一步

- 本轮仅完成 **A 批 16 页**知识内容修订与必要图形调整，不构成全稿最终定稿；B 批（P25–P32、P34–P35）、C 批（P36–P39）、D 批（P40）及后续文字/绘图/排版/播放专项尚未实施。
- 完整 40 页离线播放包将在 A/B/C/D 知识批次全部完成后统一重构验收；当前不覆盖既有历史初稿播放包与本地 6 个未提交环境/部署文件。
