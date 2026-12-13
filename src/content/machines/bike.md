---
name: "Bike"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-23"
rootOwned: true
techniques: ["Web-stack fingerprinting", "Detecting the template engine from an error", "Handlebars SSTI payloads", "Reaching Node.js process.mainModule", "Command execution via child_process"]
tools: ["nmap", "burp", "wappalyzer"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Server-side template injection in a Node.js/Handlebars form escalates to command execution as root."
tags: ["linux", "nmap", "ssti", "http", "cryptography"]
---

Bike is a **Node.js / Express** site whose email form is rendered by **Handlebars** — with user input compiled as a template. A `{{7*7}}` probe leaks the engine through an error; a crafted Handlebars payload then reaches `process.mainModule.require` and runs commands with `child_process`.

**What it teaches:** how to detect **server-side template injection**, why encoding matters when delivering payloads through Burp, and how to work around a blocked `require`.

**The fix:** never compile user input as a template — pass it as data — and don't run the web app as root.
