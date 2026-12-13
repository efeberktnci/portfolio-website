---
description: "vsFTPd 3.0.3 üzerindeki anonim FTP, bayrak dosyasını isteyen herkese veriyor."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-fawn/01-completion-proof.png)

## Bayrağın alınması

![Bayrağın alındığı terminal](../../assets/imported/htb-fawn/02-flag-retrieval.png)

## Ne yaptım

1. Pwnbox üzerinden Starting Point laboratuvarına bağlandım ve yetkili hedefi taradım.
2. `21/tcp` portunda, sunucunun `vsFTPd 3.0.3` olarak raporladığı FTP’yi tespit ettim.
3. FTP istemcisiyle hedefe bağlandım.
4. Uzak dizini listeledim ve `get flag.txt` ile `flag.txt` dosyasını indirdim.
5. FTP istemcisinden çıktım ve makineyi tamamlamak için indirdiğim `flag.txt` dosyasını açtım.

Bayrak değeri bu writeup’ta bilerek yer almıyor.
