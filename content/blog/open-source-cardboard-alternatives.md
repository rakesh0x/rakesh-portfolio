---
title: "Open-Source Alternatives to Cardboard, the AI Video Editor"
description: "Six free, open-source video editors you can drive with AI chat or an agent, compared by licence, setup and limits. One of them is mine."
date: 2026-12-30
---

[Cardboard](https://www.ycombinator.com/companies/cardboard) is an AI video editor. You give it raw footage, tell it what you want, and it makes the edit. It runs in the browser, as a Mac app, and inside ChatGPT and Claude. When I checked on December 30, 2026, [its paid plans](https://www.cardboard.ai/pricing) ran from $8 to $175 a month.

If you want something free that you can read, change and run yourself, here are six options.

**I built one of these, OpenCardboard, so I'm not neutral.** I haven't tested the other five side by side. What I say about them comes from their own GitHub pages, so check those before you choose.

## Quick picks

- **You want the most established project:** OpenChatCut
- **You want a permissive licence and an easy install:** WeftCut
- **You want to stay in the terminal:** MakeMyClip or Kinocut
- **You want chat inside the editor, an MIT licence, and a fully local option:** OpenCardboard

## OpenChatCut

[OpenChatCut](https://github.com/0xsline/OpenChatCut) is the biggest project here, with about 3,900 GitHub stars. It has a built-in agent, and Codex or Claude Code can also control it over MCP, the standard way for AI agents to use outside tools.

- **Licence:** AGPL-3.0 or later. Read it carefully if you plan to build a product on top.
- **Runs on:** Mac, Windows and Linux, or in Docker
- **Worth knowing:** the project calls its installers early builds, and the Mac ones aren't signed yet. There is also a separate paid Pro edition.

## WeftCut

[WeftCut](https://github.com/WeftCut/WeftCut) is a desktop editor made to be controlled by an agent you already use. It doesn't include an AI model.

- **Licence:** MIT for the code
- **Runs on:** Windows, Linux and Apple Silicon Macs. On a Mac you can install it with Homebrew.
- **Worth knowing:** it hasn't reached version 1.0, so features may change.

## MakeMyClip Editor

[MakeMyClip](https://github.com/MakeMyClip/editor) is a command-line tool with a small browser interface. Claude Code, Cursor or Codex does the thinking, and the tool does the cutting. It needs no account and no API key of its own.

- **Licence:** MIT
- **Runs on:** anything that can install its npm package
- **Worth knowing:** its authors say it isn't a full desktop editor, and isn't tuned for videos over 30 minutes.

## Kinocut

[Kinocut](https://github.com/KyaniteLabs/kinocut) is an MCP server for editing video, with a command-line tool. It fits automated pipelines better than hands-on editing.

- **Licence:** Apache-2.0
- **Runs on:** Python 3.11 or newer, with ffmpeg installed
- **Worth knowing:** its page doesn't describe a timeline you can edit by hand.

## SynthCut

[SynthCut](https://github.com/relo-video/synthcut) is a desktop editor designed for agents first. It can also search your footage by what's in the picture.

- **Licence:** GPL-3.0 or later. Its motion graphics use Remotion, which has its own licence terms for larger companies.
- **Runs on:** Windows has an installer. On Mac and Linux you run it from source.
- **Worth knowing:** it's a small project, with about 50 stars.

## OpenCardboard

[OpenCardboard](/opencardboard) is mine. You type "cut out the pauses" or "add captions", and the change lands on a normal timeline that you can adjust or undo.

- **Licence:** MIT
- **Runs on:** Apple Silicon Macs have a [download](https://github.com/rakesh0x/OpenCardboard/releases). On other computers you run it from source.
- **AI:** use Anthropic, OpenAI or Google with your own key, or run the model on your own computer with Ollama. Agents like Claude Code can connect over MCP.
- **Privacy:** video files stay on your computer. If you choose a cloud model, it gets text such as your transcript, and sometimes single frames.
- **Worth knowing:** it's early, at version 0.1. The Mac app isn't notarised by Apple, so macOS warns you the first time you open it.

## When Cardboard is the better choice

Pay for Cardboard if you want to work in the browser, don't want to deal with API keys, or need a company to email when something breaks. Free projects, mine included, ask for more patience.

If I got something wrong about one of these tools, [tell me](/contact) and I'll fix it.
