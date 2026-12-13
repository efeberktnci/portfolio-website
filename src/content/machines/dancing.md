---
name: "Dancing"
platform: "hackthebox"
os: "windows"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["smbclient"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A Windows host with an SMB share that allows null sessions — list shares, walk in, take the file."
tags: ["windows", "smb"]
techniques: ["Listing SMB shares with smbclient", "Null-session access to a share", "Downloading files over SMB"]
---

Dancing is a **Windows** machine exposing **SMB**. Listing shares reveals `ADMIN$`, `C$`, `IPC$` and a custom `WorkShares` share — and that last one opens without any credentials.

**What it teaches:** SMB enumeration with `smbclient`, the difference between administrative shares and user-created ones, and how a careless share permission leaks user folders.

**The fix:** remove guest/anonymous access from shares and grant permissions per user or group.
