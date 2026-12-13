---
title: "Appointment"
description: "A login form built on unsafe SQL: admin'# comments out the password check."
machine: "appointment"
pubDate: "2026-11-06"
tags: ["linux", "mysql", "sql-injection"]
references:
  - title: "Appointment"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_1/Appointment/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-appointment/01-completion-proof.png)

## Login page

![Appointment login page](../../assets/imported/htb-appointment/02-login-page.png)

## Flag retrieval

![Flag displayed after login](../../assets/imported/htb-appointment/03-flag-retrieval.png)

## What I did

1. Opened the target's web page and found a login form.
2. The task identified SQL injection and explained that `#` comments out the rest of a MySQL line. I entered `admin'#` as the username and any value as the password. The apostrophe closes the username string and `#` comments out the password condition in the vulnerable query.
3. The login succeeded and the page displayed the flag. I submitted it to complete the lab.

This write-up records the successful lab path and does not transcribe the flag value.
