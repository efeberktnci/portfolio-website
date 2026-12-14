---
name: "Crocodile"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-11"
rootOwned: true
techniques: ["Anonymous FTP access", "Retrieving files with credentials", "Web directory enumeration", "Reusing leaked credentials on a login page"]
tools: ["nmap", "ftp", "gobuster"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A user list from anonymous FTP and a login page found with Gobuster."
tags: ["linux", "nmap", "ftp", "authentication", "web-enumeration"]
---

This one needed me to connect two services, and I liked that. The scan showed FTP (`vsftpd 3.0.3`) and Apache, and nmap flagged anonymous FTP. Fawn had taught me to look there first, so I did, and pulled down `allowed.userlist` and `allowed.userlist.passwd`.

But there was nowhere to use them yet. Running Gobuster with `-x php` turned up `login.php`. The list had an `admin` account, and its password got me in. Neither service was enough on its own; the path only appeared once I put the two side by side.
