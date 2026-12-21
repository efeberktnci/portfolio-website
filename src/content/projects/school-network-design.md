---
title: "Segmented school network in Packet Tracer"
description: "Network Technologies final project: a segmented network with four subnets, multiple routers, a central server for DHCP, DNS and HTTP, and connectivity and routing verification."
category: "networking"
status: "completed"
pubDate: 2026-05-21
order: 7
repo: "https://github.com/efeberktnci/school-network-design"
cover: "../../assets/projects/company-network/network-diagram.jpg"
coverAlt: "Network diagram: four segments around a central router and server"
stack: ["Cisco Packet Tracer", "Subnetting", "DHCP", "DNS", "RIPv2", "Routing"]
tags: ["networking", "cisco"]
screenshots:
  - src: "../../assets/projects/company-network/test-principal-office.jpg"
    alt: "PC31 command prompt with a DHCP address and three successful pings"
    caption: "Principal's Office: address from DHCP, then the server, school.local and Classroom 1 all answer"
  - src: "../../assets/projects/company-network/test-web-page.jpg"
    alt: "PC1 browser showing the page at school.local"
    caption: "Classroom 1 opens http://school.local through DNS and HTTP"
---

## Design

Four segments — Classroom 1, Classroom 2, Laboratory and the Principal's Office — each in its own private subnet behind its own router, joined by a central router. A dedicated server provides DHCP, DNS and HTTP. The routers exchange routes with RIPv2.

## Verification

Inter-subnet reachability tested with `ping`, routing checked with verification commands, and everything documented in a PDF report alongside the Packet Tracer file. The submitted version had three mistakes; the repository lists them and includes a corrected, retested file.
