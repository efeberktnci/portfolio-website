---
title: "Cybersecurity learning portfolio (GitHub)"
description: "The repository behind most of this site: structured write-ups from Hack The Box, TryHackMe, PortSwigger and LetsDefend, SOC notes, a Juice Shop threat model and reporting templates."
category: "open-source"
status: "active"
pubDate: 2026-05-10
updatedDate: 2026-11-22
order: 4
repo: "https://github.com/efeberktnci/cybersecurity-portfolio"
stack: ["Markdown", "GitHub Actions"]
tags: ["writeups", "documentation"]
cover: "../../assets/projects/covers/cybersecurity-portfolio.png"
coverAlt: "Opening of the repository README on GitHub"
---

## What it is

Everything I learn in labs ends up here first. The repository holds my write-ups, SOC notes, a threat model and the templates I write them with. The write-ups on this site are imported from it.

## What is inside

| Section | Content |
|---|---|
| Hack The Box | Starting Point machines, tiers 0 and 1 |
| PortSwigger Academy | Labs on path traversal, access control, authentication, SSRF, file upload, command injection, SQL injection and CSRF |
| LetsDefend | SOC fundamentals: roles, responsibilities and how analysts use a SIEM |
| TryHackMe | Notes from the learning paths, such as Nmap and cryptography basics |
| Threat model | A review of OWASP Juice Shop, also on this site as [a research article](/research/juice-shop-threat-model/) |
| Templates | One for a finding, one for a short lab report |

## How I write one up

1. The steps, so that someone else can repeat them.
2. Screenshots as evidence.
3. Why each step works, not only the command.
4. How the weakness would be fixed.

Flags, passwords, tokens and personal IP addresses are removed before anything is published.

## How much is in it

| Platform | Write-ups |
|---|---|
| Hack The Box | 15 Starting Point machines: 8 in tier 0, 7 in tier 1 |
| TryHackMe | 30 rooms from Pre Security and 20 from Cyber Security 101 |
| PortSwigger Academy | 14 labs and a page of notes on access control |
| LetsDefend | 4 SOC Fundamentals lessons |

Each platform has its own index page, so a write-up is easy to find.

## What runs by itself

A GitHub Actions workflow keeps the list of featured write-ups and the "last update" badge on the front page current, so I only have to add the write-up.

Every lab here is a legal training environment. Nothing in the repository was tested on a real system without permission.
