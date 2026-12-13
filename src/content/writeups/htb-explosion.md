---
title: "Explosion"
description: "RDP on a Windows host where Administrator has a blank password."
machine: "explosion"
pubDate: "2026-11-06"
tags: ["windows", "rdp"]
references:
  - title: "Explosion"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Explosion/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-explosion/01-completion-proof.png)

## Flag retrieval

![Flag opened on the remote desktop](../../assets/imported/htb-explosion/02-flag-retrieval.png)

## What I did

1. Connected to the Starting Point target from Pwnbox and identified the Remote Desktop service on `3389/tcp`.
2. Used `xfreerdp /v:<target-ip> /u:Administrator` to start an RDP session. The `/v:` option specifies the target host and `/u:` supplies the Windows username.
3. Left the password blank and reached the target's Windows desktop.
4. Opened the `flag` text file on the desktop and submitted its value to complete the lab.

The flag value is not transcribed in this write-up.
