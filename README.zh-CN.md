<p align="center">
  <img src="./assets/logo-512.png" alt="Didoo" width="144">
</p>

<h1 align="center">Didoo Skill</h1>

<h2 align="center">复刻任意爆款视频。或者，从零开始创作。</h2>

<p align="center"><strong>借用它奏效的结构，换成你的内容。</strong><br>
把一条参考视频或一段需求，用你的产品、品牌、声音和故事，变成属于你的成片——不用拍摄，也不用手动拖时间线。你可以通过 Didoo MCP 调用付费视频模型，也可以完全在本地用 HTML 渲染。面向 Claude Code、Codex 等编程 agent 的开源 Agent Skill。</p>

<p align="center">
  <a href="#why-didoo-skill"><strong>为什么选 Didoo</strong></a> &nbsp;·&nbsp;
  <a href="#install"><strong>安装</strong></a> &nbsp;·&nbsp;
  <a href="#what-you-can-make"><strong>能做什么</strong></a> &nbsp;·&nbsp;
  <a href="#render-paths"><strong>渲染方式</strong></a> &nbsp;·&nbsp;
  <a href="./README.md"><strong>English</strong></a>
</p>

<p align="center">
  <a href="https://didoo.ai"><img alt="Didoo AI" src="https://img.shields.io/badge/Website-didoo.ai-098DE2?style=flat-square&amp;logo=googlechrome&amp;logoColor=white"></a>
  <a href="https://didoo.ai/mcp"><img alt="Didoo MCP or local HTML" src="https://img.shields.io/badge/Render-Didoo%20MCP%20or%20local%20HTML-098DE2?style=flat-square"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-4B5563?style=flat-square"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2F855A?style=flat-square"></a>
</p>

<a id="why-didoo-skill"></a>

## 为什么选 Didoo Skill

- **从已经跑通的视频开始，而不是从空白提示词开始。** 给它一个参考文件或链接。它会读出结构、
  节奏和制作选择，再用你的产品、品牌、声音和故事重建这条片子。保留它奏效的方法，把内容换成
  你的。
- **或者，从一个想法开始。** 没有参考片？描述你想要的视频，Didoo Skill 会从这段需求开始构建。
- **付费模型或本地 HTML，由你选。** 连接 Didoo MCP，使用付费转录、可选的 Brand Kit 读取和付费视频
  模型生成；或者走 HTML 原生模式，用 HTML 和本地素材编写视频，再在自己机器上用 Chromium 和
  ffmpeg 渲染 MP4——不发起 MCP 渲染，也不调用付费视频模型。
- **先看费用，再确认。** 转写或渲染前，Didoo Skill 会展示要上传或生成的对象、相关模型和分辨率
  以及估算积分，并等待你的明确同意。在 plan→MCP 模式中，你会先审阅 `plan.json`。
- **开源，就在你的编程 agent 里。** MIT 许可——可读、可改、可扩展；支持 Claude Code、Codex、Cursor、
  Gemini CLI、Grok Build 和其他 Agent Skills 客户端。

<a id="install"></a>

## 安装

用 Agent Skills CLI 安装 Skill，或使用 Claude Code、Codex 或 Grok Build 的原生插件一并注册 Didoo MCP。

### Agent Skills CLI

