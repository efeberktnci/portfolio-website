---
title: "Yerel sunucuya karşı temel SSRF (iç ağ taraması 192.168.0.X:8080)"
description: "Burada SSRF, bilinen tek bir uç noktaya doğrudan erişmek için değil, iç servis keşfi için kullanılıyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar, temel SSRF laboratuvarıyla aynı zafiyetli `stockApi` örüntüsünü kullanıyor; ancak yönetim arayüzü artık
`localhost`’ta değil. Bunun yerine `192.168.0.X` iç aralığında bir yerde, `8080` portunda barındırılıyor.

Hedef: arka ucu iç alt ağı taramak için kötüye kullanmak, `/admin` sunan host’u bulmak ve SSRF’i yeniden kullanarak
`carlos`’u silmek.

## Genel bakış (neden çalışıyor)

Burada SSRF, bilinen tek bir uç noktaya doğrudan erişmek için değil, **iç servis keşfi** için kullanılıyor. Arka uç
saldırganın kontrol ettiği URL’leri getirmeye istekli olduğundan, iç aralığı tek tek deneyip hangi yanıtın genel
hata yanıtlarından farklı göründüğünü gözlemleyebiliriz.

Burp Intruder bu laboratuvarda işe yarıyor; çünkü zafiyetli istek örüntüsü aynı kalırken yalnızca bir oktet değişiyor:

`stockApi=http://192.168.0.X:8080/admin`

Yanıt veren host belirlendikten sonra saldırı, daha basit SSRF laboratuvarındakiyle aynı şekilde devam ediyor: yönetim sayfasını getir,
silme yolunu bul ve zafiyetli stok kontrol özelliği üzerinden tetikle.

## Özet

Stok kontrol özelliği, kullanıcının kontrol ettiği bir parametreden (`stockApi`) bir URL getiriyor. Bunu kötüye kullanarak
arka ucu, `8080` portunda bir yönetim arayüzü için `192.168.0.X` iç aralığını taramaya zorlayabilir, ardından bulunan
iç yönetim uç noktasını `carlos`’u silmek için kullanabiliriz.

## Yeniden Üretme Adımları

1. Stok kontrol isteğini (`POST /product/stock`) Burp’te yakalayın ve Intruder’a gönderin.
2. İstek gövdesinde Intruder konumunu IP’nin son oktetine yerleştirin ve hedef örüntüyü oluşturun:
   - `stockApi=http://192.168.0.§x§:8080/admin`
3. Payload’ı `1`’den `255`’e kadar ilerleyecek şekilde yapılandırın.
4. Saldırıyı başlatın ve bir yanıt gerçek yönetim sayfası olarak öne çıkana kadar yanıt uzunluğunu/durumunu/içeriğini karşılaştırın.
5. Bulunan host’a doğrudan bir SSRF isteği gönderin:
   - `stockApi=http://192.168.0.<hit>:8080/admin`
6. Dönen yönetim sayfasından `carlos` için silme işlemini belirleyin.
7. Silme işlemini SSRF üzerinden tetikleyin:
   - `stockApi=http://192.168.0.<hit>:8080/admin/delete?username=carlos`
8. İsteğin başarılı olduğunu ve laboratuvarın çözüldüğünü doğrulayın.

## Kanıt

1) Alt ağ taramasına dönüştürülmeden önce yakalanan temel stok kontrol isteği:

![Burp’te yakalanan temel stok kontrol isteği](../../assets/imported/ps-basic-ssrf-internal-scan-admin-8080/04-ssrf-02-01-stock-check-capture-v2.png)

2) `192.168.0.X:8080/admin` içindeki son okteti kaba kuvvetle denemek için yapılandırılmış Burp Intruder:

![192.168.0.X:8080 taraması için yapılandırılmış Intruder](../../assets/imported/ps-basic-ssrf-internal-scan-admin-8080/04-ssrf-02-02-intruder-setup.png)

3) Intruder sonuçları, yönetim panelini sunan iç host’u belirleyen aykırı yanıtı ortaya çıkarıyor:

![Bulunan iç host’u öne çıkaran Intruder sonuçları](../../assets/imported/ps-basic-ssrf-internal-scan-admin-8080/04-ssrf-02-03-intruder-range-scan.png)

4) Bulunan host doğrudan kullanıldıktan sonra SSRF yanıtı iç yönetim sayfasını döndürüyor:

![Bulunan iç host’un açığa çıkardığı yönetim arayüzü](../../assets/imported/ps-basic-ssrf-internal-scan-admin-8080/04-ssrf-02-04-admin-found.png)

5) Son SSRF isteği `carlos` için yönetici silme işlemini tetikliyor:

![İç host’ta silme işlemini tetikleyen SSRF isteği](../../assets/imported/ps-basic-ssrf-internal-scan-admin-8080/04-ssrf-02-05-delete-carlos.png)

## Etki

SSRF; iç ağ keşfi, gizli servislere erişim, iç yönetim arayüzleri üzerinden yetki yükseltme ve bulut meta veri
kötüye kullanımı için kullanılabilir. Saldırgan sunucuya iç host’ları taratıp onlarla konuşturabildiğinde saldırı
yüzeyi, herkese açık uygulamanın kendisinden çok daha büyük hâle gelir.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: İç ağa erişilebilirlik, ayrıcalıklı iç yönetim erişimi ve yıkıcı bir işlemle birleşiyor.

## Öneri

- Dışarıya giden hedefleri izin listesine alın ve çözümlenen IP’nin özel, loopback veya link-local olmadığını doğrulayın.
- Yönlendirme hedeflerini yeniden doğrulayın ve gereksiz yönlendirmeleri kapatın.
- Uygulamanın iç alt ağlara veya meta veri uç noktalarına ulaşamaması için çıkış (egress) filtrelemesi uygulayın.
- Mümkün olduğunda ham URL’ler yerine dolaylı tanımlayıcıları tercih edin.

## Düzeltme nasıl test edilir

- `192.168.0.0/16`, `10.0.0.0/8` ve `172.16.0.0/12` gibi özel aralıkların engellendiğini doğrulayın.
- Özel IP’lere giden alternatif kodlamaları ve yönlendirme zincirlerini test edin.
- Özelliğin hâlâ yalnızca hedeflenen stok arka ucu için çalıştığını doğrulayın.

## Yeniden Test Planı

- `192.168.0.0/16`, `10.0.0.0/8` ve `172.16.0.0/12` gibi özel aralıklara giden isteklerin engellendiğini doğrulayın.
- Yalnızca beklenen stok servisi hedeflerinin erişilebilir kaldığını doğrulayın.
