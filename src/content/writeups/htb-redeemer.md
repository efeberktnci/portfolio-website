---
title: "Redeemer"
description: "An unauthenticated Redis server on 6379/tcp — connect, select the database, read the key."
machine: "redeemer"
pubDate: "2026-11-06"
tags: ["linux", "nmap", "redis"]
references:
  - title: "Redeemer"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Redeemer/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-redeemer/01-completion-proof.png)

## Flag retrieval

![Flag retrieval in Redis](../../assets/imported/htb-redeemer/02-flag-retrieval.png)

## What I did

1. Scanned the full TCP port range from Pwnbox with `nmap -p- <target-ip>` and found Redis on `6379/tcp`.
2. Connected to the service with `redis-cli -h <target-ip> -p 6379`.
3. Checked Redis information and saw `db0:keys=4` in the keyspace section. This showed that database 0 contained four keys, so I selected it with `SELECT 0`.
4. Used `KEYS *` to list those four keys, including `flag`.
5. Read the value with `GET flag` and submitted it to complete the lab.

The flag value is intentionally omitted from this write-up.
