---
title: "Content-Type atlatmasıyla web shell yükleme"
description: "Uygulama yüklenen dosyayı gerçek içeriğine göre doğrulamıyor. Bunun yerine istemcinin gönderdiği multipart Content-Type başlığına güveniyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy lab örneği
- Kapsam: Yalnızca lab ortamı (gerçek hedef yok)
- Tarih: 2026-05-12

## Lab Açıklaması

Bu lab’da yalnızca resim dosyalarına izin vermeye çalışan bir avatar yükleme işlevi var, ancak doğrulama kullanıcının
kontrol edebildiği meta verilere dayanıyor.

Amaç: yalnızca resim kısıtlamasını atlatmak, bir PHP web shell yüklemek ve onunla `/home/carlos/secret` dosyasını okumak.

## Genel Bakış (neden çalışıyor)

Uygulama yüklenen dosyayı gerçek içeriğine göre doğrulamıyor. Bunun yerine istemcinin gönderdiği multipart
`Content-Type` başlığına güveniyor. Bu başlık saldırganın kontrolünde olduğu için sunucu, bir PHP betiğini resimmiş gibi
işlemeye kandırılabiliyor.

Bu, düzgün bir sunucu taraflı dosya doğrulamasından çok daha zayıf ve yükleme kısıtlamasını Burp Repeater’da kolayca
atlatılabilen kozmetik bir kontrole dönüştürüyor.

## Özet

Avatar yükleme özelliği yüklemeleri yalnızca resimlerle sınırlamaya çalışıyor, ancak multipart istekteki istemci
kontrolündeki `Content-Type` değerine güveniyor. Dosya bölümünün başlığını `image/jpeg` olarak değiştirerek bir PHP web
shell yüklemek ve `/home/carlos/secret` dosyasını okumak mümkün.

## Yeniden Üretme Adımları

1. `wiener:peter` olarak giriş yap ve `My account` sayfasını aç.
2. `/home/carlos/secret` içeriğini yazdıran bir PHP dosyası hazırla.
3. `shell.php` dosyasını avatar formu üzerinden normal şekilde yüklemeyi dene.
4. Sunucu dosya bölümünü `application/octet-stream` olarak gördüğü için normal yüklemenin başarısız olduğunu gözlemle.
5. Burp’te başarısız olan `POST /my-account/avatar` isteğini bul ve Repeater’a gönder.
6. Multipart gövdede dosya bölümünün başlığını değiştir:
   - `Content-Type: application/octet-stream` değerinden
   - `Content-Type: image/jpeg` değerine
7. Değiştirilmiş isteği gönder ve sunucunun artık yüklemeyi kabul ettiğini doğrula.
8. Yüklenen dosyayı `/files/avatars/shell.php` altında aç ve secret değerinin döndüğünü doğrula.

## Kanıtlar

1) Yükleme için hazırlanan PHP web shell. Çalıştırıldığında `/home/carlos/secret` dosyasını okuyor:

![PHP web shell kaynak kodu](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-01-web-shell-source.png)

2) Hesap sayfası, istek gönderilmeden önce avatar yükleme formunu gösteriyor:

![My account yükleme formu](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-02-my-account-upload-form.png)

3) İlk, normal yükleme denemesi için avatar formunda `shell.php` seçili:

![shell.php seçildi](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-03-shell-selected.png)

4) İstek dosya bölümünde `Content-Type: application/octet-stream` başlığını kullandığı için normal yükleme denemesi reddediliyor:

![Yükleme reddedildi](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-04-upload-rejected-octet-stream.png)

5) Burp HTTP geçmişi, manuel değişiklik için temel olarak kullandığımız başarısız `POST /my-account/avatar` isteğini gösteriyor:

![Başarısız avatar yükleme isteğini gösteren Proxy HTTP geçmişi](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-05-proxy-history-avatar-fetch.png)

6) Repeater’da orijinal multipart istek, dosya bölümü için hâlâ `Content-Type: application/octet-stream` gösteriyor:

![octet-stream ile Repeater yükleme isteği](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-06-repeater-upload-octet-stream.png)

7) Bu başlığı `Content-Type: image/jpeg` olarak değiştirdikten sonra sunucu `200 OK` döndürüyor ve
`avatars/shell.php` dosyasının yüklendiğini onaylıyor:

![image/jpeg ile Repeater yükleme isteği](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-07-repeater-upload-image-jpeg.png)

8) Yüklenen dosyayı yeni bir sekmede açmak PHP payload’ını çalıştırıyor ve Carlos’un secret değerini döndürüyor:

![Secret değerini döndüren yüklenmiş web shell](../../assets/imported/ps-web-shell-upload-content-type-bypass/02-08-open-uploaded-shell-secret.png)

## Etki

Dosya yükleme kısıtlamalarını atlatmak doğrudan uzaktan kod çalıştırmaya yol açabilir. Gerçek uygulamalarda bu durum
sunucunun ele geçirilmesine, dosya hırsızlığına, kimlik bilgilerinin çıkarılmasına, kalıcılığa ve iç ağa daha derin
erişime neden olabilir.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: İstemci kontrolündeki meta veriler taklit edilerek sunucuya çalıştırılabilir kod yüklenip çalıştırılabiliyor.

## Öneriler

- Kullanıcının gönderdiği `Content-Type` değerine güvenme.
- Yüklemeleri sunucu tarafında uzantı izin listeleri, MIME doğrulaması ve dosya imzası/içerik kontrolleriyle doğrula.
- Yüklenen dosyaları web kök dizininin dışında sakla ve yalnızca güvenli bir handler üzerinden sun.
- Yükleme dizinlerinde betik çalıştırmayı devre dışı bırak ve saklanan dosya adlarını rastgele hâle getir.

## Düzeltme nasıl test edilir

- `Content-Type: image/jpeg` taklit ederken `.php` yüklemeyi dene ve sunucunun yine de reddettiğini doğrula.
- Alternatif çalıştırılabilir uzantıları ve polyglot payload’ları dene.
- Yükleme dizinindeki dosyaların her zaman zararsız içerik olarak işlendiğini ve asla çalıştırılmadığını doğrula.

## Yeniden Test Planı

- `Content-Type` taklit ederken tekrar `.php` yüklemeyi dene; sunucunun reddettiğini doğrula.
- `/files/avatars/` dizininin betik çalıştıramadığını veya yorumlayamadığını doğrula (yüklemeler yalnızca zararsız içerik olarak işlenmeli).
