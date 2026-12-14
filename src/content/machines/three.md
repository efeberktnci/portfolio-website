---
name: "Three"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-16"
rootOwned: true
techniques: ["Virtual-host enumeration", "Interacting with S3 via the AWS CLI", "Uploading a file to a writable bucket", "Command execution through the web server"]
tools: ["nmap", "gobuster", "aws", "ssh"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A writable S3 bucket and PHP running on the web server."
tags: ["linux", "nmap", "file-upload", "web-enumeration", "aws"]
---

My first cloud box. The site was `thetoppers.htb`, so I added it to `/etc/hosts`, then ran a vhost scan with Gobuster and found `s3.thetoppers.htb`. The site's files were being served from that S3-compatible bucket.

Pointing the AWS CLI at that endpoint let me list the bucket with no credentials, and then I found I could write to it too. I uploaded a small PHP file, called it from the browser, and the server ran it. A storage bucket doubling as an executable web root showed me how dangerous cloud misconfigurations can be.
