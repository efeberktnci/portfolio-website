---
name: "Fawn"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["ftp"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "An FTP server open to anonymous login, with the flag waiting inside."
tags: ["linux", "ftp"]
techniques: ["Service and version detection", "Anonymous FTP login", "Downloading files with get"]
---

The scan showed `vsFTPd 3.0.3` on `21/tcp`. I tried logging in to FTP as `anonymous` and it let me in.

`ls` showed a single file, `flag.txt`; I pulled it with `get flag.txt` and opened it. Short box, but this is where I made a mental note to always try anonymous FTP. It paid off later on Crocodile and Funnel.
