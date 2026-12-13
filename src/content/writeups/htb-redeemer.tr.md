---
description: "6379/tcp üzerinde kimlik doğrulamasız bir Redis sunucusu — bağlan, veritabanını seç, anahtarı oku."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-redeemer/01-completion-proof.png)

## Bayrağın alınması

![Redis’te bayrağın alınması](../../assets/imported/htb-redeemer/02-flag-retrieval.png)

## Ne yaptım

1. Pwnbox’tan `nmap -p- <target-ip>` ile tüm TCP port aralığını taradım ve `6379/tcp` üzerinde Redis buldum.
2. `redis-cli -h <target-ip> -p 6379` ile servise bağlandım.
3. Redis bilgilerini kontrol ettim ve keyspace bölümünde `db0:keys=4` gördüm. Bu, 0 numaralı veritabanında dört anahtar olduğunu gösteriyordu; bu yüzden `SELECT 0` ile onu seçtim.
4. `flag` dahil bu dört anahtarı listelemek için `KEYS *` kullandım.
5. Değeri `GET flag` ile okudum ve laboratuvarı tamamlamak için gönderdim.

Bayrak değeri bu writeup’ta bilerek yer almıyor.
