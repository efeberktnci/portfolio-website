---
name: "Bike"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-23"
rootOwned: true
techniques: ["Web-stack fingerprinting", "Detecting the template engine from an error", "Handlebars SSTI payloads", "Reaching Node.js process.mainModule", "Command execution via child_process"]
tools: ["nmap", "burp", "wappalyzer"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Handlebars SSTI turned into command execution as root through Node.js."
tags: ["linux", "nmap", "ssti", "http", "cryptography"]
---

This is the Starting Point box I struggled with most. Nmap showed SSH and a web service running Node.js/Express, and Wappalyzer confirmed Express and Node.js. Typing `{{7*7}}` into the email form gave an error instead of `49`, and the error message showed the Handlebars path. I liked finding the template engine that way.

I URL-encoded the payload and tested it in Burp Repeater. The first try came back with `require is not defined` and I was stuck for a while; `require` just wasn't available. Eventually `global.process.mainModule.require` reached Node's own modules and `whoami` returned `root`. Seeing that response was the best moment on this box. The same trick read `/root/flag.txt`.