Didoo Skill 采用 [Agent Skills](https://agentskills.io) 目录结构：`skills/viral-video-remake/` 里是
`SKILL.md`、它的 references 和 scripts。

```bash
npx skills add Didoo-AI/didoo-skill
```

- 支持 Claude Code、Codex、Cursor、Gemini CLI、Grok Build 和 Agent Skills CLI 能检测到的其他客户端。
  WorkBuddy 使用相同的 Agent Skills 格式，但当前安装器不会检测它。
- 加 `-g` 可安装到用户目录，而不是当前项目。
- 用 `--agent <name>` 指定客户端；不指定时由安装器按默认选择。
- `npx skills check` 查看可用更新，`npx skills update` 更新已安装的 Skill。
- Agent Skills CLI 只安装 `skills/viral-video-remake/`。要同时连接 Didoo MCP，使用下方的原生插件，或在
  <https://didoo.ai/mcp> 配置服务器。Skill 自己带有 MIT 和第三方许可证文件。

### 原生插件

每个插件都会加载 Skill，并通过仓库的 `.mcp.json` 注册 Didoo MCP 服务器。客户端首次提示时，请完成 OAuth 登录。

#### Claude Code

```text
/plugin marketplace add Didoo-AI/didoo-skill
/plugin install didoo@didoo-ai
```

之后要更新插件，可在终端运行 `claude plugin update didoo@didoo-ai`；新版本在下次会话生效，或在当前会话运行 `/reload-plugins`。

#### Codex

```bash
codex plugin marketplace add Didoo-AI/didoo-skill
codex plugin add didoo@didoo-ai
```

#### Grok Build

```bash
grok plugin marketplace add Didoo-AI/didoo-skill
grok plugin install didoo --trust
```

`--trust` 会启用插件的 Skill 和 MCP 服务器；只安装你信任的来源。

<a id="what-you-can-make"></a>

## 能做什么

- **爆款视频复刻**——保留经过验证的结构、节奏和制作选择；换成你的产品、脚本、声音和画面。
- **产品广告与推广片**——把一段需求做成新片，使用生成的画面、声音和完整成片。
- **讲解与演示**——由主持人出镜或旁白主导，讲清产品、流程和想法。
- **口播与 UGC 风格视频**——由一个人用自然的表演把观点讲出来。
- **播客、访谈与街头采访**——双人对话和街头交流。
- **榜单、动态图形与短剧**——对照板、字卡与动效，以及叙事场景。

## 快速开始

### 复刻一条参考视频

> 用 Didoo Skill 把这条参考视频复刻成我的产品视频：[粘贴视频路径或链接]。保留它的结构和
> 节奏，并使用我的产品和品牌信息。

### 从一段需求开始

> 用 Didoo Skill，根据这份需求做一条 20 秒产品视频：[粘贴你的需求]。

### 本地渲染

> 用 Didoo Skill 做一条 20 秒、介绍这次新功能的 HTML 原生讲解视频，并在本地渲染。

你可以给 agent 本地参考视频、图片、音频、已有素材，或已有的 `plan.json`。

<a id="render-paths"></a>

## 两种渲染方式

| 模式 | 产出 | 渲染路径 |
| --- | --- | --- |
| **Plan→MCP** | 可审阅的 `plan.json`、素材，以及本地交付段记录 | Didoo MCP 生成请求的段，Skill 在本地拼装成片 |
| **HTML 原生** | 带本地素材的 HTML 项目 | 自带渲染器使用系统 Chromium 内核浏览器和 ffmpeg；不产生 plan，也不发起 MCP 渲染 |

**Plan→MCP。** 阶段一读取需求、参考片或提供的素材，写出 `plan.json` 后停下等你审阅。阶段二
把完整 plan 和需要的目标段发给 Didoo MCP。你的 agent 保存返回的段，并在本地拼装成片。

**HTML 原生。** agent 用本地素材编写 HTML 项目，自带渲染器使用系统 Chromium 内核浏览器和
ffmpeg 生成 MP4。这个模式不创建 plan，也不发起 MCP 渲染。

## 环境要求

- 能读取 Skill 并运行其 Node.js 脚本的编程 agent。
- **Plan→MCP：** 支持远程 OAuth 的 Didoo MCP；能把文件上传到 MCP 素材 API 返回的预签名地址；
  需要取参考片时还有 `yt-dlp`；本地测量需要 `ffmpeg` 和 `ffprobe`。
- **HTML 原生：** Node.js 22.4 或更新版本、系统 Chromium 内核浏览器，以及 `ffmpeg`/`ffprobe`。
  Skill 不会下载或安装浏览器。
- 用于渲染和拼装的可写本地工作目录。

按 <https://didoo.ai/mcp> 中当前 agent 的说明连接 Didoo MCP；Claude Code、Codex 和 Grok Build
插件已经注册了服务器。Skill 不保存凭据，也不安装产品 CLI，不需要本地 Runtime Profile。

## 费用与授权

`didoo_transcribe` 按音频时长扣积分，`didoo_render_create` 按视频生成扣积分。调用任一付费工具前，
Skill 会展示要上传或生成的对象、相关模型和分辨率以及按 MCP 当前计费规则或公开
[Didoo 价格页](https://didoo.ai/pricing)估算的积分，并等待你的明确同意。素材上传与查询、可选的
Brand Kit 读取和渲染进度查询免费。

如果 Didoo MCP 不可用，转录会按缺口记录，阶段二会说明阻塞并停下；Skill 不会回退到产品 CLI。

## 常见问题

### Didoo Skill 是什么？

Didoo Skill 是面向编程 agent 的开源 Agent Skill。它把参考视频复刻成你的内容，或根据需求从零
创作，再通过 Didoo MCP 或本地 HTML 渲染。

### 能复刻爆款视频吗？

能。给它参考视频文件或链接，它会读出结构、节奏和制作选择，再为你的产品、品牌、声音和故事
重建视频。付费渲染前可以先审阅 plan。

### 能从零开始做视频吗？

能。不给参考片，只提供一段需求，Skill 会从需求开始构建。

### 一定要用 Didoo MCP 吗？

只有 plan→MCP 模式需要。HTML 原生模式不依赖 MCP。Claude Code、Codex 和 Grok Build 插件已经带有
Didoo MCP 注册；用其他方式安装 Skill 时，需要通过 <https://didoo.ai/mcp> 单独连接。

### 不调用付费模型也能渲染吗？

能。HTML 原生模式用本机 Chromium 内核浏览器和 ffmpeg 渲染，不调用付费视频模型。

### Didoo MCP 会接收哪些数据？

Didoo MCP 是远程服务。plan→MCP 模式会把选作转录的参考媒体（它会留在你的 Didoo 素材库），以及生成所需的 plan、目标段、点名的媒体
文件和渲染设置发送给 Didoo。Didoo 对这些内容的处理见其[隐私政策](https://didoo.ai/privacy)和[服务条款](https://didoo.ai/terms)。

### 支持哪些 agent？

任何能读取 Skill 并运行其 Node.js 脚本的 Agent Skills 客户端，包括 Claude Code、Codex、
Cursor、Gemini CLI、Grok Build 和 WorkBuddy。

### Didoo Skill 是开源的吗？

是。Skill 采用 MIT 许可，CMU Pronouncing Dictionary 数据采用卡内基梅隆大学的 BSD-style 许可，npm wrapper 采用 ISC 许可；见第三方声明。

## 仓库结构

| 路径 | 内容 |
| --- | --- |
| `.agents/plugins/` | Codex 插件 marketplace 索引 |
| `.claude-plugin/` | Claude Code 插件清单和自托管 marketplace 元数据 |
| `.codex-plugin/` | Codex 插件清单 |
| `.grok-plugin/` | Grok Build 插件清单和自托管 marketplace 元数据 |
| `.mcp.json` | 原生插件使用的 Didoo MCP 服务器注册 |
| `lhm.plugin.json` | LobeHub Marketplace 的 MCP 条目清单 |
| `skills/viral-video-remake/SKILL.md` | 入口：模式选择和生产协议 |
| `skills/viral-video-remake/references/creation/` | plan 创建、参考片解读、素材体检、时长、取值表和本地拼装 |
| `skills/viral-video-remake/references/html/` | HTML 原生场景、素材、质量规则和一个最小示例 |
| `skills/viral-video-remake/references/playbooks/` | 体裁和技法 |
| `skills/viral-video-remake/scripts/html-render/` | Skill 自带的 HTML 原生渲染器 |

Agent Skills CLI 只会安装 `skills/viral-video-remake/` 里的内容。原生插件还会加载 Skill 和 `.mcp.json`。

## 许可证

Didoo Skill 采用 [MIT License](./LICENSE) 发布。Copyright (c) 2026 Didoo AI。

Skill 通过 `cmu-pronouncing-dictionary` 包包含 CMU Pronouncing Dictionary 数据：数据采用卡内基梅隆大学的
BSD-style 许可，npm wrapper 采用 ISC License；见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) 和
`skills/viral-video-remake/references/creation/` 里的完整许可证文本。Didoo MCP 与第三方模型服务的使用受各自条款约束。
