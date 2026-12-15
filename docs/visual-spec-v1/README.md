# 4.2　四页版式测试

[视觉规范 V1.0](../沙龙第四阶段4.2整体视觉规范V1.0.md)　[P02 文本](#p02)　[P04 架构](#p04)　[P16 科学图](#p16)　[P37 矩阵](#p37)　[验收范围](#checks)

**在 GitHub 上**，下方直接看四页完整状态，点每页的对照链接看关键中间状态。**在本机**，下载 [index.html](index.html) 后用支持 CSS `:has()` 的现代浏览器打开。上方选择样张，下方切换阅读步骤，可用键盘 Tab 和方向键。每页默认给出完整状态，演示前选第一道问题对应的步骤。切换样张会保留本次所选状态，回到“完整页”即可复位。

单文件内有四幅可编辑的内联 SVG、样式与原生选择控件，不请求网络资源。GitHub 预览图是浏览器实际画布截图。它们与第三方原稿、本机 Dify 实验截图分开保存。原版页码均按 PDF 物理页计，读法见 [4.1 整页课件库](../视觉案例库/整页课件与章节节奏.md#index)和[图例索引](../视觉案例库/技术图例补充索引.md#index)。

<a id="p02"></a>

## P02　同样缺了信息，为什么小周进清单，签到没进去？

[先读原文](previews/p02-source.jpg) · [完整对照](previews/p02-full.jpg) · [教学稿](../沙龙第二阶段评审及第三阶段第一章设计稿.md)

![P02 会议记录原词与两条结构化待办](previews/p02-full.jpg)

**对照原版**　[D01 第 9 页](https://raw.githubusercontent.com/antfu/talks/master/2021-05-22/2021-05-22-vueconf-china.pdf#page=9)把公式依赖和表格中的值对到一起，[D12 第 10 页](https://devstreaming-cdn.apple.com/videos/wwdc/2018/708ax570wjtpxze/708/708_whats_new_in_core_ml_part_1.pdf#page=10)保留输入和结果，简化中间机制。本页直接沿原文和清单对齐，省去中间的模型框。

**操作与判据**　先留出三个字段的位置，再看周五前与未明确。第三句以止线结束，清单只有两行。观众能分别指出缺的是期限还是决定，才算读懂。标题下的问题保留了课堂停顿。

**事实核对**　对照[会议输入](../../materials/slidev/captures/p07-meeting-notes.jpg)和[运行结果](../../materials/slidev/captures/p07-run-result.jpg)。原文去掉开头的背景句，按事项分行。输出沿用实测的“检查投影设备”，将三项字段排成表格。签到的说明是教学注释，未添加到模型结果中。

<a id="p04"></a>

## P04　谁发起请求，谁决定查什么？

[突出检索调用](previews/p04-route.jpg) · [完整架构](previews/p04-full.jpg) · [教学稿](../沙龙第二阶段评审及第三阶段第一章设计稿.md)

![P04 逻辑平台边界、请求方向、按需调用和管理范围](previews/p04-full.jpg)

**对照原版**　[D08 第 5 页](https://www.usenix.org/system/files/srecon25emea_slides-jausovec.pdf#page=5)用外框区分整体和部件，[D02 第 13 页](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/dat/DAT319_A-practitioners-guide-to-data-for-generative-AI.pdf#page=13)围绕调用关系组织系统。[R01 原稿第 8 页](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/smb/SMB304_Generative-AI-architecture-patterns-in-production-for-SMBs.pdf#page=8)帮助区分职责层次，[R13 图 1](https://kubernetes.io/images/docs/kubernetes-cluster-architecture.svg)提示把平台内外的对象分开。舍去产品清单与部署拓扑。

**操作与判据**　沿网页用户或调用方系统往下读，定位入口和编排。切到“追踪检索”，看从编排指向知识库的线。最后看框内右列。能解释为什么管理与运行没有接在主路径末尾，且不把三个资源当作每次都要调用的三步。图中只画调用方向，省略返回关系。知识库资源位于平台边界内，外部模型服务与业务系统位于边界外。

<a id="p16"></a>

## P16　最相近的方向与适用条款相同吗？

[先比方向](previews/p16-angle.jpg) · [完整算例](previews/p16-full.jpg) · [教学稿](../沙龙第三阶段第二章教学内容设计稿.md)

![P16 甲和乙等长，甲的角度更小，乙的条件符合](previews/p16-full.jpg)

**对照原版**　[D03 第 31 页](https://introtodeeplearning.com/2025/slides/6S191_MIT_DeepLearning_L1.pdf#page=31)用稳定坐标承接数值例子，[D06 第 33 页](https://cs231n.stanford.edu/slides/2025/lecture_2.pdf#page=33)对齐两种度量。借用 [R10 图 4](https://developers.google.com/machine-learning/crash-course/embeddings/embedding-space) 的二维位置关系和 [R17 第 48 页](https://web.stanford.edu/class/cs124/lec/ir-2.pdf#page=48) 的共原点读法。保留本课原始向量长度，未套用单位圆端点或人为业务轴名。

**操作与判据**　先隐藏分值和预约条件，让听众选角度更小的方向。再核对两项余弦，最后揭示状态。甲的横向分量为 4，乙为 3，长度同为 5。甲的 0.8 更大，但只有乙对应已预约。图中坐标与检索系统实测分值分开讲。

<a id="p37"></a>

## P37　一行看组合，两列看改变

[① 横读待办](previews/p37-row.jpg) → [② 比较权限](previews/p37-permission.jpg) → [③ 核对回执](previews/p37-proof.jpg) → [④ 迁移提问](previews/p37-question.jpg)　[完整矩阵](previews/p37-full.jpg) · [教学稿](../沙龙第三阶段第五章与资源索引教学内容设计稿.md#p37)

![P37 保留六项任务和五列职责，聚焦读写权限与两种验收证据](previews/p37-full.jpg)

**对照原版**　[D11 第 41 页](https://web.mit.edu/richh/www/writings/slides/forces-wicsa-2012.pdf#page=41)与[第 47 页](https://web.mit.edu/richh/www/writings/slides/forces-wicsa-2012.pdf#page=47)用同一张矩阵定位交点。[D02 第 44 页](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/events/approved/reinvent-2025/reinvent/2024/slides/dat/DAT319_A-practitioners-guide-to-data-for-generative-AI.pdf#page=44)把使用条件放在方案旁，[D13 第 87 页](https://rstudio-conf-2022.github.io/ggplot2-graphic-design/materials/04_data_communication.pdf#page=87)在原位置突出关注项。这里保留全部行列，只移动强调范围，不给技术能力评分。

**操作与判据**　前两分钟先指第一行，再对齐最后两行的权限和证据。第三分钟回到第一行，问把待办写入项目系统还缺什么。观众若能说出确认内容、授权写入及结果编号，即完成迁移。完整矩阵的 5 个列头和 30 个数据单元均来自原教学稿，课后条件表另留在原稿。

<a id="checks"></a>

## 复核记录

环境为 2026-12-15 的 Windows 本机内置浏览器，通过本机 HTTP 只提供这份独立 HTML。画布分别为 1280 × 720 和 960 × 540。每个状态检查可见文字范围，并目看整页及关键切换。两档合计检查 34 个画面，未发现可见文字越出画布或文字互相遮盖。此项检查不覆盖所有字体或投影设备。

| 样张 | 状态数（含完整页） | 首轮关注点与修订 | 复核结果 |
| --- | ---: | --- | --- |
| P02 | 4 | 开始只显示原文时右侧过空。保留表头，提出“哪项可进入清单”，暂不显示结果 | 原文与输出同位，两条待办和排除注释分得开 |
| P04 | 4 | 检查管理括线、资源连线与平台内外。分别聚焦入口、知识库和管理列 | 未发现箭头穿过无关对象。管理列不接主路径 |
| P16 | 4 | 首次 q 标签盖住向量，放在横轴下又易混同刻度。整体下移图形，q 置于箭身上方，缩小后再上移 7 个设计单位 | 标签与线分开。两轴同尺度，尖端映射与式子一致 |
| P37 | 5 | 检查最长单元格和读列时表头位置。横读与迁移提问分别使用对应题干 | 两档均保留五列。切换焦点时行首、列头和证据位置不动 |

**留档范围**　4 张完整状态与 7 张关键步骤截图，均为 1280 × 720。交互文件可查看全部 17 个状态。以上检查仅覆盖独立版式测试。尚未执行正式 Slidev 布局接入、导出与离线包测试、讲者模式、教室后排核验或真人计时。第三方来源按原页阅读，后续若直接使用其图像另查许可。
