---
title: "Segmented school network in Packet Tracer"
description: "Network Technologies final project: a segmented network with four subnets, multiple routers, a central server for DHCP, DNS and HTTP, and connectivity and routing verification."
category: "networking"
status: "completed"
pubDate: 2026-05-21
order: 7
repo: "https://github.com/efeberktnci/school-network-design"
stack: ["Cisco Packet Tracer", "Subnetting", "DHCP", "DNS", "RIPv2", "Routing"]
tags: ["networking", "cisco"]
cover: "../../assets/projects/covers/school-network-design.png"
coverAlt: "Packet Tracer topology with every device and interface address"
screenshots:
  - src: "../../assets/projects/company-network/test-principal-office.jpg"
    alt: "PC31 command prompt with a DHCP address and three successful pings"
    caption: "Principal's Office: address from DHCP, then the server, school.local and Classroom 1 all answer"
  - src: "../../assets/projects/company-network/test-web-page.jpg"
    alt: "PC1 browser showing the page at school.local"
    caption: "Classroom 1 opens http://school.local through DNS and HTTP"
---

## What it is

The final project of my Network Technologies course: the network of a small school, designed and tested in Cisco Packet Tracer. Each area is a separate network, so traffic between them has to pass through a router.

## The design

| Area | Network | Computers |
|---|---|---|
| Classroom 1 | 192.168.69.0/26 | 10 |
| Classroom 2 | 192.168.69.64/26 | 10 |
| Laboratory | 192.168.69.128/26 | 15 |
| Principal's Office | 192.168.69.192/27 | 1 |
| Server | 192.168.69.224/27 | |

- **Routers:** each area has its own router and switch. The four routers connect to a central router over serial links, and all five learn the routes from each other with RIPv2.
- **Addresses:** one server gives every area its addresses through DHCP. The routers pass the requests on to it with `ip helper-address`.
- **Name and web page:** the same server runs DNS and HTTP, so `http://school.local` opens inside the network.

## Three mistakes I found later

The version I handed in had three mistakes. I corrected them in a second file and kept the original next to it:

| Mistake | Correction |
|---|---|
| The server and the Principal's Office used the same network | Split into two /27 networks |
| Both ends of one router link had the same address | The central router's end changed to 192.168.75.1 |
| DNS was switched off | Switched on, with a record for `school.local` |

## Devices

| Device | Number |
|---|---|
| Cisco 2911 router | 5: one per area and one central router |
| Cisco 2960 switch | 4, one per area |
| Server for DHCP, DNS and HTTP | 1 |
| Computers | 36: 10 + 10 in the classrooms, 15 in the laboratory, 1 in the office |

The routers are linked with /30 networks from 192.168.72.0 to 192.168.75.0, each holding exactly two addresses. RIPv2 runs with automatic summarisation switched off, so the smaller /26 and /27 networks are advertised correctly.

## Tests of the corrected network

- The computer in the Principal's Office gets its address from the DHCP server.
- From there, `ping` reaches the server, `school.local` and the Classroom 1 router with no loss.
- A computer in Classroom 1 gets its address, reaches the Principal's Office and opens `http://school.local`.

I did not test Classroom 2 and the laboratory one by one in the corrected file.

The repository has both Packet Tracer files and the [report (PDF)](https://efeberktnci.github.io/school-network-design/report/network-design-report.pdf) I handed in, which describes the original version.
