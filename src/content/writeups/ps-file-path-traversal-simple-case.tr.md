---
title: "Dosya yolu geçişi (path traversal), basit örnek"
description: "Arka uç, şuna benzer normal bir istek bekliyor:"
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar, dosya yolunu doğrudan kullanıcının kontrol ettiği `filename` parametresinden okuyan bir görsel yükleme işlevi içeriyor.
Uygulama yolu hedeflenen görsel diziniyle düzgün biçimde sınırlamadığı için, geçiş (traversal) dizileri bu dizinin dışına çıkıp
sunucudaki herhangi bir dosyaya ulaşabiliyor.

Hedef: `filename` parametresini değiştirerek `/etc/passwd` dosyasını almak.

## Genel bakış (neden çalışıyor)

Arka uç, şuna benzer normal bir istek bekliyor:

```http
GET /loadImage?filename=218.png
```

Uygulama verilen değeri kanonik bir doğrulama yapmadan doğrudan bir dosya sistemi yoluna eklerse, `../` gibi geçiş
dizileri görseller dizininden kaçabilir. Bu laboratuvarda bu, `/etc/passwd` dosyasının doğrudan okunmasına izin veriyor.

## Özet

Uygulama ürün görsellerini kullanıcının kontrol ettiği bir `filename` parametresiyle getiriyor. Sunucu yolu doğrulamadığı
veya kısıtlamadığı için saldırgan, geçiş dizileriyle dosya sisteminden herhangi bir dosyayı alabilir.

## Yeniden Üretme Adımları (üst düzey)

1. Bir ürün görselini getiren isteği Burp’te yakalayın.
2. Kullanıcının kontrol ettiği `filename` parametresini belirleyin.
3. Normal görsel adını `../../../etc/passwd` geçiş payload’ıyla değiştirin.
4. İsteği iletin ve yanıt gövdesini inceleyin.
5. Yanıtın `/etc/passwd` içeriğini barındırdığını doğrulayın; bu laboratuvarı çözer.

### Örnek zafiyetli istek

```http
GET /loadImage?filename=../../../etc/passwd HTTP/2
Host: <lab-host>
```

## Kanıt

İstek:
- `GET https://<lab-host>/loadImage?filename=../../../etc/passwd`

Yanıt göstergeleri:
- `HTTP/2 200 OK`
- Gövde `root:x:0:0:...` benzeri satırlar içeriyor

## Etki

Keyfi dosya okuma; gizli bilgileri, yapılandırma dosyalarını, kaynak kodunu ve sonraki ele geçirme adımlarına olanak
tanıyabilecek işletim sistemi düzeyindeki bilgileri açığa çıkarabilir.

## Önem Derecesi

- Derece: Yüksek
- Gerekçe: Sunucu dosya sisteminden doğrudan hassas dosya ifşası.

## Öneri

- Dolaylı referanslar (görsel ID’leri) kullanın ve bunları sunucu tarafında güvenli dosya yollarına eşleyin.
- Dosyaya erişmeden önce çözümlenen yolu kanonik hâle getirip doğrulayın.
- Son çözümlenen yolun izin listesindeki yükleme/görsel dizini içinde kalmasını zorunlu kılın.
- Geçiş payload’ları, kodlanmış geçiş ve Windows yol varyantları için regresyon testleri ekleyin.

## Yeniden Test Planı

- `../`, URL kodlanmış geçiş ve Windows tarzı geçiş gibi payload’ların görsel dizininden kaçamadığını doğrulayın.
- Yalnızca beklenen görsel dosyalarının yüklenebildiğini ve keyfi sunucu dosyalarının asla döndürülmediğini doğrulayın.
