---
name: "Appointment"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["mysql"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "A login form built on unsafe SQL: admin'# comments out the password check."
tags: ["linux", "mysql", "sql-injection"]
techniques: ["Identifying a login form", "SQL injection login bypass", "Using comments to truncate a query"]
---

Appointment hosts a web application whose login form builds its SQL query by string concatenation. Entering `admin'#` as the username closes the string and comments out the password condition, so the app logs in as `admin`.

**What it teaches:** the classic SQL injection authentication bypass and how SQL comment syntax (`#`, `--`) changes the query's logic.

**The fix:** parameterised queries / prepared statements, never string concatenation.
