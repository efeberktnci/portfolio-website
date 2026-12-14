---
name: "Responder"
platform: "hackthebox"
os: "windows"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-15"
rootOwned: true
techniques: ["Virtual-host resolution via /etc/hosts", "Local File Inclusion through a page parameter", "Capturing NetNTLMv2 with Responder", "Cracking the hash with John the Ripper", "Remote access over WinRM"]
tools: ["nmap", "responder", "john", "evil-winrm", "curl"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "LFI, a hash caught with Responder, John, WinRM."
tags: ["windows", "nmap", "smb", "rdp", "path-traversal"]
---

Out of the Windows boxes in Starting Point, this was the one I enjoyed most. Hitting the IP redirected to `unika.htb`, so I added it to `/etc/hosts` first. The language switch loaded files through `index.php?page=`; I tried a path traversal and the Windows hosts file came back on screen. The moment I had the LFI I knew something would come out of it.

The part I liked most came after. Instead of a file path I pointed the parameter at my own machine with `//<vpn-ip>/somefile`, the server tried to connect to me over SMB and Responder caught the Administrator NetNTLMv2 hash. That a simple bug on a web page led this directly to a Windows account genuinely surprised me. I ran the hash through John with rockyou and the password came out quickly. WinRM was open on 5985, so I logged in as Administrator with Evil-WinRM and grabbed the flag.

After this box I stopped thinking of LFI as just "reading files".
