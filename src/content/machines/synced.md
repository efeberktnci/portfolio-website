---
name: "Synced"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["rsync"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "An rsync daemon with an anonymous \"public\" module."
tags: ["linux", "rsync"]
techniques: ["Enumerating rsync modules", "Anonymous rsync access", "Copying remote files with rsync"]
---

I only knew rsync as a way to copy files; this is where I learned it can run as a server too. `rsync --list-only rsync://<target-ip>/` listed the modules without a username, and a `public` module described as an anonymous share came up.

Before downloading anything I looked inside, and `flag.txt` sat at the root. Then one command copied it to my directory and `cat` read it. Listing first and pulling second is a small habit I picked up here.
