---
title: "SentinelAuth"
description: "A local lab that reproduces identity-assertion tampering in an OpenID-style login flow, then shows how provider-side verification, HMAC integrity checks and nonce replay protection stop it."
category: "security-tool"
status: "completed"
pubDate: 2026-04-13
updatedDate: 2026-04-14
order: 3
featured: true
repo: "https://github.com/efeberktnci/sentinel-auth"
cover: "../../assets/projects/sentinel-auth/home-page.png"
coverAlt: "SentinelAuth home page"
stack: ["Python", "Flask", "HMAC", "Docker", "Burp Suite"]
tags: ["authentication", "web", "python", "appsec"]
screenshots:
  - src: "../../assets/projects/sentinel-auth/tampered-callback.png"
    alt: "Burp request with a swapped claimed_id"
    caption: "Swapping the identity in the intercepted callback"
  - src: "../../assets/projects/sentinel-auth/secure-denied.png"
    alt: "Secure callback rejecting the tampered assertion"
    caption: "The secure consumer rejects the tampered assertion"
---

## The bug

A user logs in as account A; the provider signs a callback for A. An attacker intercepts the callback and swaps `openid.claimed_id` and `openid.identity` to account B. A consumer that trusts those fields without re-checking the signature hands over account B.

## The lab

Two callback handlers side by side:

- **Vulnerable** — trusts the claimed identity directly.
- **Secure** — posts the assertion back to the provider's `check_authentication` endpoint, verifies the HMAC over the signed fields, and rejects replayed nonces.

The assertion packet mirrors the real thing (`return_to`, `realm`, `assoc_handle`, `response_nonce`, `signed`, `sig`), and the whole attack is reproducible manually in Burp Suite. Runs locally or in Docker, with tests.
