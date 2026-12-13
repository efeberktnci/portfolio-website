---
title: "Dancing"
description: "A Windows host with an SMB share that allows null sessions — list shares, walk in, take the file."
machine: "dancing"
pubDate: "2026-11-06"
tags: ["windows", "smb"]
references:
  - title: "Dancing"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Dancing/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-dancing/01-completion-proof.png)

## Flag retrieval

![Flag retrieval on Pwnbox](../../assets/imported/htb-dancing/02-flag-retrieval.png)

## What I did

1. Connected to the Dancing target from Pwnbox and used `smbclient -L <target-ip>` to list its SMB shares.
2. Found four shares: `ADMIN$`, `C$`, `IPC$`, and `WorkShares`. The first two returned access denied; `IPC$` did not provide a browsable file listing.
3. Connected to the accessible file share with `smbclient //<target-ip>/WorkShares -N`.
4. Listed the share and found the `Amy.J` and `James.P` directories. Opened `James.P` and found `flag.txt`.
5. Downloaded the file with SMB client's `get` command, opened the local copy, and submitted the flag to complete the lab.

The flag value is intentionally omitted from this write-up.
