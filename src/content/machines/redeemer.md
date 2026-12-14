---
name: "Redeemer"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["nmap", "redis-cli"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A Redis server with no authentication and four keys inside."
tags: ["linux", "nmap", "redis"]
techniques: ["Full TCP port scan", "Connecting with redis-cli", "Enumerating keyspaces and keys"]
---

My first time touching Redis. I scanned every port with `nmap -p-` and found Redis on `6379/tcp`. Connected with `redis-cli`, no password asked.

When I saw `db0:keys=4` in the `INFO` output I knew where to look. `SELECT 0` and `KEYS *` listed four keys, one of them `flag`, and `GET flag` read it. I liked opening up a service I didn't know by learning its commands as I went.
