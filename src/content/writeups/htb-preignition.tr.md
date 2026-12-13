---
description: "Bir nginx sitesinde dizin kaba kuvveti, varsayılan kimlik bilgileriyle açılan bir yönetim paneli ortaya çıkarıyor."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-preignition/01-completion-proof.png)

## Bayrağın alınması

![Web sayfasında görüntülenen bayrak](../../assets/imported/htb-preignition/02-flag-retrieval.png)

## Ne yaptım

1. Pwnbox’tan hedefe bağlandım ve `80/tcp` üzerinde `nginx 1.14.2` tarafından sunulan bir HTTP servisi tespit ettim.
2. Hedef URL’yi ve yereldeki `/usr/share/wordlists/dirb/common.txt` kelime listesini kullanarak `gobuster dir` ile web yollarını taradım.
3. HTTP durum kodu `200` olan `/admin.php` sayfasını buldum. Seçtiğim kelime listesi, ayrı bir dosya uzantısı seçeneği eklemeden PHP sayfasını buldu.
4. Bulunan sayfayı tarayıcıda açtım ve Admin Console’a giriş yaptım.
5. Açılan sayfada görünen bayrağı okudum ve laboratuvarı tamamlamak için gönderdim.

Bayrak değeri bu writeup’a yazılmadı.
