---
name: "Funnel"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-17"
rootOwned: true
tools: ["nmap", "ftp", "ssh", "psql"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A password policy left on FTP, SSH, and PostgreSQL reached through a tunnel."
tags: ["linux", "nmap", "ftp", "postgresql", "authentication"]
techniques: ["Anonymous FTP enumeration", "Password spraying a default password", "SSH access", "Local port forwarding", "PostgreSQL enumeration"]
---

One of the longest chains in Starting Point, and every step unlocked the next. Anonymous FTP had a `mail_backup` folder with a welcome email and `password_policy.pdf`. The email gave me five usernames, the PDF a default password for new users.

I sprayed that password against SSH with Hydra to see if anyone still used it; `christine` hadn't changed it. Once in, `ss -tl` showed PostgreSQL listening only on `127.0.0.1`. This was the first time I really built an SSH tunnel (`ssh -L 1234:127.0.0.1:5432`) and connected with `psql` from my own machine. The flag was in the `flag` table of the `secrets` database. Watching the tunnel come up and the connection go through was the most satisfying moment on this box.
