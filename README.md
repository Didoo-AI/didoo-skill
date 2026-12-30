<p align="center">
  <img src="./assets/logo-512.png" alt="Didoo" width="144">
</p>

<h1 align="center">Didoo Skill</h1>

<p align="center">Direct videos with your AI agent — from a brief or reference to a reviewable plan, or from HTML to a finished MP4.</p>

<p align="center">
  <a href="#install"><strong>Install</strong></a> &nbsp;·&nbsp;
  <a href="#how-it-works"><strong>How it works</strong></a> &nbsp;·&nbsp;
  <a href="#requirements"><strong>Requirements</strong></a> &nbsp;·&nbsp;
  <a href="./README.zh-CN.md"><strong>简体中文</strong></a>
</p>

<p align="center">
  <a href="https://didoo.ai"><img alt="Didoo AI" src="https://img.shields.io/badge/Website-didoo.ai-098DE2?style=flat-square&amp;logo=googlechrome&amp;logoColor=white"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2F855A?style=flat-square"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-4B5563?style=flat-square"></a>
</p>

## Direct video production with Didoo

Didoo Skill is an Agent Skill for coding agents such as Claude Code, Codex, Cursor, and Gemini CLI. It
turns a brief, a reference video, or supplied media into a finished video through one of two
production modes.

| Mode | What you get | Render path |
| --- | --- | --- |
| **Plan→MCP** | A `plan.json` for review, materials, and a local record of the delivered segments | Didoo MCP generates the requested segments; the Skill assembles the film locally |
| **HTML-native** | An HTML project with local media | The bundled renderer uses a system Chromium-based browser and ffmpeg; no plan or MCP render |

In plan→MCP mode, `plan.json` is the content handoff between your agent and Didoo. In HTML-native
mode, the HTML project and its local assets are the final content source, and no plan is created.

## Install

Didoo Skill follows the [Agent Skills](https://agentskills.io) layout: `skills/didoo/` contains
`SKILL.md`, its references, and its scripts.

```bash
npx skills add elias-didoo/didoo-skill --skill didoo
```

- Add `-g` to install in your user directory rather than in the current project.
- Use `--agent <name>` to target an Agent Skills client; without it, the installer uses its default
  selection.
- `npx skills check` reports available updates, and `npx skills update` updates installed Skills.
- Only `skills/didoo/` is installed. This README and the other root files are repository
  documentation; the Skill carries its own MIT and third-party license files.

## Quick start

Ask your agent to plan first from a brief you paste in:

> Use Didoo Skill to plan a 20-second product video from this brief: [paste your brief here].

Or build a local HTML-native video:

> Use Didoo Skill to make a 20-second HTML-native explainer about our new feature, and render it
> locally.

You can give the agent a local reference video, images, audio, existing material, or an existing
`plan.json`.

## How it works

### Plan→MCP

Stage 1 reads the brief, reference, or supplied material, writes `plan.json`, and gathers
`materials/`; it stops there for your review. Stage 2 sends the full plan, the requested target
segments, the uploaded material references, and execution settings to Didoo MCP. The service
validates and renders what was requested; your agent keeps the returned segments and assembles the
finished film locally.

### HTML-native

Your agent authors an HTML project and uses local media. The Skill's renderer runs a system
Chromium-based browser and ffmpeg to produce the MP4. This mode creates no plan and does not
request an MCP render.

## Requirements

- A coding agent that can read the Skill and run its Node.js scripts.
- **Plan→MCP:** Didoo MCP with remote OAuth; `yt-dlp` when fetching a reference video; `ffmpeg` and
  `ffprobe` for local measurements.
- **HTML-native:** Node.js 22.4 or newer, a system Chromium-based browser, and `ffmpeg`/`ffprobe`.
  The Skill does not download or install a browser.
- A writable local working directory for rendering and assembly.

Connect Didoo MCP with the per-agent setup at <https://didoo.ai/mcp>. The Skill does not store
credentials. It does not install a product CLI or require a local Runtime Profile.

## Cost and approval

Only `didoo_render_create` charges credits. Before a paid call, the Skill shows the target, model,
resolution, and estimated credits from the public [Didoo pricing page](https://didoo.ai/pricing),
then waits for your explicit approval.

If Didoo MCP is unavailable, transcription is recorded as a gap and stage 2 stops with the block
explained. The Skill does not fall back to a product CLI.

## Repository layout

| Path | What it is |
| --- | --- |
| `skills/didoo/SKILL.md` | The entry point: mode selection and the production protocol |
| `skills/didoo/references/creation/` | Plan creation, reference reading, material checks, timing, plan values, and local assembly |
| `skills/didoo/references/html/` | HTML-native scenes, assets, quality rules, and a minimal example |
| `skills/didoo/references/playbooks/` | Formats and craft guidance |
| `skills/didoo/scripts/html-render/` | The bundled HTML-native renderer |

Only the contents of `skills/didoo/` are installed by the Agent Skills CLI.

## License

Didoo Skill is released under the [MIT License](./LICENSE). Copyright (c) 2026 Didoo AI.

The Skill includes CMU Pronouncing Dictionary data via the `cmu-pronouncing-dictionary` package,
distributed under the ISC License; see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and the
license text under `skills/didoo/references/creation/`. Use of Didoo MCP and third-party model
services is governed by their own terms.
