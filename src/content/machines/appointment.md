---
name: "Appointment"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
tools: ["mysql"]
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "Logging in without a password through SQL injection: admin'#."
tags: ["linux", "mysql", "sql-injection"]
techniques: ["Identifying a login form", "SQL injection login bypass", "Using comments to truncate a query"]
---

There was a plain login form. I entered `admin'#` as the username and anything as the password.

The quote closes the username string and `#` turns the rest of the line, the password check, into a MySQL comment. The login went through and the flag was on the page. I had read about SQL injection before, but watching it work with my own input felt completely different.
