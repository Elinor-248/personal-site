---
title: "NoteLink: A Note-Taking Experience That Captures Your Thinking"
summary: "A desktop app that links PDF highlights with an infinite whiteboard (Electron + tldraw)"
tag: "工具"
status: "進行中"
image: "/images/projects/NoteLink/cover.png"
pubDate: 2026-07-29
slug: "NoteLink-en"
---

## Background


As a graduate student, I read a large number of research papers and case studies in PDF format every day. Most note-taking tools let you highlight text and add annotations, but they all seem to miss one feature I rely on the most: **capturing the relationships between ideas.**


When I read, I naturally connect concepts with lines and write down _why_ they are related—whether it's how one theory extends another or why two ideas complement each other. Existing note-taking tools don't support this workflow very well, so I often end up opening another document, copying highlighted text, and manually organizing my thoughts. Besides being repetitive, all that copy-and-paste interrupts the actual thinking process.


## The Problem


This became even more apparent in the age of AI.


Even if I give an AI the exact same paper, it still doesn't know **how I interpreted it, which ideas I considered important, or how I connected different concepts together.** As a result, I often spend extra time providing context and correcting the AI's output before it reflects my understanding.


That led me to a simple question:


**What if notes could capture not only information, but also the reasoning behind it?**


That's why I started building **NoteLink**.


## Features


NoteLink is a desktop application built with Electron. The interface consists of a PDF reader on the left and an infinite canvas powered by tldraw on the right.


The workflow is intentionally simple:

- Highlight text in a PDF, and it instantly becomes a card on the canvas.
- Freely connect, group, and organize cards to visualize relationships between ideas.
- Add images and hand-drawn sketches to better express concepts that are easier to understand visually.

I'm also experimenting with exporting the canvas as a Markdown file. Instead of only preserving the content of each card, the exported file also records the connections between cards and the reasoning behind those connections. My goal is to create a note format that AI can understand more naturally—one that reflects not just information, but an individual's knowledge structure.


## What's Next


NoteLink is still under active development. Going forward, I'll continue refining the user experience and exploring whether this approach—capturing **how we think**, rather than just **what we read**—can help AI better understand and work with our personal knowledge.

