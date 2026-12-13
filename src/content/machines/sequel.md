---
name: "Sequel"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["mysql"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "MariaDB 10.3.27 lets root in with an empty password; enumerate the htb database to find the flag."
tags: ["linux", "mysql"]
techniques: ["MySQL/MariaDB service detection", "Logging in as root with no password", "Enumerating databases, tables and rows"]
---

Sequel exposes **MariaDB 10.3.27** on `3306/tcp`, and the `root` database user has **no password**.

**What it teaches:** connecting with the `mysql` client, then working through `SHOW DATABASES`, `USE`, `SHOW TABLES` and `SELECT` to find sensitive data — the core SQL you need for every database finding later on.

**The fix:** set a strong root password, remove remote root login, and bind the database to localhost.
