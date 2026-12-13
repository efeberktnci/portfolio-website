---
title: "Mongod"
description: "MongoDB 3.6.8 with access control disabled: connect with mongosh and read the flag collection."
machine: "mongod"
pubDate: "2026-11-06"
tags: ["linux", "mongodb", "access-control"]
references:
  - title: "Mongod"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_0/Mongod/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-mongod/01-completion-proof.png)

## Flag retrieval

![MongoDB database, collection, and flag query](../../assets/imported/htb-mongod/02-flag-retrieval.png)

## What I did

1. Downloaded and extracted the MongoDB Shell 2.3.2 archive from MongoDB's download server. This version connected successfully to the lab's MongoDB 3.6.8 server.
2. Connected to the target's MongoDB service on TCP port `27017`:

   ```bash
   ./mongosh-2.3.2-linux-x64/bin/mongosh mongodb://<target-ip>:27017
   ```

3. Ran `show dbs` and found a database named `sensitive_information`.
4. Selected it with `use sensitive_information`, then ran `show collections` and found the `flag` collection.
5. Ran `db.flag.find()` to display its document, read the `flag` field, and submitted that value to complete the lab.

The server warned that database access control was disabled; the connection therefore did not require credentials. The flag value is not transcribed in this write-up.
