---
name: "Meow"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["telnet"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Telnet left open with a passwordless root account: scan, connect, read the flag."
tags: ["linux", "telnet"]
techniques: ["Port scanning with Nmap", "Recognising Telnet on 23/tcp", "Logging in with a blank root password"]
---

Meow is the very first Starting Point machine. A single service is exposed — **Telnet** on `23/tcp` — and the `root` account accepts an empty password.

**What it teaches:** basic recon (find what is listening), then the most common real-world mistake there is: a remote-login service with default or blank credentials. Telnet also sends everything, passwords included, in clear text.

**The fix:** disable Telnet entirely, use SSH with key-based auth, and never ship accounts with blank passwords.
