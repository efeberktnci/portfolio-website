---
title: "Path traversal ile keyfi dosya okuma"
description: "Path traversal, uygulama kullanıcının verdiği bir dosya adına veya yol parçasına güvenip onu düzgün doğrulama yapmadan sunucu tarafındaki bir temel yola eklediğinde ortaya çıkar."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy (laboratuvar/materyal)
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar, dosya sunan bir uç noktanın, dosya sistemi yolunu doğrudan kullanıcının kontrol ettiği bir parametreden
okuduğunda nasıl zafiyetli hâle gelebileceğini gösteriyor.

Hedef: hedeflenen dizinden kaçmak için geçiş dizilerini kullanmak ve `/etc/passwd` gibi keyfi bir dosyayı okumak.

## Genel bakış (neden çalışıyor)

Path traversal, uygulama kullanıcının verdiği bir dosya adına veya yol parçasına güvenip onu düzgün doğrulama yapmadan
sunucu tarafındaki bir temel yola eklediğinde ortaya çıkar. Arka uç `../` gibi dizileri kabul ederse saldırgan dizin
ağacında yukarı çıkabilir ve hedeflenen klasörün dışındaki dosyalara ulaşabilir.

Örneğin normalde şunu sunan bir uç nokta:

```http
GET /loadImage?filename=218.png
```

şunu da kabul ederse zafiyetli hâle gelebilir:

```http
GET /loadImage?filename=../../../etc/passwd
```

## Özet

Bir uygulama, kullanıcının kontrol ettiği `filename` parametresini düzgün doğrulamadan bir temel dizine ekleyerek dosya
sistemi yolu oluşturduğunda saldırgan, `../` gibi geçiş dizileriyle hedeflenen klasörün dışındaki dosyaları
okuyabilir.

## Yeniden Üretme Adımları

1. Bir dosyayı adıyla getiren bir uç nokta belirleyin, örneğin:
   - `/loadImage?filename=218.png`
2. İsteği Burp’te yakalayın veya yeniden gönderin.
3. Normal dosya adını bir geçiş payload’ıyla değiştirin:
   - `../../../etc/passwd`
4. Değiştirilmiş isteği gönderin.
5. Yanıtın `/etc/passwd` içeriğini barındırdığını doğrulayın; bu keyfi dosya okumayı kanıtlar.

## Örnek istek

```http
GET /loadImage?filename=../../../etc/passwd HTTP/2
Host: <lab-host>
```

## Kanıt

Örnek istek örüntüsü:
- `GET https://<lab-host>/loadImage?filename=../../../etc/passwd`

Beklenen yanıt göstergeleri:
- `HTTP/2 200 OK`
- Gövde `root:x:0:0:...` gibi işletim sistemi tarzı hesap kayıtları içeriyor

## Etki

Keyfi dosya okuma; kimlik bilgilerini, API anahtarlarını, yapılandırma dosyalarını, kaynak kodunu, işletim sistemi
meta verilerini ve kimlik doğrulama atlatma, RCE zincirleri veya yanal hareket gibi sonraki saldırılara olanak
tanıyabilecek gizli bilgileri açığa çıkarabilir.

## Önem Derecesi

- Derece: Yüksek (neyin okunabildiğine göre çoğu zaman Yüksek/Kritik)
- Gerekçe: Sunucu tarafındaki hassas dosyalara doğrudan erişim.

## Öneri

- Kullanıcı girdisini doğrudan dosya sistemi yollarına eklemeyin.
- Son çözümlenen yolu kullanmadan önce kanonik hâle getirip doğrulayın.
- Ham kullanıcı yolları yerine izin verilen dosya tanımlayıcılarından oluşan bir izin listesi uygulayın.
- Dolaylı referanslar kullanmayı ve dosyaları herkese açık konumların dışında saklamayı değerlendirin.

## Düzeltme nasıl test edilir

- `../`, URL kodlanmış geçiş, çift kodlanmış geçiş ve Windows tarzı `..\\` payload’larını yeniden deneyin.
- Çözümlenen yolun hedeflenen dizinden asla kaçmadığını doğrulayın.
- Yalnızca açıkça izin verilen dosyaların sunulabildiğini doğrulayın.

## Yeniden Test Planı

- Geçiş dizilerinin (`../`, URL kodlanmış varyantlar, Windows `..\\`) artık hedeflenen dizinden kaçamadığını doğrulayın.
- Yalnızca izin verilen dosya ID’lerinin/adlarının alınabildiğini ve erişimin yetkilendirildiğini doğrulayın.
