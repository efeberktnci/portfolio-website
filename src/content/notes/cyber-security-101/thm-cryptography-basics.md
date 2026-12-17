---
title: "Cryptography Basics"
description: "The first room of the cryptography module: plaintext, ciphertext and keys, the Caesar cipher, symmetric and asymmetric encryption, and the XOR and modulo operations behind them."
pubDate: "2026-12-16"
tags: ["cryptography"]
---

## 1) Importance of cryptography
![01](../../../assets/imported/thm-cryptography-basics/M6-01-01.png)

Cryptography protects confidentiality, integrity, and authenticity when data is stored or transmitted in the presence of third parties. The completed task connects these goals to everyday systems: encrypted TryHackMe logins, SSH sessions, banking certificates, and file hashes. It also highlights that regulated data, such as payment-card and medical information, must be protected both at rest and in transit.

## 2) Plaintext, ciphertext, and keys
![02](../../../assets/imported/thm-cryptography-basics/M6-01-02.png)

The first diagram shows the encryption flow: readable plaintext is combined with a key and an encryption function to produce unreadable ciphertext. The second diagram reverses that process. A cipher defines the algorithm, while the key is the secret value that controls encryption and decryption. The accepted answers confirm the terms `ciphertext` for encrypted plaintext and `encryption` for the conversion process.

## 3) Caesar cipher
![03](../../../assets/imported/thm-cryptography-basics/M6-01-03.png)

The Caesar cipher shifts every letter by a fixed number of positions and wraps from `Z` back to `A`. Encryption shifts in one direction; decryption uses the same shift in reverse. The diagram illustrates a shift of three, while the follow-up exercise shows that testing possible shifts can recover readable text.

![04](../../../assets/imported/thm-cryptography-basics/M6-01-04.png)

Because the English alphabet has only 26 letters, a Caesar cipher has only 25 useful non-zero shift values. Trying every shift is therefore practical, which makes this historical cipher unsuitable for modern security.

## 4) Symmetric encryption
![05](../../../assets/imported/thm-cryptography-basics/M6-01-05.png)

Symmetric encryption uses one shared secret key for both encryption and decryption. This is fast, but the key must be kept secret and safely delivered to every intended recipient. DES, 3DES, and AES are symmetric algorithms; DES is obsolete, 3DES is deprecated, and AES remains a current standard with 128-, 192-, or 256-bit keys.

## 5) Asymmetric encryption
![06](../../../assets/imported/thm-cryptography-basics/M6-01-06.png)

Asymmetric encryption uses a key pair. A sender encrypts data using the recipient's public key, while only the recipient's private key can decrypt it. This solves the shared-secret distribution problem but is slower than symmetric encryption. RSA and ECC are asymmetric systems; Diffie-Hellman is a key-exchange protocol that can establish a shared secret for later symmetric encryption.

## 6) XOR and modulo operations
![07](../../../assets/imported/thm-cryptography-basics/M6-01-07.png)

XOR compares binary bits: equal bits produce `0`, while different bits produce `1`. Its reversible behaviour makes it useful for explaining symmetric encryption: applying the same key a second time restores the original plaintext. The screenshot covers the truth table, bit-by-bit XOR, and the relationship `C = P ⊕ K`.

![08](../../../assets/imported/thm-cryptography-basics/M6-01-08.png)

Modulo returns the remainder after division. The completed questions demonstrate both binary XOR and modulo calculations. In cryptography, modulo arithmetic is useful because many possible inputs can produce the same remainder, so the original input cannot be uniquely recovered from the remainder alone.

---

- [TryHackMe room](https://tryhackme.com/room/cryptographybasics)
- [Source on GitHub](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M6-01-Cryptography_Basics.md)
