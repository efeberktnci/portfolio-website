---
name: "Mongod"
platform: "hackthebox"
os: "linux"
difficulty: "very-easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "MongoDB with access control off, flag read with mongosh."
tags: ["linux", "mongodb", "access-control"]
techniques: ["Identifying MongoDB on 27017/tcp", "Connecting with mongosh", "Enumerating databases and collections"]
---

What took the most effort here wasn't the vulnerability, it was the tooling. The server was an old MongoDB 3.6.8 and I had to find a client version that matched it; I downloaded `mongosh` 2.3.2 and connected to `27017` with that.

Once connected, the server itself warned that access control was disabled. `show dbs` showed a `sensitive_information` database with a `flag` collection, and `db.flag.find()` read it. Finding the right client version was harder than the flag, but I learned from it.
