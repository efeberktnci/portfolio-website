---
title: "Yerel sunucuya karşı temel SSRF"
description: "Zafiyetli parametre stockApi. Uygulama onu bilinen bir stok arka ucuyla sınırlamak yerine, hedef URL’nin tamamını kullanıcının kontrolüne bırakıyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar, kullanıcının verdiği bir URL’den veri çeken bir stok kontrol özelliği sunuyor.

Hedef: bu özelliği `localhost`’a yönelik sunucu tarafı bir isteğe dönüştürmek, iç yönetim paneline erişmek ve
`carlos` kullanıcısını silmek.

## Genel bakış (neden çalışıyor)

Zafiyetli parametre `stockApi`. Uygulama onu bilinen bir stok arka ucuyla sınırlamak yerine, hedef URL’nin tamamını
kullanıcının kontrolüne bırakıyor. İstek arka uç sunucusu tarafından yapıldığı için, dış saldırganın tarayıcısından değil,
sunucunun iç ağdaki konumundan çıkıyor.

Bu, güven sınırını tamamen değiştiriyor. `http://localhost/admin` gibi uç noktalar normalde yalnızca yerel makineden
erişilebilir olacak şekilde tasarlanır; ama SSRF, saldırganın bu istekleri uygulamanın kendisine yaptırmasına olanak tanıyor.

## Özet

Stok kontrol özelliği, kullanıcının kontrol ettiği bir URL parametresi (`stockApi`) alıyor ve arka uç bunu sunucu tarafında
getiriyor. Bu URL’yi `http://localhost/admin` olarak değiştirerek sunucuyu yalnızca içeriden erişilebilen bir yönetim arayüzüne
erişmeye zorlayabiliyoruz. Oradan `carlos` için silme işlemini tetikleyebiliyoruz.

## Yeniden Üretme Adımları

1. Stok kontrol isteğini (`POST /product/stock`) Burp’te yakalayın.
2. Arka uçta veri çeken `stockApi` parametresini belirleyin.
3. Normal stok servisi URL’sini iç yönetim uç noktasıyla değiştirin:
   - `stockApi=http://localhost/admin`
4. Değiştirilmiş isteği gönderin ve yanıt gövdesini inceleyin.
5. Yanıtın artık iç yönetim sayfasını ve `carlos`’u silmek için kullanılan bağlantıyı veya yolu içerdiğini doğrulayın.
6. Doğrudan silme uç noktasını hedefleyen ikinci bir SSRF isteği gönderin:
   - `stockApi=http://localhost/admin/delete?username=carlos`
7. İsteğin başarılı olduğunu ve laboratuvarın çözüldüğünü doğrulayın.

## Örnek istismar akışı

```http
POST /product/stock
stockApi=http://localhost/admin
```

Ardından:

```http
POST /product/stock
stockApi=http://localhost/admin/delete?username=carlos
```

## Kanıt

1) Manipülasyondan önce Burp’te yakalanan temel stok kontrol isteği:

![Temel stok kontrol isteği (Burp’te yakalandı)](../../assets/imported/ps-basic-ssrf-against-the-local-server/01-stock-check-request.png)

2) Stok arka uç URL’si `http://localhost/admin` ile değiştirildikten sonra uygulama, stok kontrol özelliği üzerinden iç
yönetim panelini döndürüyor:

![localhost’a SSRF ile alınan yönetim arayüzü](../../assets/imported/ps-basic-ssrf-against-the-local-server/02-localhost-admin-panel.png)

3) `carlos` için silme işlemini çağırmak üzere ikinci bir SSRF isteği kullanılıyor ve yanıt, işlemi doğrulayan
yönetim tarafı yönlendirmesini gösteriyor:

![Silme işlemini tetikleyen SSRF isteği ve 302 yönlendirmesi](../../assets/imported/ps-basic-ssrf-against-the-local-server/03-delete-carlos-redirect.png)

## Etki

SSRF; yönetim panelleri, iç API’ler, yalnızca localhost’a açık araçlar ve bulut meta veri uç noktaları gibi yalnızca
içeriden erişilebilen servislere erişim sağlayabilir. Gerçek ortamlarda bu sıklıkla yetki yükseltmeye, gizli bilgi
ifşasına, yanal harekete ve altyapının ele geçirilmesine yol açar.

## Önem Derecesi

- Derece: Yüksek (iç hedefe göre çoğu zaman Kritik)
- Gerekçe: Saldırgan kontrollü sunucu tarafı istekler iç ayrıcalıklı uç noktalara ulaşıyor ve yönetici işlemleri yapıyor.

## Öneri

- Dışarıya giden hedefleri izin listesine alın ve çözümlenen IP’nin loopback, özel veya link-local olmadığını doğrulayın.
- Sunucu tarafı veri çekme özelliklerinde yönlendirmeleri kapatın veya sıkı biçimde doğrulayın.
- Uygulama sunucusunun bu özellik üzerinden iç yönetim servislerine erişememesi için ağ çıkış (egress) kontrolleri ekleyin.
- Ham kullanıcı URL’leri yerine dolaylı kaynak tanımlayıcılarını tercih edin.

## Düzeltme nasıl test edilir

- `localhost`, `127.0.0.1`, `::1` ve özel IP hedeflerini deneyin ve isteklerin engellendiğini doğrulayın.
- Kodlanmış veya alternatif localhost biçimlerini test ederek tutarlı biçimde reddedildiklerini doğrulayın.
- Stok kontrol özelliğinin yalnızca hedeflenen stok arka ucuna erişebildiğini doğrulayın.

## Yeniden Test Planı

- `localhost`, `127.0.0.1` ve özel IP aralıklarına yapılan isteklerin engellendiğini doğrulayın.
- Yalnızca onaylı stok uç noktalarından veri çekilebildiğini ve yanıtların doğrulandığını doğrulayın.
