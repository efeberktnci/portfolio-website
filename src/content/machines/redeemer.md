---
name: "Redeemer"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["nmap", "redis-cli"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "An unauthenticated Redis server on 6379/tcp — connect, select the database, read the key."
tags: ["linux", "nmap", "redis"]
techniques: ["Full TCP port scan", "Connecting with redis-cli", "Enumerating keyspaces and keys"]
---

Redeemer runs a **Redis** in-memory database on `6379/tcp` with no authentication. Only a full port scan finds it, since 6379 is outside Nmap's default top ports.

**What it teaches:** why `-p-` matters, how to talk to Redis (`INFO`, `SELECT`, `KEYS *`, `GET`), and that "internal" data stores often end up reachable from the network.

**The fix:** bind Redis to localhost, require a password (`requirepass` / ACLs) and firewall the port.
