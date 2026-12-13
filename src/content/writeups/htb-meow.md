---
title: "Meow"
description: "Telnet left open with a passwordless root account: scan, connect, read the flag."
machine: "meow"
pubDate: "2026-11-06"
tags: ["linux", "telnet"]
references:
  - title: "Meow"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Meow/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-meow/01-completion-proof.png)

## Flag retrieval

![Flag retrieval terminal](../../assets/imported/htb-meow/02-flag-retrieval.png)

## What I did

1. Scanned the authorized target to identify its reachable service.
2. Found Telnet exposed on port `23/tcp`.
3. Connected to the intentionally vulnerable lab service using the credentials indicated by the exercise.
4. Listed the root home directory and read the flag file to complete the machine.

The flag value is intentionally omitted from this write-up.
