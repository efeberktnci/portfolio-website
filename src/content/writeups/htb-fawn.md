---
title: "Fawn"
description: "Anonymous FTP on vsFTPd 3.0.3 hands out the flag file to anyone who asks."
machine: "fawn"
pubDate: "2026-11-06"
tags: ["linux", "ftp"]
references:
  - title: "Fawn"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Fawn/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-fawn/01-completion-proof.png)

## Flag retrieval

![Flag retrieval terminal](../../assets/imported/htb-fawn/02-flag-retrieval.png)

## What I did

1. Connected to the Starting Point lab through Pwnbox and scanned the authorized target.
2. Identified FTP on port `21/tcp`, with the server reporting `vsFTPd 3.0.3`.
3. Connected to the target with the FTP client.
4. Listed the remote directory and downloaded `flag.txt` with `get flag.txt`.
5. Left the FTP client and opened the downloaded `flag.txt` file to complete the machine.

The flag value is intentionally omitted from this write-up.
