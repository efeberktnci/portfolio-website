---
name: "Preignition"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["gobuster"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Directory brute-forcing an nginx site uncovers an admin panel with default credentials."
tags: ["linux", "web-enumeration", "http"]
techniques: ["Web directory enumeration with Gobuster", "Finding a hidden admin.php", "Default credential login"]
---

Preignition serves a default-looking **nginx 1.14.2** page on `80/tcp`. Brute-forcing paths with **Gobuster** finds `/admin.php`, an admin console that accepts default credentials.

**What it teaches:** that the visible website is rarely the whole website — hidden paths are found with wordlists, and admin panels are high-value targets.

**The fix:** don't expose admin interfaces publicly, change default credentials, and restrict admin paths by IP or authentication at the web-server level.
