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
stack: ["Python", "Flask", "HMAC", "Docker", "Burp Suite"]
tags: ["authentication", "web", "python", "appsec"]
cover: "../../assets/projects/covers/sentinel-auth.png"
coverAlt: "SentinelAuth home page with the vulnerable and secure login paths"
screenshots:
  - src: "../../assets/projects/sentinel-auth/tampered-callback.png"
    alt: "Burp request with a swapped claimed_id"
    caption: "Swapping the identity in the intercepted callback"
  - src: "../../assets/projects/sentinel-auth/account-dashboard.png"
    alt: "Dashboard of the target account opened through the vulnerable login"
    caption: "The vulnerable login opens the other account"
  - src: "../../assets/projects/sentinel-auth/secure-denied.png"
    alt: "Secure callback rejecting the tampered assertion"
    caption: "The secure consumer rejects the tampered assertion"
---

## What it is

Many sites let you sign in through another service. That service sends your browser back with a signed message that says who you are. SentinelAuth is a local lab that shows what goes wrong when the site reads the name in that message but does not check the signature, and how to do it properly.

## The attack

1. The attacker logs in with their own account, A.
2. The provider signs a message for account A and sends it back through the browser.
3. The attacker stops the message in Burp Suite and changes the account number in `openid.claimed_id` and `openid.identity` to account B. The signature stays as it was.
4. The vulnerable site only checks that account B exists, and opens B's session.

The attacker never needed B's password.

## Two versions side by side

| | Vulnerable login | Secure login |
|---|---|---|
| Whose identity? | Believes the message | Asks the provider to confirm it |
| Signature | Not checked | Recalculated with HMAC-SHA256 |
| Same message sent twice | Accepted | Rejected, each one works once |
| Result of the attack | Logged in as B | Access denied, with the reason |

## How the defence works

- The site posts the whole message back to the provider's `check_authentication` endpoint.
- The provider recalculates the HMAC over seven signed fields, including the identity, the return address and a one-time value (nonce). If any of them was changed, the answer is `is_valid:false`.
- The site remembers nonces it has already seen, so a captured valid message cannot be replayed.

## The parts of the lab

| Part | Job |
|---|---|
| Consumer | The site you want to sign in to, with one vulnerable and one secure login |
| Provider | Checks the username and password, then signs the message |
| `core/security.py` | Creates and verifies the signed message |
| JSON API | Shows accounts, checks signatures and lists the recorded incidents |

Both roles run in the same local application, but the message between them really travels through the browser. That is the point where the attacker can change it.

## What the attacker can and cannot do

| Can | Cannot |
|---|---|
| Log in with their own account | Know the target's password |
| Stop and change their own browser traffic | Know the provider's secret key |
| Send a captured message again | Create a valid signature for a changed identity |

## What the secure login checks

1. All expected fields are present and in the right format.
2. `openid.claimed_id` and `openid.identity` name the same account.
3. The return address and provider are the expected ones.
4. The message is at most ten minutes old.
5. The signature matches the content.
6. The one-time value has not been used before.

If one check fails, the login stops with a 403 page that gives the reason. The lab also records an incident: a blocked attempt is marked `HIGH`, and an identity accepted without a check is marked `CRITICAL`.

## Try it

It runs with Python or Docker and listens only on your own computer, because one half is vulnerable on purpose. The repository has the full Burp Suite steps, architecture notes and a threat model.

```bash
git clone https://github.com/efeberktnci/sentinel-auth.git
cd sentinel-auth
docker compose up --build
```

Ten automated tests cover both sides: the tampered message must succeed on the vulnerable login and must fail on the secure one.

The provider is simulated. The lab copies the structure of an OpenID-style login, not any particular company's service.
