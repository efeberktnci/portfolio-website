---
name: "Responder"
platform: "hackthebox"
os: "windows"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-15"
rootOwned: true
techniques: ["Virtual-host resolution via /etc/hosts", "Local File Inclusion through a page parameter", "Capturing NetNTLMv2 with Responder", "Cracking the hash with John the Ripper", "Remote access over WinRM"]
tools: ["nmap", "responder", "john", "evil-winrm", "curl"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "LFI on a Windows web app forces an SMB connection to Responder, leaking a NetNTLMv2 hash that cracks to a WinRM login."
tags: ["windows", "nmap", "smb", "rdp", "path-traversal"]
---

Responder is a **Windows** web server whose `page` parameter is vulnerable to **Local File Inclusion**. Pointing it at a UNC path (`//attacker/share`) makes the server authenticate to the attacker over SMB; **Responder** captures the **NetNTLMv2** challenge-response, **John the Ripper** cracks it, and the password works over **WinRM**.

**What it teaches:** how a web bug turns into credential theft on Windows networks, how NTLM authentication can be captured, and how cracked credentials become a shell.

**The fix:** validate and whitelist include paths, block outbound SMB from servers, and use strong passwords that resist offline cracking.
