# Dify 技术沙龙 Slidev 讲稿

## 本地播放

Windows 双击 `播放.cmd`。播放器只监听本机，自动打开投影页，命令行会列出投影与讲者两个地址。保持该窗口开启，结束时按 Ctrl+C。播放器需要 Node.js；已构建的 `dist` 可直接播放，无需安装 npm 依赖、访问互联网或启动 Dify。若默认端口 4173 已被占用，使用本次窗口显示的地址。

投影页用左右方向键翻页，浏览器按 F11 全屏。打开同一服务的 `/presenter/1` 查看当页备注、建议时间和取材说明。双屏时将普通页面移到投影屏，讲者视图留在笔记本上。讲稿主体和备注均在本机，末页资源清单中的官方文档链接需要联网打开。

## 编辑与补图

通用操作页与入口页使用随播放包保存的 Dify 官方界面图，点图可离线放大；第 32 页集中列出官方文档、原图与修订信息。官方图来源清单在 `official/figures.json`（文档未注明截图对应的软件版本，课堂目标为 Dify 1.18.0）。投影页仅保留教学知识、关键操作、测试输入与中性图位，所有具体补图文件名、拍摄要点、待记录数据与课堂提问均写在对应页的 Slidev 讲者备注中；向 `captures/` 放入本机实测截图后，对应图位会自动优先展示本机素材。

1. 在本目录打开终端，使用 Node.js 22.12 或兼容的新版本，首次运行 `npm ci`。
2. 编辑 `slides.md` 并运行 `npm run dev` 实时预览。每页尾部 HTML 注释是该页的 Slidev 讲者备注。
3. 实测补图按 `captures/README.md` 及各页讲者备注命名（单图位用两位数页码如 `12.png`，独立双图位用 `17-a.png`/`17-b.png`、`24-answer.png`/`24-log.png`、`25-reply.png`/`25-log.png`、`27-app.png`/`27-log.png`）。
4. 运行 `npm run build` 更新本地播放版。复制 `dist` 文件夹、`play.mjs` 和 `播放.cmd` 到装有 Node.js 的电脑即可播放。直接双击 `dist/index.html` 会受到浏览器对本地模块的限制。

## 课程与参考

31 页教学共 100 分钟，第 3 页为平台能力全景图，第 32 页为课后资源索引。

| 页码 | 现场安排 |
| --- | --- |
| 01–11 | 认识 Dify，以会议待办等日常任务解释应用类型、模型、知识库、工具和发布，讲解 34 分钟 |
| 12–13 | 引入图书馆借阅案例，明确验收问题、资料范围和流程草图，讲解 6 分钟 |
| 14–27 | 建库、配置 Chatflow、正反例测试、发布与交换验收，实操 40 分钟 |
| 28–31 | 故障诊断、场景迁移和课后设计任务，小组讨论 20 分钟 |

讲稿以 Dify 1.18.0 为课堂目标环境。案例从第 12 页开始。实操中结合片段预览、同题比较、变量选择与展开引用解释使用原理。第 14 页可下载三份课堂虚构的借阅指南，原文、清洗稿、缺项稿也在 public/library 目录。A/B 对照使用同源完整资料；缺项稿独立建库。项目计划使用的 Rerank 模型已列入配置页，其调用、A/B 排名、共享环境地址和 Chatflow 输出等待本机或课堂环境实测。实验完成后，按每页的取材说明替换素材，并在讲者备注中记录对应的运行或语料版本。

官方课程素材已整理成中文讲解和示意图。原文、手绘演讲参考与社区 DSL 链接集中在末页。

- Dify 入门和应用类型。[Get Started with Dify](https://www.dify.ai/blog/get-started-with-dify)
- 从原始文件、分段和索引到检索测试。[Dify 中文知识库管线](https://dify.ai/zh/rag)
- 画布、分支、变量和工作流编排。[Dify Workflow Studio](https://www.dify.ai/workflows)
- 查询输入、片段输出与 LLM 上下文。[知识检索节点](https://docs.dify.ai/en/cloud/use-dify/nodes/knowledge-retrieval) · [LLM 节点](https://docs.dify.ai/en/cloud/use-dify/nodes/llm)
- 应用发布、追踪原始会话和移交应用配置。[应用发布](https://docs.dify.ai/en/cloud/use-dify/publish/README) · [日志](https://docs.dify.ai/en/cloud/use-dify/monitor/logs) · [DSL 导入导出](https://docs.dify.ai/en/cloud/use-dify/workspace/export-import-apps)
