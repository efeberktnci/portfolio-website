---
title: "Preignition"
description: "Directory brute-forcing an nginx site uncovers an admin panel with default credentials."
machine: "preignition"
pubDate: "2026-11-06"
tags: ["linux", "web-enumeration", "http"]
references:
  - title: "Preignition"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Preignition/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-preignition/01-completion-proof.png)

## Flag retrieval

![Flag displayed in the web page](../../assets/imported/htb-preignition/02-flag-retrieval.png)

## What I did

1. Connected to the target from Pwnbox and identified an HTTP service on `80/tcp`, served by `nginx 1.14.2`.
2. Enumerated web paths with `gobuster dir`, using the target URL and the local `/usr/share/wordlists/dirb/common.txt` wordlist.
3. Found `/admin.php` with HTTP status `200`. The chosen wordlist found the PHP page without adding a separate file-extension option.
4. Opened the discovered page in a browser and signed in to the Admin Console.
5. Read the flag displayed on the resulting page and submitted it to complete the lab.

The flag value is not transcribed in this write-up.
