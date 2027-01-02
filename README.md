<p align="center">
  <img src="./assets/logo-512.png" alt="Didoo" width="144">
</p>

<h1 align="center">Didoo Skill</h1>

<h2 align="center">Remake any viral video. Or create one from scratch.</h2>

<p align="center"><strong>Borrow the structure. Make it yours.</strong><br>
Turn a reference video or a single brief into a finished video for your product, brand, voice, and story. No shoot, no manual timeline. Use paid video models through Didoo MCP, or render entirely locally with HTML. An open-source Agent Skill for Claude Code, Codex, and other coding agents.</p>

<p align="center">
  <a href="#why-didoo-skill"><strong>Why Didoo</strong></a> &nbsp;·&nbsp;
  <a href="#install"><strong>Install</strong></a> &nbsp;·&nbsp;
  <a href="#what-you-can-make"><strong>What you can make</strong></a> &nbsp;·&nbsp;
  <a href="#render-paths"><strong>Render paths</strong></a> &nbsp;·&nbsp;
  <a href="./README.zh-CN.md"><strong>简体中文</strong></a>
</p>

<p align="center">
  <a href="https://didoo.ai"><img alt="Didoo AI" src="https://img.shields.io/badge/Website-didoo.ai-098DE2?style=flat-square&amp;logo=googlechrome&amp;logoColor=white"></a>
  <a href="https://didoo.ai/mcp"><img alt="Didoo MCP or local HTML" src="https://img.shields.io/badge/Render-Didoo%20MCP%20or%20local%20HTML-098DE2?style=flat-square"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills" src="https://img.shields.io/badge/Agent%20Skills-compatible-4B5563?style=flat-square"></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2F855A?style=flat-square"></a>
</p>

<a id="why-didoo-skill"></a>

## Why Didoo Skill

- **Start from a video that already works — not a blank prompt.** Give Didoo Skill a reference file or
  a link. It reads the structure, pacing, and production choices that make the video work, then
  rebuilds the piece with your product, brand, voice, and story. Keep the method; replace what
  should be yours.
- **Or start with nothing but an idea.** No reference? Describe the video you want. Didoo Skill
  builds the production from a single brief.
- **Paid models. Local HTML. Your call.** Connect Didoo MCP for paid transcription, optional Brand Kit
  reads, and paid video-model generation. Or go HTML-native: author the video in HTML with local
  media, then render the MP4 on your machine with Chromium and ffmpeg — no MCP render, no paid
  video-model call.
- **See the cost first.** Before a transcription or render, Didoo Skill shows the media or target,
  model and resolution where relevant, and estimated credits, and waits for your approval. In plan→MCP mode, the first
  deliverable is a `plan.json` for you to review.
- **Open source, inside your agent.** MIT licensed — read it, fork it, extend it. Works with
  Claude Code, Codex, Cursor, Gemini CLI, Grok Build, and other Agent Skills clients.

<a id="install"></a>

## Install

Install the Skill with the Agent Skills CLI, or use a native Claude Code, Codex, or Grok Build
plugin to also register Didoo MCP.

### Agent Skills CLI

