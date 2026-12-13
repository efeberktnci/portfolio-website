---
name: "Funnel"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-17"
rootOwned: true
tools: ["nmap", "ftp", "ssh", "psql"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Anonymous FTP leaks a default-password policy, SSH works with it, and a local tunnel exposes PostgreSQL."
tags: ["linux", "nmap", "ftp", "postgresql", "authentication"]
techniques: ["Anonymous FTP enumeration", "Password spraying a default password", "SSH access", "Local port forwarding", "PostgreSQL enumeration"]
---

Funnel starts with **anonymous FTP** holding an internal email and a password-policy PDF that reveals the default password. One user never changed it, which gives **SSH** access. On the box, **PostgreSQL** listens only on localhost, so an **SSH local port forward** brings it to the attacker machine.

**What it teaches:** credential hygiene failures, and tunnelling — reaching services that are only exposed internally.

**The fix:** force password changes on first login, keep internal documents off anonymous shares, and require database authentication even on localhost.
