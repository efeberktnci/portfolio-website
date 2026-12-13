---
description: "Güvensiz SQL üzerine kurulmuş bir giriş formu: admin'# parola kontrolünü yorum satırına çeviriyor."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-appointment/01-completion-proof.png)

## Giriş sayfası

![Appointment giriş sayfası](../../assets/imported/htb-appointment/02-login-page.png)

## Bayrağın alınması

![Girişten sonra görüntülenen bayrak](../../assets/imported/htb-appointment/03-flag-retrieval.png)

## Ne yaptım

1. Hedefin web sayfasını açtım ve bir giriş formu buldum.
2. Görev SQL enjeksiyonunu tanımlıyor ve `#` karakterinin bir MySQL satırının geri kalanını yorum satırına çevirdiğini açıklıyordu. Kullanıcı adı olarak `admin'#`, parola olarak herhangi bir değer girdim. Kesme işareti kullanıcı adı metnini kapatıyor, `#` ise zafiyetli sorgudaki parola koşulunu yorum satırına çeviriyor.
3. Giriş başarılı oldu ve sayfa bayrağı gösterdi. Laboratuvarı tamamlamak için bayrağı gönderdim.

Bu writeup başarılı laboratuvar yolunu kaydediyor ve bayrak değerini içermiyor.
