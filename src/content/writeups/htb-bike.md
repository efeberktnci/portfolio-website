---
title: "Bike"
description: "Server-side template injection in a Node.js/Handlebars form escalates to command execution as root."
machine: "bike"
pubDate: "2026-11-23"
tags: ["linux", "nmap", "ssti", "http", "cryptography", "burp-suite"]
featured: true
references:
  - title: "Bike"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_1/Bike/README.md"
---

## Overview

Bike is a Linux Starting Point machine focused on Node.js, Express, Handlebars, and server-side template injection (SSTI). Target address and flag are omitted; evidence is ordered chronologically and the final flag is redacted.

## Investigation

### 1. Service enumeration
```bash
nmap -Pn -p- -sV <target-ip>
```
The scan found `22/tcp` (SSH) and `80/tcp` (HTTP), with Node.js/Express reported on the web service.

![Nmap service scan](../../assets/imported/htb-bike/01-service-scan.png)

### 2. Web-stack fingerprinting
Wappalyzer confirmed Express, Node.js, and jQuery 2.2.4.

![Wappalyzer results](../../assets/imported/htb-bike/02-wappalyzer.png)

### 3. Identify the template engine
Submitting `{{7*7}}` to the email form produced a parser error containing the Handlebars module path. This revealed Handlebars and confirmed server-side template processing. The probe did not render `49` because Handlebars rejected the JavaScript-style expression.

![Handlebars parser error](../../assets/imported/htb-bike/03-handlebars-error.png)

### 4. Encode the Handlebars payload

The raw Handlebars payload contains braces, spaces, quotes, parentheses, and line breaks that must be transported safely in the form body. I URL-encoded the payload before inserting it into the `email` parameter. This is transport encoding, not encryption: the server decodes it back to the original payload.

![URL-encoded Handlebars payload](../../assets/imported/htb-bike/04-payload-encoding.png)

This screenshot documents the first encoding step: the raw payload is entered into the encoder and the `%7B`, `%20`, and similar sequences are produced for the HTTP request.

### 5. Test SSTI in Burp Repeater
The form POST was captured in Burp Suite and sent to Repeater. The first constructor payload attempted `require('child_process')`; the response showed:

```text
ReferenceError: require is not defined
```

This established that `require` was not directly available in the template context.

![require is not defined](../../assets/imported/htb-bike/05-require-error.png)

### 6. Encode the command-specific variant

After the `require` error showed that the direct loader was unavailable, I prepared the same Handlebars structure with the `whoami` command and encoded that variant. Only the command changed; keeping the template structure fixed made the next test reproducible.

![URL-encoded whoami variant](../../assets/imported/htb-bike/06-whoami-encoding.png)

The encoded output was copied into Burp Repeater between `email=` and `&action=Submit`.

### 7. Reach the Node.js global scope
The payload was changed to:

```javascript
global.process.mainModule.require('child_process').execSync('whoami').toString()
```

The response returned `root`, proving command execution as the web-server account.

![whoami returned root](../../assets/imported/htb-bike/07-whoami-root.png)

### 8. Locate and read the flag
Using the same SSTI primitive, `execSync('ls -la /root').toString()` revealed `/root/flag.txt`. A final `cat /root/flag.txt` request retrieved the flag, which was submitted to HTB and redacted here.

![Root directory listing](../../assets/imported/htb-bike/08-root-listing.png)

![Redacted flag response](../../assets/imported/htb-bike/09-redacted-flag.png)

## Technical analysis

The application compiled attacker-controlled email input as a Handlebars template. Handlebars object access reached a function-constructor path; `global.process.mainModule.require` exposed Node.js modules, and `child_process.execSync` executed operating-system commands. The result was command execution as `root` through the HTTP request.

## Lessons learned

- Fingerprint the stack before selecting an exploit path.
- Parser errors can disclose the exact template engine.
- URL encoding is transport encoding, not encryption.
- Burp Repeater allows controlled one-command-at-a-time testing.
- Confirm execution identity with `whoami` before sensitive actions.
- Redact target addresses and flags in public reports.

## Result

Bike was completed successfully. This report documents enumeration, Handlebars SSTI, Node.js command execution, and flag discovery without reproducing the flag.
