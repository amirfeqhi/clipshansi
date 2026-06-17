# 🎲 ClipShansi (کلیپ‌شانسی)

A tiny, single-purpose web app for when you're bored: click one button, get a random YouTube video to watch right there on the page. No search, no scrolling, no decisions — just luck.

Interface is in **Farsi (Persian)**, built with plain HTML/CSS/JS, no frameworks.

> "کلیپ‌شانسی" loosely translates to "lucky clip" — press the button, let chance pick something for you.

---

## ✨ Features

- One button. One job.
- Pulls a genuinely random video from YouTube every time (mixes short, medium, and long videos).
- Plays directly in an embedded player on the page — no redirect to YouTube.
- Minimal, dark, RTL-friendly UI.
- API key never touches the browser — all YouTube API calls run through a Cloudflare Worker.

## 🧱 Tech stack

- **Frontend:** vanilla HTML, CSS, JavaScript — three separate files, no build step.
- **Backend:** a Cloudflare Worker that proxies randomized requests to the YouTube Data API v3 and keeps the API key secret.

## 📁 Project structure

```
clipshansi/
├── index.html      # markup
├── style.css       # styling
├── script.js       # frontend logic (calls the Worker)
└── README.md
```