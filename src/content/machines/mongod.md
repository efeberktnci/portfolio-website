---
name: "Mongod"
platform: "hackthebox"
os: "linux"
difficulty: "easy"
machineState: "starting-point"
status: "completed"
completed: "2026-11-06"
rootOwned: true
officialUrl: "https://app.hackthebox.com/starting-point"
summary: "MongoDB 3.6.8 with access control disabled: connect with mongosh and read the flag collection."
tags: ["linux", "mongodb", "access-control"]
techniques: ["Identifying MongoDB on 27017/tcp", "Connecting with mongosh", "Enumerating databases and collections"]
---

Mongod exposes **MongoDB 3.6.8** on `27017/tcp` with **access control disabled** — the server even warns about it on connect. A database called `sensitive_information` holds a `flag` collection.

**What it teaches:** NoSQL enumeration (`show dbs`, `use`, `show collections`, `find()`), plus a practical lesson in client/server version compatibility: an older shell build was needed to talk to this server.

**The fix:** enable authentication, bind to localhost or a private interface, and keep the database off the internet.
