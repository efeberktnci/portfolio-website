---
title: "HTTP’ye Detaylı Bakış"
description: "AppSec çıkarımı: çoğu web zafiyeti aslında “HTTP yanlış anlamalarıdır”: verinin nerede yaşadığını karıştırmak (URL, gövde, header’lar), yanlış header’a güvenmek, tarayıcıların ham istemciler gibi davrandığını varsaymak ya da durum geçişlerini doğrulamamak."
---

## Yönetici Özeti
Bu oda HTTP’yi AppSec’te sürekli göreceğin parçalara ayırıyor:

- **İstek/yanıt temelleri** (istemcinin ne gönderdiği, sunucunun ne döndürdüğü)
- **URL anatomisi** (scheme, host, port, path, query string, fragment)
- **Metotlar** (GET/POST/PUT/DELETE) ve durum değişiklikleri açısından ne anlama geldikleri
- **Durum kodları** (başarı, yönlendirmeler, istemci hataları, sunucu hataları)
- **Header’lar** (Host, User-Agent, Content-Type, Content-Length, cookie’ler, önbellekleme)
- **Cookie’ler** (stateless HTTP + oturum takibi)
- Soyut kısımları somutlaştıran küçük bir **istek emülatörü**

AppSec çıkarımı: çoğu web zafiyeti aslında “HTTP yanlış anlamalarıdır”: verinin nerede yaşadığını karıştırmak (URL, gövde, header’lar), yanlış header’a güvenmek, tarayıcıların ham istemciler gibi davrandığını varsaymak ya da durum geçişlerini doğrulamamak.

---

## Kanıtlar (1–10) + derinlemesine analiz

### 1) HTTP ve HTTPS (TLS tehdit modelini neden değiştirir)
![01](../../../assets/imported/thm-http-in-detail/M3-02-01.png)

Ne görüyorsun:
- Bir “What is HTTP?” girişi ve HTTPS ile kısa bir karşılaştırma.
- Sağda, sahte bir web sitesiyle etkileşime girdiğin gömülü bir lab sayfası.

İçselleştirilmesi gereken temel kavramlar:
- **HTTP**, uygulama katmanında **düz metindir**. Yol üzerindeki herkes (aynı Wi‑Fi, ISS, proxy) trafiği potansiyel olarak görebilir/değiştirebilir.
- **HTTPS = TLS üzerinden HTTP**. TLS şunları sağlar:
  - gizlilik (dinleme çok daha zorlaşır),
  - bütünlük (değişiklik tespit edilebilir),
  - sunucu kimlik doğrulaması (sertifikalar geçerliyse hangi sunucuyla konuştuğunu *bilirsin*).

AppSec açısı:
- HTTPS uygulama hatalarını düzeltmez ama birçok ağ katmanı saldırısını engeller (basit dinleme, injection, açık Wi‑Fi’da oturum ele geçirme).
- “HTTPS’i zorunlu kıl + HSTS” uygulamasının temel hijyen sayılmasının nedeni budur.

---

### 2) İstekler ve yanıtlar + URL yapısı (veri nerelerde bulunabilir)
![02](../../../assets/imported/thm-http-in-detail/M3-02-02.png)

Ne görüyorsun:
- “Requests and responses” bağlamı ve tam bir URL ayrıştırması:
  - scheme, userinfo, host, port, path, query string, fragment.
- “metot + versiyon + istenen sayfa” şeklinde çerçevelenmiş basit bir istek örneği: `GET / HTTP/1.1`.

Bu neden önemli (pratikte):
- Bir web uygulamasını test ederken ya da exploit ederken aynı girdi birden fazla yere düşebilir:
  - URL path: `/product/123`
  - query string: `?id=123`
  - istek gövdesi: `id=123`
  - header’lar: `Host: ...`, `Referer: ...`, özel header’lar

