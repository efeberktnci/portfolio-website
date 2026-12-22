---
title: "DigiMed: IT risk assessment and NIS2 audit"
description: "Final assignment for my IT Risk Management course: an 18-risk register, a 20-control NIS2 audit and a 12-month roadmap for a fictional healthcare company, delivered as a report and a board presentation."
category: "governance"
status: "completed"
pubDate: 2026-06-19
updatedDate: 2026-12-21
order: 3.5
repo: "https://github.com/efeberktnci/digimed-it-risk-assessment"
stack: ["ISO 31000", "ISO/IEC 27005", "NIS2", "GDPR", "ITIL 4", "NIST SP 800-61"]
tags: ["risk-management", "compliance", "blue-team"]
cover: "../../assets/projects/covers/digimed-it-risk-assessment.png"
coverAlt: "Board slide: risk heat map with 18 risks on a 5×5 matrix"
screenshots:
  - src: "../../assets/projects/digimed-risk/kri-dashboard.png"
    alt: "Slide listing ten key risk indicators, nine of them in the red zone"
    caption: "Key risk indicators: nine of ten are in the red zone"
  - src: "../../assets/projects/digimed-risk/roadmap.png"
    alt: "Slide showing the remediation roadmap in four quarters"
    caption: "The 12-month remediation roadmap"
---

DigiMed is a fictional company, and its incidents and figures belong to the case study. This is coursework, not a professional engagement.

## The case

DigiMed handles health records for hospitals and clinics in the EU. In three months it had a ransomware attack, a six-hour outage and a breach of 1,200 patients' prescription data, which a journalist found before the company did. The board asked for a plan.

## What I produced

- **Risk register:** 18 risks scored on a 5×5 matrix, before and after existing controls. Before controls, one is Critical and twelve are Very High.
- **NIS2 audit:** 20 controls checked against the directive. 17 were gaps and 3 were partly met.
- **Roadmap:** the fixes in order over 12 months, with owners.
- **Governance model:** three lines of defence, a RACI matrix, a risk appetite statement and 10 key risk indicators. In short: who decides, who is responsible, how much risk is acceptable and what to watch.
- **Incident and change management:** severity levels, response times and an approval process for changes.
- **GDPR letters:** the notice to the authority and the letter to patients.

## Main finding

Most of the incidents came back to governance, not technology. Nobody owned the risks, changes went live without approval and nobody was watching the logs. So the first recommendation is to appoint a CISO and a risk committee, before buying more tools.

## The 12-month plan

| Months | Steps |
|---|---|
| 0–3 | Appoint a CISO and a risk manager, set up the risk committee, enforce MFA, approve the risk appetite |
| 3–6 | SIEM and SOC, incident response plan, change approval board, vendor assessments |
| 6–9 | Tested disaster recovery plan, encryption, data loss prevention and access reviews, security awareness |
| 9–12 | Supply-chain audit, internal NIS2 audit, ISO 27001 alignment, compliance training for the board |

## Which framework I used for what

| Framework | Used for |
|---|---|
| ISO 31000 and ISO/IEC 27005 | Finding, scoring and treating the risks |
| NIS2, Articles 20, 21 and 23 | The control audit |
| ITIL 4 and NIST SP 800-61 | Incident and change management |
| GDPR, Articles 33 and 34 | The letters to the authority and to patients |

## What happened at DigiMed

| Month (2026) | Incident |
|---|---|
| March | Ransomware outage; MFA was not enforced |
| April | A loss of EUR 180,000 after an unapproved change |
| May | 1,200 patient records leaked; a journalist reported it first |

DigiMed processes 2.8 million sensitive records and is an "essential entity" under NIS2, yet it spends only 1.8% of its IT budget on security.

## The five priority risks

| Risk | Why it matters | Rating |
|---|---|---|
| R01 Ransomware through phishing | Patient records stop; it has already happened | Critical |
| R02 Breach through a partner's API | Investigations, GDPR fines and lost trust | Very High |
| R16 No detection | Breaches are found by outsiders | Very High |
| R06 NIS2 non-compliance | Fines and personal liability for the board | Very High |
| R11 Weak risk governance | The root cause of the others | Very High |

## Indicators and response times

Nine of the ten key risk indicators are in the red zone. For example, only about 45% of privileged accounts use MFA, 30 to 40 unapproved changes go live each month, and the disaster recovery restore has never been tested.

| Severity | Acknowledge | Contain |
|---|---|---|
| SEV-1 | within 15 minutes | within 4 hours |
| SEV-2 | within 30 minutes | within 24 hours |

Under NIS2 Article 23, the authority gets an early warning within 24 hours, a full notification within 72 hours and a final report within a month.

## What the board is asked to decide

1. Appoint a CISO and a risk manager, and set up an IT risk committee within 30 days.
2. Enforce MFA on privileged and server access, and deploy EDR.
3. Introduce incident classification and the NIS2 24-hour and 72-hour reporting.
4. Fix third-party API access and assess the 18 critical integrations.
5. Share the roadmap with the cyber insurer to keep the cover.

## Read it

- [Executive report (PDF, 21 pages)](https://efeberktnci.github.io/digimed-it-risk-assessment/digimed-executive-report.pdf)
- [Board presentation (PDF, 12 slides)](https://efeberktnci.github.io/digimed-it-risk-assessment/digimed-board-presentation.pdf)