Didoo Skill follows the [Agent Skills](https://agentskills.io) layout: `skills/viral-video-remake/` contains
`SKILL.md`, its references, and its scripts.

```bash
npx skills add Didoo-AI/didoo-skill
```

- Works with Claude Code, Codex, Cursor, Gemini CLI, Grok Build, and other clients detected by
  the Agent Skills CLI. WorkBuddy uses the same Agent Skills format but is not currently detected
  by the installer.
- Add `-g` to install in your user directory rather than in the current project.
- Use `--agent <name>` to target a specific client; without it, the installer uses its default
  selection.
- `npx skills check` reports available updates, and `npx skills update` updates installed Skills.
- The Agent Skills CLI installs only `skills/viral-video-remake/`. To connect Didoo MCP as well, use a native
  plugin below or set up the server at <https://didoo.ai/mcp>. The Skill carries its own MIT and
  third-party license files.

### Native plugins

Each plugin loads the Skill and registers the Didoo MCP server through the repository's `.mcp.json`.
Complete the OAuth sign-in the first time your client prompts you.

#### Claude Code

```text
/plugin marketplace add Didoo-AI/didoo-skill
/plugin install didoo@didoo-ai
```

To update the plugin later, run `claude plugin update didoo@didoo-ai` in a shell. The new version
loads in your next session, or after `/reload-plugins`.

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

`--trust` activates the plugin's Skill and MCP server; install only from sources you trust.

## What you can make

- **Viral video remakes** — keep the proven structure, pacing, and production choices; replace the
  product, script, voice, and visuals with yours.
- **Product ads and promos** — turn a brief into a new spot with generated footage, voice, and a
  finished cut.
- **Explainers and demos** — presenter-led or narration-led walkthroughs of products, workflows,
  and ideas.
- **Talking-head and UGC-style videos** — one person carrying the argument with natural performance.
- **Podcast, interview, and street-interview videos** — two-person conversations and on-the-street
  exchanges.
- **Ranking, listicle, motion-graphics, and short-drama videos** — comparison boards, typographic
  sequences, and narrative scenes.

## Quick start

### Remake a reference

> Use Didoo Skill to remake this reference for my product: [paste a video path or link]. Keep its
> structure and pacing, and use my product and brand details.

### Create from a brief

> Use Didoo Skill to create a 20-second product video from this brief: [paste your brief here].

### Render locally

> Use Didoo Skill to make a 20-second HTML-native explainer about our new feature, and render it
> locally.

You can give the agent a local reference video, images, audio, existing material, or an existing
`plan.json`.

<a id="render-paths"></a>

## Two render paths

| Mode | What you get | Render path |
| --- | --- | --- |
| **Plan→MCP** | A `plan.json` for review, materials, and a local record of the delivered segments | Didoo MCP generates the requested segments; the Skill assembles the film locally |
| **HTML-native** | An HTML project with local media | The bundled renderer uses a system Chromium-based browser and ffmpeg; no plan or MCP render |

**Plan→MCP.** Stage 1 reads the brief, reference, or supplied material and writes `plan.json`; it
stops for your review. Stage 2 sends the full plan and the segments you need to Didoo MCP. Your
agent keeps the returned segments and assembles the final film locally.

**HTML-native.** Your agent authors an HTML project with local media. The bundled renderer produces
the MP4 with a system Chromium-based browser and ffmpeg. This path creates no plan and does not
request an MCP render.

## Requirements

- A coding agent that can read the Skill and run its Node.js scripts.
- **Plan→MCP:** Didoo MCP with remote OAuth; a way to upload a file to the presigned address returned
  by its asset API; `yt-dlp` when fetching a reference video; `ffmpeg` and `ffprobe` for local measurements.
- **HTML-native:** Node.js 22.4 or newer, a system Chromium-based browser, and `ffmpeg`/`ffprobe`.
  The Skill does not download or install a browser.
- A writable local working directory for rendering and assembly.

Connect Didoo MCP with the per-agent setup at <https://didoo.ai/mcp>; the Claude Code, Codex, and
Grok Build plugins already register the server. The Skill does not store credentials. It does not
install a product CLI or require a local Runtime Profile.

## Cost and approval

`didoo_transcribe` charges credits by audio duration, and `didoo_render_create` charges for video
generation. Before either paid call, the Skill shows what it will upload or generate, the model and
resolution where relevant, and estimated credits from the live MCP charge rule or the public
[Didoo pricing page](https://didoo.ai/pricing), then waits for your explicit approval. Asset
uploads and lists, optional Brand Kit reads, and render-status queries are free.

If Didoo MCP is unavailable, transcription is recorded as a gap and stage 2 stops with the block
explained. The Skill does not fall back to a product CLI.

## FAQ

### What is Didoo Skill?

Didoo Skill is an open-source Agent Skill for coding agents. It remakes a reference video or creates
a new one from a brief, then renders through Didoo MCP or locally with HTML.

### Can it remake a viral video?

Yes. Give the Skill a reference file or link; it reads the structure, pacing, and production choices
and rebuilds the video for your product, brand, voice, and story. You can review the plan before any
paid render.

### Can I create a video from scratch?

Yes. Start with a brief and no reference; the Skill builds the production from that description.

### Do I need Didoo MCP?

Only for plan→MCP mode. The HTML-native mode works without MCP. The Claude Code, Codex, and Grok
Build plugins include the Didoo MCP registration; if you install the Skill another way, connect
Didoo MCP separately at <https://didoo.ai/mcp>.

### Can I render locally without paid models?

Yes. HTML-native mode renders with a local Chromium-based browser and ffmpeg and makes no paid
video-model call.

### What data does Didoo MCP receive?

Didoo MCP is a remote service. Plan→MCP mode sends the reference media selected for transcription
(which remains in your Didoo asset library) and the plan, target segments, named media files, and
render settings needed for generation to Didoo. Didoo's handling of that content is described in its [Privacy Policy](https://didoo.ai/privacy)
and [Terms of Service](https://didoo.ai/terms).

### Which agents can use Didoo Skill?

Any Agent Skills client that can read the Skill and run its Node.js scripts, including Claude Code,
Codex, Cursor, Gemini CLI, Grok Build, and WorkBuddy.

### Is Didoo Skill open source?

Yes. The Skill is MIT licensed. The CMU Pronouncing Dictionary data is under Carnegie Mellon
University's BSD-style license and the npm wrapper is ISC licensed; see the third-party notices.

## Repository layout

| Path | What it is |
| --- | --- |
| `.agents/plugins/` | Codex plugin marketplace index |
| `.claude-plugin/` | Claude Code plugin manifest and self-hosted marketplace metadata |
| `.codex-plugin/` | Codex plugin manifest |
| `.grok-plugin/` | Grok Build plugin manifest and self-hosted marketplace metadata |
| `.mcp.json` | Didoo MCP server registration for the native plugins |
| `lhm.plugin.json` | LobeHub Marketplace MCP listing manifest |
| `skills/viral-video-remake/SKILL.md` | The entry point: mode selection and the production protocol |
| `skills/viral-video-remake/references/creation/` | Plan creation, reference reading, material checks, timing, plan values, and local assembly |
| `skills/viral-video-remake/references/html/` | HTML-native scenes, assets, quality rules, and a minimal example |
| `skills/viral-video-remake/references/playbooks/` | Formats and craft guidance |
| `skills/viral-video-remake/scripts/html-render/` | The bundled HTML-native renderer |

Only the contents of `skills/viral-video-remake/` are installed by the Agent Skills CLI. The native plugins also
load the Skill and `.mcp.json`.

## License

Didoo Skill is released under the [MIT License](./LICENSE). Copyright (c) 2026 Didoo AI.

The Skill includes CMU Pronouncing Dictionary data via the `cmu-pronouncing-dictionary` package.
The data is distributed under Carnegie Mellon University's BSD-style license and the npm wrapper
under the ISC License; see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and the full license
text under `skills/viral-video-remake/references/creation/`. Use of Didoo MCP and third-party model
services is governed by their own terms.
