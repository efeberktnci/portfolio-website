---
name: "Explosion"
platform: "hackthebox"
os: "windows"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["xfreerdp"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "RDP open, Administrator with an empty password."
tags: ["windows", "rdp"]
techniques: ["Identifying RDP on 3389/tcp", "Connecting with xfreerdp", "Testing default/blank credentials"]
---

RDP was open on `3389/tcp`. I tried `xfreerdp /v:<target-ip> /u:Administrator` and left the password blank.

It dropped me straight onto a Windows desktop. Seeing a desktop instead of a shell was odd but kind of fun; the flag was in a `flag` file on the desktop. An admin account open to remote desktop with an empty password is one of the scarier mistakes on this list, in my opinion.
