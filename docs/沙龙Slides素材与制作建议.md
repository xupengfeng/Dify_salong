# Dify 技术沙龙素材与教学设计

本课面向第一次使用 Dify 的学员。先介绍工作流如何按需组织模型、知识库与工具，再演示工作区与操作入口。第 12 页进入“图书馆借阅问答”实验，最后迁移到会议室预约。课件源码、离线播放包和逐页大纲位于 [materials](../materials/)。

## 用于课程的证据与示例

| 来源 | 如何使用 |
| --- | --- |
| [Dify 官方仓库](https://github.com/langgenius/dify)、[Workflow Studio](https://www.dify.ai/workflows)、[知识库管线](https://dify.ai/zh/rag) | 据此绘制平台全景与 RAG 示意图。双向箭头表示工作流可以发起调用并接收结果，各能力按任务取用。 |
| [Dify 官方文档固定修订](https://github.com/langgenius/dify-docs/tree/532186032399293af8fb7b9e103f21e2c685f7f0) | 本地保存官方截图，在整图标注控件所在位置，使用同编号的局部放大。末页可按页码回查原图。 |
| [社区 Document_chat_template.yml](https://github.com/svcvit/Awesome-Dify-Workflow/blob/e730ed3627e5fa56fc1668d995b83178b6b1181c/DSL/Document_chat_template.yml) | 课后静态阅读：找到 Question Classifier、Knowledge Retrieval 与 LLM 节点，比较它的工作流分支与课堂 Chatflow。文件标注 DSL 版本 0.1.0；本课尚未在 1.18.0 导入运行该文件。 |
| [Git for Scientists 的手绘教学图](https://gitforsci.github.io/website/ch-live-drawings.html) | 参考“本地与远端”一图中箭头的方向与动作标签，用于解释工作流调用与能力返回。 |
| [slides-slidev 演讲示例](https://speakerdeck.com/kkoisland/slides-slidev)、[LittleSound 的 Slidev 演讲模板](https://github.com/LittleSound/talks-template) | 参考把草图嵌入开发者演讲的做法，讲解、演示、讲者备注共用 Markdown。 |
| [Anthony Fu 中文技术演讲](https://talks.antfu.me/2025/vueconf-china/)、[Slidev 导出指南](https://sli.dev/guide/exporting) | 供讲者参考投影节奏与分发格式。此版交付为能本地播放的 Slidev 与编辑源稿。 |

## 准备课堂素材

1. 使用[借阅教学文件](../materials/slidev/public/library/)中的三份 Markdown。普通图书、预约与逾期条件均为虚构；前两份内容同源，第三份仅含已逾期规则，做单独的缺项实验。
2. 用“普通图书没到期、没人预约，在哪续借”检查单条款。将申请方法与申请后如何核对到期日合并成一句，检查能否找到表一与第二节两处依据。
3. 保存两库同题的召回片段、排名、真实节点路径及发布端引用，再替换标记“待补实测”的位置。图中的预期回答和课堂规则不能代替这些运行记录。
4. 操作页保留真实界面；流程与设计示意采用 Dify 蓝手绘线框，封面使用 Dify 官方双色标识。投影正文展示知识点、操作和验收依据，课堂提问与讨论提示写入讲者备注。
