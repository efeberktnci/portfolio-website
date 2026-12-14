---
name: "Meow"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["telnet"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "The first Starting Point box: open Telnet, root with no password."
tags: ["linux", "telnet"]
techniques: ["Port scanning with Nmap", "Recognising Telnet on 23/tcp", "Logging in with a blank root password"]
---

This is where I started Starting Point, so I was a little excited. The scan showed a single open service, Telnet on `23/tcp`. I connected, typed `root` as the username, and it didn't even ask for a password.

My first thought was "that's it?", but it grew on me: in real life it's often exactly this simple, someone just leaves a service open. I listed root's home directory and `flag.txt` was right there.
