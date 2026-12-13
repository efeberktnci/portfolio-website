---
name: "Synced"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["rsync"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "An rsync daemon offers an anonymous \"public\" module — list it and copy the flag."
tags: ["linux", "rsync"]
techniques: ["Enumerating rsync modules", "Anonymous rsync access", "Copying remote files with rsync"]
---

Synced runs an **rsync daemon** on `873/tcp`. Asking it for its modules reveals `public`, described as an anonymous share, and the flag sits inside.

**What it teaches:** how rsync's daemon mode publishes named modules, and how to list and pull files without credentials — the same pattern as anonymous FTP or SMB, on a less familiar protocol.

**The fix:** require authentication for every module (`auth users` + `secrets file`) and restrict which hosts may connect.
