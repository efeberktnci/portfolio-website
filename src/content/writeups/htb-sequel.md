---
title: "Sequel"
description: "MariaDB 10.3.27 lets root in with an empty password; enumerate the htb database to find the flag."
machine: "sequel"
pubDate: "2026-11-06"
tags: ["linux", "mysql"]
references:
  - title: "Sequel"
    url: "https://app.hackthebox.com/starting-point"
  - title: "Source on GitHub"
    url: "https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/hackthebox/Labs/Starting_Point/Tier_1/Sequel/README.md"
---

## Completion proof

![Completion proof](../../assets/imported/htb-sequel/05-completion-proof.png)

## Reconnaissance

![MySQL service scan](../../assets/imported/htb-sequel/01-mysql-scan.png)

The scan identified TCP/3306 as MySQL-compatible. The `mysql-info` NSE script revealed that the service was MariaDB 10.3.27, a community-developed MySQL-compatible server.

## Connecting to MariaDB

![MariaDB connection](../../assets/imported/htb-sequel/02-mysql-connection.png)

I connected to the target with the MariaDB/MySQL client as `root` and left the password empty:

```bash
mysql -h <target-ip> -P 3306 -u root -p
```

The warning about certificate verification was informational; the MariaDB prompt confirmed a successful connection.

## Discovering the database

I first listed the databases, selected the host-specific database, and listed its tables:

```sql
SHOW DATABASES;
USE htb;
SHOW TABLES;
```

## Selecting the flag row

The `config` table contained a row whose `id` was 5. I selected only that row and its value:

```sql
SELECT * FROM config WHERE id = 5;
SELECT value FROM config WHERE id = 5;
```

![Flag query](../../assets/imported/htb-sequel/06-flag-query.png)

I submitted the displayed value to complete the lab. The flag value is intentionally not transcribed here.
