---
title: "How I Built a Video Editor That AI Agents Can Control"
description: "The design behind OpenCardboard: every edit is a small, reversible operation, and the chat, the timeline and outside agents all use the same path."
date: 2026-12-30
---

[OpenCardboard](/opencardboard) is an open-source video editor you can talk to. You type "cut out the pauses", and the cuts appear on a timeline. You can also connect Claude Code or Cursor and let it edit the same project.

The hard part isn't getting a model to suggest an edit. It's making sure a wrong edit can't wreck your project. These are the decisions that helped.

## The AI never touches the project directly

The timeline changes in only one way: through a small set of operations. Here are some of them:

```ts
item.split
item.trim
item.move
item.setSpeed
effect.add
batch
```

Each one is checked against a schema before it runs. If a model sends a clip that doesn't exist or a negative length, it gets an error back and the project stays as it was.

Dragging a clip with the mouse uses the same operations. So there's one set of rules, however the edit was made.

## Every edit knows how to undo itself

When an operation runs, the editor also works out its opposite and saves both. Undo plays back the opposites.

This matters more with AI than without it. "Remove the pauses" might make dozens of cuts. They are saved as one group, so a single undo brings everything back. You can try a vague request without worrying about it.

## One set of tools for every agent

The built-in chat and outside agents share about 40 tools. They have plain names like `getTranscript`, `removeSilences`, `addCaptions` and `beatSync`.

Outside agents connect through MCP, a standard way for AI agents to use tools. Because the tools are shared, a fix for the chat is also a fix for Claude Code.

I prefer tools that match what a person would ask for. A model could remove pauses by making many small cuts, but then it has to do a lot of timing arithmetic. With `removeSilences`, ordinary code does the arithmetic and the model only decides when to use it.

## Let the agent look at its work

An agent that can't see the video is guessing. So there's a `captureFrame` tool that returns a picture of the current edit. The agent can add a title, look at it, and move it if it covers someone's face.

## A local server still needs a lock

The MCP server only listens on your own computer. That sounds safe, but a web page you visit can try to send requests to local ports too. So the server:

- is off until you turn it on
- needs a secret token with every request
- rejects requests that come from other websites

## What stays on your computer

Video files are never uploaded. Speech is transcribed on your machine with whisper.cpp, and ffmpeg does the exporting.

The chat does need a model. With Ollama, that runs locally too. With a cloud model, it receives text such as your transcript, and single frames when it asks for them.

## What I'd tell someone building this

Build the undo system before the AI. Once every change is small, checked and reversible, adding an agent is mostly a matter of describing your tools well. Without that, every model mistake becomes a damaged project.

The code is on [GitHub](https://github.com/rakesh0x/OpenCardboard) under the MIT licence. The operations are in `packages/schema` and `packages/editor-core`, and the tools are in `packages/tools`.
