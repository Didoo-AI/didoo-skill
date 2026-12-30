<p align="center">
  <img src="./assets/logo-512.png" alt="Didoo" width="144">
</p>

<h1 align="center">Didoo Skill</h1>

<p align="center">用你的 AI agent 直接做视频——从需求或参考片生成可审阅的 plan，或从 HTML 在本地渲染成片。</p>

<p align="center">
  <a href="#install"><strong>安装</strong></a> &nbsp;·&nbsp;
  <a href="#how-it-works"><strong>工作方式</strong></a> &nbsp;·&nbsp;
  <a href="#requirements"><strong>环境要求</strong></a> &nbsp;·&nbsp;
  <a href="./README.md"><strong>English</strong></a>
</p>

<p align="center">
  <a href="https://didoo.ai"><img alt="Didoo AI" src="https://img.shields.io/badge/Website-didoo.ai-098DE2?style=flat-square&amp;logo=googlechrome&amp;logoColor=white"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2F855A?style=flat-square"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-4B5563?style=flat-square"></a>
</p>

## 用 Didoo 直接在 agent 里做视频

Didoo Skill 是给 Claude Code、Codex、Cursor、Gemini CLI 等编程 agent 用的 Agent Skill。它把需求、
参考片或用户提供的素材，通过两种生产模式之一做成完整视频。

| 模式 | 产出 | 渲染路径 |
| --- | --- | --- |
| **Plan→MCP** | 可供审阅的 `plan.json`、素材，以及本地交付段记录 | Didoo MCP 生成请求的段，Skill 在本地拼装成片 |
| **HTML 原生** | 带本地素材的 HTML 项目 | Skill 自带渲染器使用系统 Chromium 内核浏览器和 ffmpeg；不产生 plan，也不经 MCP 渲染 |

在 plan→MCP 模式里，`plan.json` 是你的 agent 与 Didoo 之间的内容交接文件；在 HTML 原生模式里，
HTML 项目及其本地素材就是最终内容源，不会创建 plan。

<a id="install"></a>

## 安装

Didoo Skill 采用 [Agent Skills](https://agentskills.io) 目录结构：`skills/didoo/` 里是
`SKILL.md`、它的 references 和 scripts。

```bash
npx skills add elias-didoo/didoo-skill --skill didoo
```

- 加 `-g` 可安装到用户目录，而不是当前项目。
- 用 `--agent <name>` 指定 Agent Skills 客户端；不指定时由安装器按默认选择。
- `npx skills check` 查看可用更新，`npx skills update` 更新已安装的 Skill。
- 只安装 `skills/didoo/`。本 README 和其他根目录文件都是仓库文档；Skill 自己带有 MIT 和
  第三方许可证文件。

## 快速开始

先粘贴你的需求，让 agent 制定方案：

> 用 Didoo Skill，根据这份需求准备一条 20 秒产品视频的 plan：[粘贴你的需求]。

或者做一条本地 HTML 原生视频：

> 用 Didoo Skill 做一条 20 秒、主题是这次新功能的 HTML 原生讲解视频，并在本地渲染。

你可以给 agent 本地参考片、图片、音频、已有素材，或已有的 `plan.json`。

<a id="how-it-works"></a>

## 工作方式

### Plan→MCP

阶段一读取需求、参考片或提供的素材，写出 `plan.json` 并收集 `materials/`，然后停下等你审阅。
阶段二把完整 plan、请求的目标段、上传后的素材引用和执行配置发给 Didoo MCP。服务按请求校验并渲染，
你的 agent 保存返回的段并在本地拼装成片。

### HTML 原生

agent 编写 HTML 项目并使用本地素材。Skill 的渲染器使用系统 Chromium 内核浏览器和 ffmpeg 生成
MP4。这个模式不创建 plan，也不发起 MCP 渲染。

<a id="requirements"></a>

## 环境要求

- 能读取 Skill 并运行其 Node.js 脚本的编程 agent。
- **Plan→MCP：** 支持远程 OAuth 的 Didoo MCP；需要取参考片时还有 `yt-dlp`；本地测量需要
  `ffmpeg` 和 `ffprobe`。
- **HTML 原生：** Node.js 22.4 或更新版本、系统 Chromium 内核浏览器，以及 `ffmpeg`/`ffprobe`。
  Skill 不会下载或安装浏览器。
- 用于渲染和拼装的可写本地工作目录。

按 <https://didoo.ai/mcp> 中当前 agent 的说明连接 Didoo MCP。Skill 不保存凭据，也不安装产品
CLI，不需要本地 Runtime Profile。

## 费用与授权

只有 `didoo_render_create` 会扣积分。调用付费工具前，Skill 会展示目标、模型、分辨率和按公开
[Didoo 价格页](https://didoo.ai/pricing)估算的积分，并等待你的明确同意。

如果 Didoo MCP 不可用，转录会按缺口记录，阶段二会说明阻塞并停下；Skill 不会回退到产品 CLI。

## 仓库结构

| 路径 | 内容 |
| --- | --- |
| `skills/didoo/SKILL.md` | 入口：模式选择和生产协议 |
| `skills/didoo/references/creation/` | plan 创建、参考片解读、素材体检、时长、取值表和本地拼装 |
| `skills/didoo/references/html/` | HTML 原生场景、素材、质量规则和一个最小示例 |
| `skills/didoo/references/playbooks/` | 体裁和技法 |
| `skills/didoo/scripts/html-render/` | Skill 自带的 HTML 原生渲染器 |

Agent Skills CLI 只会安装 `skills/didoo/` 里的内容。

## 许可证

Didoo Skill 采用 [MIT License](./LICENSE) 发布。Copyright (c) 2026 Didoo AI。

Skill 通过 `cmu-pronouncing-dictionary` 包包含 CMU Pronouncing Dictionary 数据，该数据采用
ISC License；见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) 和
`skills/didoo/references/creation/` 里的许可证文本。Didoo MCP 与第三方模型服务的使用受各自条款约束。
