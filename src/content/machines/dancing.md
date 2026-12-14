---
name: "Dancing"
platform: "hackthebox"
os: "windows"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["smbclient"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "An SMB share that lets you in without a password, with user folders inside."
tags: ["windows", "smb"]
techniques: ["Listing SMB shares with smbclient", "Null-session access to a share", "Downloading files over SMB"]
---

My first look at a Windows box over SMB. `smbclient -L` listed four shares: `ADMIN$`, `C$`, `IPC$` and `WorkShares`. The first two denied access and `IPC$` had nothing to browse.

I connected to `WorkShares` with `-N`, no password, and found `Amy.J` and `James.P` folders. It felt a bit strange, like opening someone else's folder; `flag.txt` was inside `James.P` and I pulled it with `get`.
