---
name: "Crocodile"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-11"
rootOwned: true
techniques: ["Anonymous FTP access", "Retrieving files with credentials", "Web directory enumeration", "Reusing leaked credentials on a login page"]
tools: ["nmap", "ftp", "gobuster"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Anonymous FTP leaks a username and password list that opens a web login found by enumeration."
tags: ["linux", "nmap", "ftp", "authentication", "web-enumeration"]
---

Crocodile chains two services. **Anonymous FTP** exposes files containing usernames and passwords; **web enumeration** finds a login page on the Apache site; the leaked credentials open it.

**What it teaches:** that findings rarely live alone — you collect information from one service and use it against another.

**The fix:** no anonymous FTP, never store credentials in shared files, and enforce unique strong passwords.
