---
title: "CyberScanner — Flask port scanner"
description: "A web-based multi-threaded TCP port scanner: Python sockets and threading on the backend, a Flask UI, DNS resolution for hostnames, and every scan logged to MySQL for later review."
category: "security-tool"
status: "completed"
pubDate: 2026-03-11
order: 5
stack: ["Python", "Flask", "MySQL", "JavaScript", "Bootstrap"]
tags: ["python", "networking", "scanning"]
cover: "../../assets/projects/covers/net-scanner.png"
coverAlt: "CyberScanner after scanning a local test container: ports 21, 22 and 80 are open"
---

## What it is

A port scanner you use from the browser. You enter an address, it finds out which of the first 1,024 TCP ports are open and it saves the result. It is one of my first security tools, written to understand what a connect scan actually does before relying on Nmap for it.

## How a scan works

1. The Flask page receives an IP address or a name such as `scanme.nmap.org`.
2. A name is resolved to an IPv4 address through DNS.
3. The scanner starts one thread per port, from 1 to 1024. Each thread tries a normal TCP connection and waits at most half a second.
4. If the connection succeeds, the port is open and goes on the list.
5. The address, the open ports and the time are saved to MySQL, and the page shows the result.

Because the ports are tried at the same time instead of one after another, the full range takes seconds.

## What it is built with

| Part | Technology |
|---|---|
| Page | HTML, Bootstrap 5 and a "Matrix" background drawn with the Canvas API |
| Server | Python and Flask |
| Scanning | Python's `socket` and `threading` modules |
| History | One MySQL table: address, open ports, date |

## The scan history table

```sql
CREATE TABLE scans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ip_address VARCHAR(100) NOT NULL,
    open_ports VARCHAR(255) NOT NULL,
    scan_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

The result is written with a parameterised query, so the address cannot change the SQL. An address that cannot be resolved gives an error message instead of a scan.

## Run it

It needs Python and a local MySQL, for example from XAMPP. After creating the table above:

```bash
python -m pip install flask mysql-connector-python
python app.py
```

The page is then at `http://127.0.0.1:5000`. `scanme.nmap.org` is a host whose owners allow test scans.

## Current limits

- It only does a TCP connect scan of ports 1 to 1024. There is no UDP and it does not identify the service behind a port.
- A port that takes longer than half a second to answer is counted as closed.
- A scan with no open ports is not saved.

It is meant for your own systems, or ones you have permission to test. The screenshot above shows a scan of a test container on my own computer.
