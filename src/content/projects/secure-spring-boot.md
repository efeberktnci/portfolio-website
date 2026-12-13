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
---

## Security controls implemented

- **Authentication** — registration with server-side validation, a password policy with a blacklist, BCrypt hashing, session login via Spring Security, session invalidation on logout.
- **Authorisation** — `ROLE_USER` / `ROLE_ADMIN`, endpoint rules plus method-level `@PreAuthorize`, admin registration gated by a secret key, clean 401/403 handling.
- **Data isolation** — notes are owned by `user_id`; user B cannot read, edit or delete user A's notes.
- **Database** — Flyway migrations, JPA and prepared statements only.
- **Hardening** — CSRF tokens on every POST form, no stack traces to users, security event logging, CSP / nosniff / frame-options / referrer-policy headers.
