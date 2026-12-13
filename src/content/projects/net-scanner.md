---
title: "CyberScanner — Flask port scanner"
description: "A web-based multi-threaded TCP port scanner: Python sockets and threading on the backend, a Flask UI, DNS resolution for hostnames, and every scan logged to MySQL for later review."
category: "security-tool"
status: "completed"
pubDate: 2026-03-11
order: 5
repo: "https://github.com/efeberktnci/efeberk-net-scanner"
stack: ["Python", "Flask", "MySQL", "JavaScript", "Bootstrap"]
tags: ["python", "networking", "scanning"]
---

## What it does

- Scans ports 1–1024 concurrently with Python's `threading` and raw `socket` connects, so a full sweep finishes in seconds.
- Resolves hostnames (for example `scanme.nmap.org`) to IPv4 before scanning.
- Stores the target, open ports and timestamp of every scan in MySQL as a simple audit history.

One of my first security tools — written to understand what a connect scan actually does before relying on Nmap for it.
