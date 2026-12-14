---
name: "Sequel"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["mysql"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A MariaDB server open to root with no password."
tags: ["linux", "mysql"]
techniques: ["MySQL/MariaDB service detection", "Logging in as root with no password", "Enumerating databases, tables and rows"]
---

There was a MySQL-compatible service on `3306/tcp`; the `mysql-info` script showed it was MariaDB 10.3.27. I connected as `root` with an empty password and it let me in.

`SHOW DATABASES` led me to `htb`, `SHOW TABLES` to `config`. The flag was in the row with `id = 5`. I dumped the whole table first and then selected just that row; narrowing it down with a query was good practice for me.
