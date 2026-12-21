import hashlib
import json
import os
import zipfile
from datetime import datetime, timezone
from pathlib import Path

SLIDEV_DIR = Path(r"<REPO>/materials\slidev-v2")
DIST_DIR = SLIDEV_DIR / "dist"
HIST_ZIP = Path(r"<REPO>/materials\Dify技术沙龙-P01-P40知识内容修订版播放包.zip")
OUT_ZIP = Path(r"<REPO>/materials\Dify技术沙龙-P01-P40-4.7全稿精修候选播放包.zip")
SCRATCH = Path(r"<VERIFY_WORKDIR>")

BUILD_SHA = "725541dfd388992a9b5adb9e9983ea6ee5a1497f"
BUILD_SHA_SHORT = BUILD_SHA[:7]
NOW_ISO = datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M:%S %z")

# Extract LICENSES.txt from historic ZIP
with zipfile.ZipFile(HIST_ZIP, "r") as hz:
    licenses_txt = hz.read("LICENSES.txt").decode("utf-8")

play_readme = f"""Dify 与大模型应用开发
核心原理、平台能力与实践 · 4.7 全稿精修候选播放包（40 页 / 84 次揭示 / 124 态）

版本说明：
- 本离线包由 4.7 全稿精修冻结基线（含 A01-R01 P33 按钮名称修正）构建，对应源码提交 SHA：{BUILD_SHA}（{BUILD_SHA_SHORT}）。
- 本包已完成知识修订、文字表达、技术绘图（G1–G6）、全稿排版（L01–L08）与 A01–A06 离线/播放/双窗回归验收，但尚待第五阶段真实教室后排投影、目标电脑物理双屏、普通成员 Dify 实操权限与 100 分钟全场预演终验，暂称“候选播放包”。
- 历史初稿播放包（3e9efe4）与知识内容修订版播放包（25cb91b）原样保留，不是当前最新源码的构建产物。
- 同源还另提供两份静态保真 PowerPoint 转换版（.pptx）：124 页分步演示版与 40 页完整画面版；本 Slidev 离线包仍为正式交互演示主版本。

播放方法：
1. 将整个压缩包完整解压到同一文件夹（支持含中文/空格路径）。使用 Node.js 22.12.0 或兼容版本。
2. Windows 双击“播放.cmd”；其他系统可在解压目录运行 node play.mjs（支持 --no-open 仅启动服务不自动拉起浏览器）。
3. 在同一浏览器分别打开终端给出的投影地址与讲者地址。服务仅监听本机 127.0.0.1，默认端口 4174，被占用时自动切换空闲端口。
4. 方向键（Right / Left）控制页内揭示、回退与换页；F11 切换浏览器全屏；播放期间保留终端窗口，结束时按 Ctrl+C。
5. 请勿直接双击打开 dist/index.html（相对路径资源无法正常加载）。

章节入口（投影 /页码，讲者 /presenter/页码，支持 ?clicks=N 状态直达与刷新恢复）：
/1     第一章  Dify 平台认知
/8     第二章  AI 应用核心技术原理
/22    第三章  案例需求与应用设计
/25    第四章  智能问答助手实战
/36    第五章  技术总结与场景迁移
/40    学习资源、实验语料与材料出处

离线与安全边界：
- 课件共 40 页、84 次页内揭示、124 个投影阅读状态；播放无需安装 npm 依赖、无需联网、无需启动 Dify。
- P40 的三份 L1 语料（guide-original.md、guide-clean.md、guide-limited.md）随包置于 dist/practicum/ 目录，支持投影页点击离线下载。
- 其余 14 条仓库参考链接（锚定冻结提交 193c70b）与 4 条 Dify 官方文档链接需联网访问。
- 本包不含 node_modules、真实 .env、API Key、私有运行凭据或未授权第三方原件/字体。动手搭建仍需独立准备 Dify 工作区、模型与知识库权限。
- 本课为独立教学示例，未获或声称官方背书。Dify 名称与标识归 LangGenius, Inc. 所有。

构建信息：
- 源码提交：{BUILD_SHA}
- 构建环境：Node.js v22.12.0 / Slidev 52.14.2 / @slidev/theme-default 0.25.0 / Vue 3.5.32
- 打包时间：{NOW_ISO}

可编辑工程与验收文档：
- 可编辑工程：https://github.com/xupengfeng/Dify_salong/tree/main/materials/slidev-v2
- 4.7 动画播放与交付验收记录：https://github.com/xupengfeng/Dify_salong/tree/main/docs/slidev-v2-4.7-playback
"""

# Forbidden patterns check
FORBIDDEN = ["node_modules", ".env", ".pem", ".key", ".pfx", ".p12", "id_rsa", ".mineru-service.lock"]

entries = []
with zipfile.ZipFile(OUT_ZIP, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    # Top-level files
    zf.writestr("LICENSES.txt", licenses_txt.encode("utf-8"))
    zf.writestr("播放说明.txt", play_readme.encode("utf-8"))
    zf.write(SLIDEV_DIR / "play.mjs", "play.mjs")
    zf.write(SLIDEV_DIR / "播放.cmd", "播放.cmd")
    entries.extend(["LICENSES.txt", "播放说明.txt", "play.mjs", "播放.cmd"])

    # dist/ files sorted deterministically
    for p in sorted(DIST_DIR.rglob("*")):
        if p.is_file():
            rel = p.relative_to(SLIDEV_DIR).as_posix()
            for fb in FORBIDDEN:
                if fb in rel.lower():
                    raise RuntimeError(f"Forbidden file detected in dist: {rel}")
            zf.write(p, rel)
            entries.append(rel)

zip_bytes = OUT_ZIP.read_bytes()
zip_sha = hashlib.sha256(zip_bytes).hexdigest()

# Verify required assets inside ZIP
art_files = [e for e in entries if e.startswith("dist/art/")]
prac_files = [e for e in entries if e.startswith("dist/practicum/")]
l1_files = [e for e in entries if e in ("dist/practicum/guide-original.md", "dist/practicum/guide-clean.md", "dist/practicum/guide-limited.md")]

meta = {
    "zip_path": str(OUT_ZIP),
    "zip_name": OUT_ZIP.name,
    "source_sha": BUILD_SHA,
    "build_time": NOW_ISO,
    "size_bytes": len(zip_bytes),
    "size_mb": round(len(zip_bytes) / (1024 * 1024), 3),
    "sha256": zip_sha,
    "total_entries": len(entries),
    "art_count": len(art_files),
    "art_files": art_files,
    "practicum_count": len(prac_files),
    "l1_files": l1_files,
    "entries": entries,
}
(SCRATCH / "a05_zip_meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({k: v for k, v in meta.items() if k != "entries"}, ensure_ascii=False, indent=2))
