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
stack: ["Wazuh", "Sysmon", "Windows 10", "Kali Linux", "Ubuntu", "MITRE ATT&CK"]
tags: ["soc", "wazuh", "siem", "detection", "blue-team"]
cover: "../../assets/projects/covers/cyber-kill-chain-lab.png"
coverAlt: "Wazuh event list where the custom rule 100101 reports a port scan"
screenshots:
  - src: "../../assets/projects/kill-chain-lab/baseline/01-wazuh-agent-active.png"
    alt: "Windows agent shown as active in the Wazuh dashboard"
    caption: "E-001 · The Windows agent is enrolled and active"
  - src: "../../assets/projects/kill-chain-lab/baseline/02-wazuh-server-network.png"
    alt: "Network interfaces and routes of the Wazuh server"
    caption: "E-002 · The Wazuh server's two network interfaces"
  - src: "../../assets/projects/kill-chain-lab/baseline/03-wazuh-server-version-time.png"
    alt: "Version and time settings of the Wazuh server"
    caption: "E-003 · Wazuh server version and time synchronisation"
  - src: "../../assets/projects/kill-chain-lab/baseline/04-wazuh-sysmon-event-id-1-ingested.png"
    alt: "Sysmon Event ID 1 record found in Wazuh"
    caption: "E-004 · Sysmon Event ID 1 reaches Wazuh"
  - src: "../../assets/projects/kill-chain-lab/baseline/05-windows-network-configuration.png"
    alt: "Network configuration of the Windows machine"
    caption: "E-005 · Network settings of the Windows machine"
  - src: "../../assets/projects/kill-chain-lab/baseline/06-windows-version-time.png"
    alt: "Windows version and time settings"
    caption: "E-006 · Windows version and time zone"
  - src: "../../assets/projects/kill-chain-lab/baseline/07-windows-sysmon-service-status.png"
    alt: "Sysmon64 service running"
    caption: "E-007 · Sysmon is running and starts automatically"
  - src: "../../assets/projects/kill-chain-lab/baseline/08-windows-sysmon-operational-event-id-1.png"
    alt: "Sysmon Event ID 1 in Event Viewer"
    caption: "E-008 · The Sysmon event on the Windows side"
  - src: "../../assets/projects/kill-chain-lab/baseline/09-kali-network-connectivity.png"
    alt: "Successful ping from Kali to Windows and Wazuh"
    caption: "E-009 · Kali reaches the other two machines"
  - src: "../../assets/projects/kill-chain-lab/baseline/10-kali-version-time.png"
    alt: "Kali version and time settings"
    caption: "E-010 · Kali version and time synchronisation"
---

## What it is

A home SOC lab where I play both sides. I run a controlled attack step, detect it in Wazuh, investigate it and write the incident report. Every scenario links the attack to the traces on the victim, the SIEM alert, the analyst investigation and a MITRE ATT&CK mapping.

| Area | Status | Notes |
|---|---|---|
| Project foundation | Done | Standards, templates and documentation are in place |
| Lab baseline | Done | Agent, network paths, Sysmon and Wazuh validated |
| Attack scenarios | 1 of 9 phases done | Phase 1 is published, phases 2–9 are planned |
| Evidence handling | Done | Screenshots follow a naming standard and have a SHA-256 inventory |

## Goals

- Build a repeatable SOC investigation workflow.
- Develop and validate detections with Windows, Sysmon and Wazuh data.
- Keep evidence that holds up, and write down the analyst's reasoning.
- Find the blind spots and turn them into new detections.

## The lab

| Role | System | Lab address | Job |
|---|---|---|---|
| Attacker | Kali Linux 2026.2 | `192.168.56.10` | Controlled attack |
| Victim | Windows 10 Pro with Sysmon and the Wazuh agent | `192.168.56.103` | Is attacked and records it |
| SIEM | Ubuntu 24.04 with Wazuh | `192.168.56.105` | Collection, alerts and investigation |

The machines run in VirtualBox, each with two networks:

- **NAT:** only for internet access, updates and packages.
- **Host-only:** for the attack and monitoring traffic, which keeps the lab closed to the outside.

### The path of the data

```text
Kali Linux
    | authorised attack
    v
Windows 10 (Windows Event Log + Sysmon)
    | Wazuh agent, encrypted connection
    v
Wazuh Manager -> Wazuh Indexer -> Wazuh Dashboard
                                        |
                                        v
                               Analyst investigation
```

## Before the attack: the baseline

In a lab that does not work, a missing alert proves nothing. So I validated the whole chain first:

- The Windows machine is enrolled in Wazuh and its agent is active (`v4.14.6`).
- Sysmon64 is installed, starts automatically and is running.
- Sysmon events were seen on Windows: process creation (1), file creation (11) and DNS queries (22).
- Event ID 1 can be searched in Wazuh.
- Kali reaches both Windows and Wazuh over the host-only network.
- All three machines agree on the time, which a timeline depends on.

The ten screenshots of these checks are at the end of the page; their SHA-256 hashes are [in the repository](https://github.com/efeberktnci/cyber-kill-chain-lab/blob/main/docs/lab-baseline-evidence.md).

## Phase 1: Reconnaissance

**Question:** does an Nmap scan from Kali leave traces on Windows, and can Wazuh turn them into an alert?

### The attack

```bash
nmap -Pn -sT -p 135,139,445,3389,22 192.168.56.103
```

- `-Pn` treats the target as online and goes straight to the scan.
- `-sT` tries full TCP connections, which leave a clear trace in the firewall.
- The ports are few and make sense on Windows: RPC, NetBIOS, SMB, Remote Desktop and SSH.

![The Nmap command in the Kali terminal](../../assets/imported/kill-chain-phase-1-recon-detection/01-attack-command-nmap-recon.png)

Nmap saw the target as up, but all five ports were filtered. The attacker found no service.

![Nmap result: all five ports filtered](../../assets/imported/kill-chain-phase-1-recon-detection/02-attack-result-nmap-recon.png)

### The problem: no alert

Sysmon and the default Wazuh rules did not clearly show the incoming scan. The attack had happened, but the defender had no story to tell.

### The fix: a new data source and a rule

1. I turned on Windows Firewall logging.
2. I added `pfirewall.log` to the Wazuh agent.
3. I wrote a decoder that reads its lines.
4. I wrote a rule that combines repeated blocks.

![Setting that shows Windows Firewall logging is on](../../assets/imported/kill-chain-phase-1-recon-detection/03-endpoint-firewall-logging-enabled.png)

| Layer | What is used | What it does |
|---|---|---|
| Data source | `pfirewall.log` | Records blocked connections on the victim itself |
| Decoder | `windows-firewall` | Separates source and destination address, port, protocol and action |
| Base rule | `4101` | Recognises a single block |
| Correlation rule | `100101` | Turns repeated blocks into a level 10 alert |
| Threshold | 5 events, 30 seconds, same source address | Keeps occasional blocks from raising an alert |

Before using the rule live, I checked with `wazuh-analysisd -t` that it loads and with `wazuh-logtest` that it reads sample lines correctly.

### Evidence on the victim

![Repeated DROP lines from the attacker's address](../../assets/imported/kill-chain-phase-1-recon-detection/04-endpoint-firewall-drop-evidence.png)

### The Wazuh alert

`PORT SCAN DETECTED: Multiple dropped firewall connections from 192.168.56.10 - Possible Nmap scan`

![Alerts raised by rule 100101 in Wazuh](../../assets/imported/kill-chain-phase-1-recon-detection/05-wazuh-alert-list-port-scan-detected.png)

![Details of the alert: attacker, victim, port and log file](../../assets/imported/kill-chain-phase-1-recon-detection/06-wazuh-event-details-port-scan-detected.png)

### Timeline

| Time (UTC+3) | Source | What happened |
|---|---|---|
| 16:59:56 | Firewall | First attempts on ports 135 and 445 blocked |
| 16:59:57 | Firewall | Repeated attempts from the same address |
| 16:59:58 | Firewall | Attempts on 135 and 139 continue |
| 17:00:35 – 17:03:30 | Wazuh | Rule `100101` fires repeatedly |
| 17:19 | Analyst | The attacker's alert selected and confirmed |

### Investigation

- **What did the attacker learn?** That the machine is up and that a firewall blocks the attempts. No service was reached.
- **What did the victim record?** The attacker's address, the ports tried and every block.
- **Was every alert an attack?** No. The rule also fired on background traffic from `192.168.56.1`. I had to check the source address and pick out the attacker's alert.

![The rule 100101 query in Wazuh, with alerts that have to be sorted](../../assets/imported/kill-chain-phase-1-recon-detection/07-analyst-query-port-scan-rule-100101.png)

### Result

| Question | Answer |
|---|---|
| Did the attack run? | Yes |
| Did the victim record it? | Yes |
| Did Wazuh alert by default? | No |
| Was the gap closed? | Yes, with a log source and a custom rule |
| Severity | Low: no code ran, no password was taken, the system stayed protected |
| MITRE ATT&CK | T1046, Network Service Discovery |
| Kill Chain | Reconnaissance |

**Lessons:**

1. A failed attack can still make a good SOC case, as long as it leaves a trace.
2. The default endpoint logs may not be enough to catch reconnaissance.
3. Writing a rule is not enough; it has to be tested against noise too.

**Next improvement:** limit the rule to the lab network or the target machine, to reduce background alerts.

All the documents: [case study](/research/kill-chain-phase-1-recon-detection/) · [incident report](https://github.com/efeberktnci/cyber-kill-chain-lab/blob/main/scenarios/01-reconnaissance/01-windows-firewall-wazuh/incident-report.md) · [commands used](https://github.com/efeberktnci/cyber-kill-chain-lab/blob/main/scenarios/01-reconnaissance/01-windows-firewall-wazuh/commands.md)

## All nine phases

Each phase gets one main scenario first. The other scenarios, planned for comparison, follow once every phase is finished.

| Phase | Planned scenarios | Status |
|---|---|---|
| 1. Reconnaissance | Windows Firewall; Suricata; EDR | **Main scenario done** |
| 2. Execution | Sysmon; PowerShell logging; EDR | Next |
| 3. Credential access | Windows logon records; Sysmon | Planned |
| 4. Persistence | Registry; scheduled task | Planned |
| 5. Privilege escalation | One detailed local privilege escalation case | Planned |
| 6. Defense evasion | Obfuscated PowerShell; tampering with Defender | Planned |
| 7. Discovery and lateral movement | Host discovery; remote access; movement in the network | Planned |
| 8. Collection | File staging; archiving | Planned |
| 9. Exfiltration | DNS and HTTP egress; network IDS; EDR | Planned |

The folders of the planned phases hold only plans for now.

## How each phase proceeds

Plan → run the attack → collect evidence → detect → investigate → map to ATT&CK → report → improve → review → publish.

Only validated detections and sanitised evidence are published. Observed facts and the analyst's assessment are written separately.

## What comes after

- **Final SOC report:** one timeline, detection coverage and conclusions for all phases.
- **Lessons learned:** blind spots, false alarms and a list of improvements.
- **New repositories:** separate topics such as Active Directory attacks, Suricata, Sigma, SOAR and threat intelligence.

## Where things are in the repository

| Folder | Content |
|---|---|
| [`docs/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/docs) | Architecture, network, setup and roadmap |
| [`scenarios/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/scenarios) | Case studies from attack to report |
| [`detections/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/detections) | Detection coverage by phase |
| [`diagrams/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/diagrams) | Telemetry flow and analyst workflow |
| [`reports/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/reports) | Phase summaries |
| [`templates/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/templates) | Templates for scenarios, evidence and incident reports |

## Why it matters to me

It forces the defender's view of every technique I practise on the offensive side: what did the attack actually log, and would an analyst notice?

All of the work is done in my own isolated lab.
