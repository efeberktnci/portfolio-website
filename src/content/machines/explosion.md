---
name: "Explosion"
platform: "hackthebox"
os: "windows"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["xfreerdp"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "RDP on a Windows host where Administrator has a blank password."
tags: ["windows", "rdp"]
techniques: ["Identifying RDP on 3389/tcp", "Connecting with xfreerdp", "Testing default/blank credentials"]
---

Explosion is a **Windows** machine with **Remote Desktop** on `3389/tcp`. The `Administrator` account logs in with an empty password, which gives a full desktop.

**What it teaches:** recognising remote-administration services during recon and connecting to RDP from Linux with `xfreerdp`. It also shows how much access one misconfigured admin account gives away.

**The fix:** strong passwords, Network Level Authentication, and never exposing RDP directly — put it behind a VPN or gateway.
