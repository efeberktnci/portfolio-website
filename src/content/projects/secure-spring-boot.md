---
title: "Secure web application with Spring Boot"
description: "Course project for Security of Web Applications: session authentication, role-based access control, BCrypt, CSRF protection, per-user data isolation, Flyway migrations, security logging and hardened HTTP headers."
category: "web"
status: "completed"
pubDate: 2026-01-12
updatedDate: 2026-03-13
order: 6
repo: "https://github.com/efeberktnci/Lab-Spring-Boot"
stack: ["Java", "Spring Boot", "Spring Security", "SQLite", "Flyway"]
tags: ["appsec", "authentication", "access-control", "java"]
cover: "../../assets/projects/covers/secure-spring-boot.png"
coverAlt: "The access rules in SecurityConfig.java, and the 403 page a normal user gets on an ADMIN address"
---

## What it is

A small notes application for my Security of Web Applications course. Users register, log in and manage their own notes, and an admin can list users. The notes are simple on purpose: the project is about the security around them.

## Risks and what I did about them

| Risk | Protection |
|---|---|
| Stolen passwords | Stored only as BCrypt hashes (cost 12), never written to the log |
| Weak passwords | At least 8 characters with upper case, lower case, a digit and a symbol; common passwords are refused |
| Users opening admin pages | Roles are checked on the address and again on the method |
| Reading someone else's notes | Every note query includes the owner's id |
| Forged requests from another site (CSRF) | A token on every form that changes something |
| SQL injection | JPA and prepared statements only |
| Leaking details in errors | Generic error pages without stack traces |
| Attacks in the browser | Content-Security-Policy and three more security headers |

## Who can open what

| Address | Access |
|---|---|
| `/login`, `/register` | Everyone |
| `/user/**` | Users and admins |
| `/admin/**` | Admins only |
| Everything else, including `/notes` | Any logged-in user |

The image at the top shows these rules in the code, and what a normal user gets when they try an admin page.

## Two details I pay attention to

- **Someone else's note answers "not found", not "forbidden".** If user B guesses the number of user A's note, the 404 does not even confirm that it exists.
- **Nobody becomes an admin by accident.** Registering as one needs a secret from the server's settings. If that secret is empty, admin registration is closed.

Failed logins and blocked requests are logged without passwords or tokens.

## What happens when someone registers

1. The e-mail address is cleaned up and its format is checked on the server.
2. An address that is already registered is refused.
3. The password is compared with a list of common passwords, ignoring upper and lower case.
4. The password rules are checked.
5. The password is hashed with BCrypt, and only the hash is saved.
6. The account becomes a normal user, unless the correct admin secret was given.

## Browser protection

| Header | Effect |
|---|---|
| Content-Security-Policy | Scripts run only from the application itself; plugins are blocked |
| X-Frame-Options | Other sites cannot show the pages in a frame |
| X-Content-Type-Options | The browser does not guess file types |
| Referrer-Policy | The address of the page is not passed on to other sites |

Logging out ends the session on the server and deletes its cookie.

## How the code is organised

| Folder | Content |
|---|---|
| `config/` | Security rules, logging and error handling |
| `controller/` | Pages and forms |
| `service/` | Business logic and ownership checks |
| `repository/` | Database access |
| `model/`, `dto/` | Users, notes, and the objects used for input and output |

The database is SQLite, and Flyway creates its tables. The pages are built with Thymeleaf.

## Tests

58 tests cover login, roles, CSRF, note ownership and the password policy. GitHub Actions runs them on every push and saves a coverage report.

```bash
git clone https://github.com/efeberktnci/Lab-Spring-Boot.git
cd Lab-Spring-Boot
./mvnw test
```
