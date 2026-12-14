---
name: "Preignition"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["gobuster"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "An admin panel found with directory brute-forcing."
tags: ["linux", "web-enumeration", "http"]
techniques: ["Web directory enumeration with Gobuster", "Finding a hidden admin.php", "Default credential login"]
---

`nginx 1.14.2` was running on `80/tcp`, but the front page had nothing useful. This was the first time I ran `gobuster dir`, with the `dirb/common.txt` list.

`/admin.php` came back `200`. It opened an Admin Console login, and after signing in the flag was on screen. Finding a page you can't see just by throwing a wordlist at the server changed how I look at websites a little; I used Gobuster again on Crocodile and Three.
