---
name: "Three"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-16"
rootOwned: true
techniques: ["Virtual-host enumeration", "Interacting with S3 via the AWS CLI", "Uploading a file to a writable bucket", "Command execution through the web server"]
tools: ["nmap", "gobuster", "aws", "ssh"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A writable S3-compatible bucket backs the website — upload a PHP file and it executes."
tags: ["linux", "nmap", "file-upload", "web-enumeration", "aws"]
---

Three's website is served from an **S3-compatible bucket** found through **virtual-host enumeration** (`s3.thetoppers.htb`). The bucket is **writable without credentials**, and whatever is uploaded is served — and executed — by the PHP web server.

**What it teaches:** subdomain/vhost discovery, using the AWS CLI against a custom endpoint, and the cloud misconfiguration of public write access.

**The fix:** private buckets with least-privilege IAM policies, and never let a storage bucket double as an executable web root.

> The full step-by-step solution for Three is on GitHub: [Three write-up](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_1/Three/README.md). It is kept there because its proof-of-concept web shell trips local antivirus; it will be published here directly once the site is hosted.
