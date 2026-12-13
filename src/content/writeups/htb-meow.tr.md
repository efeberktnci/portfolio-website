---
description: "Açık bırakılmış Telnet ve parolasız root hesabı: tara, bağlan, bayrağı oku."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-meow/01-completion-proof.png)

## Bayrağın alınması

![Bayrağın alındığı terminal](../../assets/imported/htb-meow/02-flag-retrieval.png)

## Ne yaptım

1. Erişilebilir servisini belirlemek için yetkili hedefi taradım.
2. `23/tcp` portunda açık Telnet buldum.
3. Alıştırmanın belirttiği kimlik bilgileriyle, bilerek zafiyetli bırakılmış laboratuvar servisine bağlandım.
4. Root’un ev dizinini listeledim ve makineyi tamamlamak için bayrak dosyasını okudum.

Bayrak değeri bu writeup’ta bilerek yer almıyor.