AppSec açısı:
- Zafiyetler çoğu zaman bu konumlar arasındaki parse farklılıklarından doğar (ör. “path tabanlı routing” ile “query tabanlı mantık”).
- Birçok erişim kontrolü hatası, sunucunun kullanıcı kontrolündeki bir header’a (`X-Forwarded-For` gibi) kimlik ya da yetki kaynağı olarak güvenmesinden kaynaklanır.

---

### 3) Ham istek/yanıt örnekleri (wire formatını okumayı öğrenmek)
![03](../../../assets/imported/thm-http-in-detail/M3-02-03.png)
![04](../../../assets/imported/thm-http-in-detail/M3-02-04.png)

### 4) İstekleri/header’ları yorumlamak (Host, User-Agent, Referer)
İstek örneği klasik header’ları gösteriyor:
- **Host**: HTTP/1.1’de zorunlu; sunucuya hangi sanal host’u/siteyi istediğini söyler.
- **User-Agent**: istemciyi tanımlar; güvenlik kararlarında asla güvenilmemelidir.
- **Referer**: önceki sayfayı belirtir; analitik için faydalıdır ama birçok senaryoda saldırgan tarafından kontrol edilebilir.

Yanıt örneği şunları pekiştiriyor:
- **Durum satırı** (`HTTP/1.1 200 OK`) sonucu bildirir.
- **Server** header’ı bazen yazılım/versiyon bilgisini sızdırır (bilgi ifşası riski).
- **Content-Type** tarayıcıya gövdeyi nasıl yorumlayacağını söyler.
- **Content-Length** istemciye kaç byte bekleyeceğini söyler.

AppSec açısı:
- Ham HTTP’yi hızlı okuyabilmek; auth/oturum akışlarını debug etmek, bug’ları yeniden üretmek ve inandırıcı kanıt yazmak için şarttır.

---

### 5) HTTP metotları (GET/POST/PUT/DELETE) ve “güvenli ve güvensiz” işlemler
![05](../../../assets/imported/thm-http-in-detail/M3-02-05.png)

Ne görüyorsun:
- Yaygın metotların listesi ve işlemleri metotlarla eşleştiren bir quiz.

Metotlar hakkında nasıl düşünmeli (ezberlemekten daha önemli):
- **GET** güvenli/idempotent olmalı: durum değiştirmek değil, veri almak için.
- **POST** genellikle bir şey oluşturur ya da durum değişikliği tetikler (login, kayıt oluşturma, dosya yükleme).
- **PUT/PATCH** genellikle veriyi günceller.
- **DELETE** veriyi siler.

AppSec açısı:
- CSRF riski genellikle durum değiştiren metotlara (POST/PUT/DELETE) bağlıdır.
- Durum değişiklikleri için GET kullanmak tehlikelidir çünkü:
  - önbelleğe alınabilir,
  - prefetching ile tetiklenebilir,
  - görsellerin/linklerin içine gömülebilir.

---

### 6) Cookie’ler (stateless HTTP neden yine de seni “hatırlar”)
![06](../../../assets/imported/thm-http-in-detail/M3-02-06.png)
![07](../../../assets/imported/thm-http-in-detail/M3-02-07.png)

### 7) Cookie yaşam döngüsü (Set-Cookie → tarayıcı depolaması → Cookie header’ı)
Bu bölüm gerçek hayatta çok yaygın bir akışı görselleştiriyor:
- İstemci bir sayfa ister.
- Sunucu `Set-Cookie: ...` ile yanıt verir.
- Tarayıcı bunu saklar ve sonraki isteklere otomatik olarak `Cookie: ...` şeklinde ekler.

Güvenlik açısından önemli olanlar:
- Cookie’ler “sihirli bir kimlik doğrulama” değildir; istemcide saklanan ve otomatik olarak tekrar gönderilen key/value verilerinden ibarettir.
- Cookie bir oturum kimliği içeriyorsa ve çalınırsa, saldırgan çoğu zaman onu tekrar kullanabilir (session hijack).

