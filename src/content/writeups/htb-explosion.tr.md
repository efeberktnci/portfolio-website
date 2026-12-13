---
description: "Administrator hesabının parolasının boş olduğu bir Windows makinesinde RDP."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-explosion/01-completion-proof.png)

## Bayrağın alınması

![Uzak masaüstünde açılan bayrak](../../assets/imported/htb-explosion/02-flag-retrieval.png)

## Ne yaptım

1. Pwnbox’tan Starting Point hedefine bağlandım ve `3389/tcp` üzerindeki Uzak Masaüstü servisini tespit ettim.
2. Bir RDP oturumu başlatmak için `xfreerdp /v:<target-ip> /u:Administrator` komutunu kullandım. `/v:` seçeneği hedef host’u belirtir, `/u:` ise Windows kullanıcı adını verir.
3. Parolayı boş bıraktım ve hedefin Windows masaüstüne ulaştım.
4. Masaüstündeki `flag` metin dosyasını açtım ve laboratuvarı tamamlamak için değerini gönderdim.

Bayrak değeri bu writeup’a yazılmadı.
