---
title: "Cyber Kill Chain SOC lab"
description: "An isolated SOC lab that walks the Cyber Kill Chain phase by phase: controlled attack from Kali, Sysmon and Windows telemetry, Wazuh detection, analyst investigation and a formal incident report."
category: "monitoring"
status: "active"
pubDate: 2026-07-06
updatedDate: 2026-07-13
order: 1
featured: true
repo: "https://github.com/efeberktnci/cyber-kill-chain-lab"
cover: "../../assets/projects/kill-chain-lab/05-wazuh-alert-list-port-scan-detected.png"
coverAlt: "Wazuh alert list showing the port-scan detection rule firing"
stack: ["Wazuh", "Sysmon", "Windows 10", "Kali Linux", "Ubuntu", "MITRE ATT&CK"]
tags: ["soc", "wazuh", "siem", "detection", "blue-team"]
---

## What it is

A three-VM lab — Kali (attacker), Windows 10 with Sysmon (victim) and Ubuntu running Wazuh (SIEM) — used to connect each attack step to the telemetry it leaves behind. Every scenario ends in a detection, an investigation and an incident report mapped to MITRE ATT&CK and the Cyber Kill Chain.

## Status

- **Baseline:** done. Wazuh agent health, Sysmon Event ID 1 ingestion, host-only network paths and time sync are validated with screenshot evidence and a SHA-256 evidence inventory.
- **Phase 1 — Reconnaissance:** done. An Nmap scan is detected through Windows Firewall drop logging, ingested into Wazuh and correlated by a custom rule (`rule.id:100101`). Full case study: [Detecting an Nmap reconnaissance scan with Windows Firewall logs and Wazuh](/research/kill-chain-phase-1-recon-detection/).
- **Phases 2–9:** planned — execution, credential access, persistence, privilege escalation, defense evasion, lateral movement, collection, exfiltration.

## Why it matters to me

It forces the defender's view of every technique I practise on the offensive side: what did the attack actually log, and would an analyst notice?