AppSec açısı:
- Gerçek uygulamalarda önemli cookie öznitelikleri:
  - `HttpOnly` (JS erişimini azaltır),
  - `Secure` (yalnızca HTTPS üzerinden),
  - `SameSite` (CSRF’i azaltır),
  - `Path/Domain` kapsamı.

---

### 8) Durum kodları (sunucu sonuçları nasıl bildirir)
![08](../../../assets/imported/thm-http-in-detail/M3-02-08.png)

Ne görüyorsun:
- Durum kodlarını aralıklara (1xx–5xx) göre gruplayan bir tablo ve yaygın kodların listesi.

Bunu pratikte nasıl kullanırsın:
- **2xx**: başarı (ama “başarı” yine de “mantık hatası” anlamına gelebilir).
- **3xx**: yönlendirme (auth akışlarında sıkça önemlidir).
- **4xx**: istemci taraflı hata (hatalı istek, kimlik doğrulanmamış, yasaklı, bulunamadı).
- **5xx**: sunucu taraflı hata (çökme, yanlış yapılandırma, aşırı yük).

AppSec açısı:
- **401 ile 403**’ü ayırt et:
  - 401: “kimliğin doğrulanmadı”
  - 403: “kimliğin doğrulandı ama yetkin yok”
- Sık görülen 5xx’ler istismar edilebilir hata yönetimi ya da girdi işleme zayıflıklarına işaret edebilir (gerçek sistemlerde çoğu zaman stack trace de sızdırır).

---

### 9) Durum kodu quiz’i (senaryoları doğru kodla eşleştirmek)
![09](../../../assets/imported/thm-http-in-detail/M3-02-09.png)

Bu neden önemli:
- “Gerçek durumları” kod ailelerine bağlamaya zorluyor:
  - kaynak oluşturma → 201
  - eksik sayfa → 404
  - uygulama çökmesi → 500
  - giriş yapmadan profil düzenleme → 401 (ya da tasarıma göre 403)

AppSec açısı:
- Keşif aşamasında tutarsız durum kodları çoğu zaman bilgi sızdırır (ör. kullanıcı adı enumeration’ı, gizli endpoint’ler).
- Testlerde durum kodları, kontrolün nerede uygulandığına dair hızlı sinyallerdir.

---

### 10) İstek emülatörü (tarayıcı gibi değil, istemci gibi düşünmek)
![10](../../../assets/imported/thm-http-in-detail/M3-02-10.png)

Ne görüyorsun:
- Farklı HTTP istekleri (GET/POST/PUT/DELETE) gönderip yanıtı görebildiğin yerleşik bir araç.
- Bu, aslında öğrenme için basitleştirilmiş bir “mini Burp”.

Ne öğretiyor:
- Tarayıcılar birçok ayrıntıyı gizler; bir istek aracı kullanmak şunları görmeni sağlar:
  - tam path,
  - header’lar,
  - gövde parametreleri,
  - ve ham yanıt.

AppSec açısı:
- Burp Suite ile kullandığın düşünce yapısı tam olarak bu:
  - bir isteği yakala,
  - her seferinde tek bir şeyi değiştir,
  - yanıttaki farkları gözlemle,
  - ve yeniden üretilebilir bir vaka oluştur.

---

## Özet (yanımda götürdüklerim)
- Bir URL’yi parçalarına ayırabiliyor ve her girdinin nerede yaşadığını biliyorum.
- Ham HTTP isteklerini ve yanıtlarını okuyup açıklayabiliyorum.
- Cookie’lerin stateless HTTP üzerine “durumu” nasıl eklediğini anlıyorum.
- Durum kodlarını kimlik doğrulama/yetkilendirme ile uygulama hataları arasında ayrım yapan sinyaller olarak yorumlayabiliyorum.

---

- [TryHackMe odası](https://tryhackme.com/room/httpindetail)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M3-02-HTTP_in_Detail.md)
