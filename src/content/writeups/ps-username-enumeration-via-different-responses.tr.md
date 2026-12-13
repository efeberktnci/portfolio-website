---
title: "Farklı yanıtlar üzerinden kullanıcı adı keşfi"
description: "Giriş akışı, hata davranışı üzerinden işe yarar durum bilgisi sızdırıyor:"
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar, giriş yanıtındaki farklılıklar üzerinden kullanıcı adı keşfine ve parola kaba kuvvetine açık.

Hedef: geçerli bir kullanıcı adı bulmak, verilen kelime listesinden eşleşen parolayı kaba kuvvetle bulmak ve hesap sayfasına erişmek.

## Genel bakış (neden çalışıyor)

Giriş akışı, hata davranışı üzerinden işe yarar durum bilgisi sızdırıyor:

- geçersiz kullanıcı adları bir tür yanıt tetikliyor,
- yanlış parolalı geçerli kullanıcı adları farklı bir yanıt tetikliyor.

Geçerli bir kullanıcı adı bilindiğinde saldırgan keşiften parola kaba kuvvetine geçebiliyor. Bu laboratuvarda başarıyı
tespit etmek de kolay; çünkü doğru parola hesap sayfasına bir yönlendirmeye neden oluyor.

## Özet

Giriş uç noktası, geçerli ve geçersiz kullanıcı adları için farklı yanıtlar döndürüyor. Bu, saldırganın geçerli bir
kullanıcı adını keşfetmesine, ardından bir kelime listesiyle parolayı kaba kuvvetle bulmasına olanak tanıyor.

## Yeniden Üretme Adımları (üst düzey)

1. Bir giriş isteğini (`POST /login`) Burp’te yakalayın ve Intruder’a gönderin.
2. Payload konumu olarak `username`’i ayarlayın ve verilen kullanıcı adı listesini çalıştırın.
3. Geçerli bir kullanıcı adını işaret eden aykırı yanıtı belirleyin.
4. Geçerli kullanıcı adını sabit tutun ve payload konumunu `password` olarak değiştirin.
5. Verilen parola listesini çalıştırın.
6. Başarılı parola denemesini belirleyin; genellikle `302 Found` gibi bir yönlendirmeyle anlaşılır.
7. Bulunan kimlik bilgileriyle giriş yapın ve hesap sayfasının yüklendiğini doğrulayın.

## Kanıt

- Bulunan geçerli kullanıcı adı: `asterix`
- Başarılı parola denemesi bir yönlendirme gösteriyor:
  - `302 Found` -> `Location: /my-account?id=asterix`

Temel istek yakalaması (Intruder’a gönderilen istek):

![Burp’te yakalanan temel giriş isteği (Intruder’a gönderildi)](../../assets/imported/ps-username-enumeration-via-different-responses/01-login-request-captured.png)

Kullanıcı adı keşfi (aykırı yanıt geçerli bir kullanıcı adını ortaya çıkarıyor):

![Kullanıcı adı keşfi sonucu (geçerli kullanıcı adı için farklı yanıt)](../../assets/imported/ps-username-enumeration-via-different-responses/02-username-enum-hit.png)

Parola kaba kuvveti (başarı bir yönlendirmeyle anlaşılıyor):

![302 yönlendirmesi gösteren parola kaba kuvveti sonucu (başarılı giriş)](../../assets/imported/ps-username-enumeration-via-different-responses/03-password-bruteforce-302.png)

Doğrulama (kimlik doğrulamadan sonra hesap sayfası yükleniyor):

![Giriş yaptıktan sonra yüklenen hesap sayfası](../../assets/imported/ps-username-enumeration-via-different-responses/04-account-page.png)

## Etki

Kullanıcı adı keşfi, kaba kuvvet saldırıları için arama alanını daraltır ve hesap ele geçirme girişimlerini çok daha
verimli hâle getirir.

## Önem Derecesi

- Derece: Yüksek
- Gerekçe: Zayıf parolalar ve eksik kaba kuvvet korumalarıyla birleştiğinde hesabın ele geçirilmesine olanak tanır.

## Öneri

- Hem geçersiz kullanıcı adları hem de geçersiz parolalar için genel kimlik doğrulama hata mesajları kullanın.
- Tekrarlanan başarısızlıklar için hız sınırı, hesap kilitleme veya artan gecikmeler ekleyin.
- Uygun yerlerde bot savunmaları ekleyin.
- Keşif ve credential stuffing örüntülerini izleyin ve bunlar için alarm üretin.

## Yeniden Test Planı

- Geçerli ve geçersiz kullanıcı adlarının artık ayırt edilemeyen yanıtlar ürettiğini doğrulayın.
- Tekrarlanan kaba kuvvet denemelerinin yavaşlatıldığını, engellendiğini veya alarm ürettiğini doğrulayın.
