---
name: "Fawn"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["ftp"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Anonymous FTP on vsFTPd 3.0.3 hands out the flag file to anyone who asks."
tags: ["linux", "ftp"]
techniques: ["Service and version detection", "Anonymous FTP login", "Downloading files with get"]
---

Fawn runs **vsFTPd 3.0.3** on `21/tcp` with **anonymous login** enabled, and the flag sits in the share's root.

**What it teaches:** how to read version information from a scan, how FTP sessions work (`ls`, `get`, `bye`), and why anonymous access is a finding on its own — any file in that directory is public.

**The fix:** turn off anonymous FTP, or better, replace FTP with SFTP.
