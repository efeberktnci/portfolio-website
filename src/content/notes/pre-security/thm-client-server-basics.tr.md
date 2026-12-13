---
title: "İstemci-Sunucu Temelleri"
description: "Bu oda, İnternet’teki servislerin nasıl çalıştığına dair istemci-sunucu modelini kullanarak pratik bir zihinsel model oluşturuyor:"
---

## Yönetici Özeti

Bu oda, İnternet’teki servislerin nasıl çalıştığına dair **istemci-sunucu modelini** kullanarak pratik bir zihinsel model oluşturuyor:

- Bir **istemci** (tarayıcın/uygulaman) isteği başlatır.
- Bir **sunucu** bir servisi barındırır ve yanıt verir.
- Bir **protokol** kullanılan “dili” tanımlar (ör. HTTP/HTTPS).
- Bir **port**, bir host üzerinde hangi servise ulaşmak istediğini belirtir (ör. 80/443).
- **DNS**, insan dostu isimleri (domain’leri) IP adreslerine eşler.

Ana çıkarım: “bir web sitesini açtığında” tarayıcın *tek bir dosya* çekmez; genellikle birden fazla istekle **birden çok kaynak** (HTML, CSS, JS, görseller, ikonlar) çeker ve geliştirici araçları bu trafiği görmene ve hata ayıklamana yardımcı olur.

---

## Kanıtlar (1-8)

### 1) Oda girişi + öğrenme hedefleri
![M4-03-01 Giriş ve hedefler](../../../assets/imported/thm-client-server-basics/M4-03-01-intro-objectives.png)

Bu açılış ekran görüntüsü odayı, sistemlerin birbiriyle nasıl konuştuğuna dair “yüzeysel ama temel” bir başlangıç olarak çerçeveliyor. Öğrenme hedefleri, ileride her web/güvenlik konusunda tekrar tekrar kullanacağımız terimleri birebir listeliyor:

- **İstemci**: isteği yapan taraf (tarayıcı/uygulama).
- **Sunucu**: yanıt veren taraf (servis barındıran host).
- **Protokol**: iletişim kuralları.
- **Port**: bir host üzerindeki servis tanımlayıcısı.
- **DNS**: isim → IP çözümlemesi.
- **Ağ**: uç noktaları birbirine bağlayan “taşıma ortamı”.

AppSec açısından bu önemli, çünkü ileride triage edeceğin neredeyse her bug (kimlik doğrulama sorunları, injection, SSRF, IDOR, CSRF vb.) aslında sunucu tarafı mantığına çarpan “sadece HTTP istekleri”dir; bu yüzden istekleri okumakta ve nereye gittiklerini anlamakta rahat olman gerekir.

---

### 2) “Pizzacı” benzetmesi (kavramları gerçek hayatla eşlemek)
![M4-03-02 Pizza benzetmesine genel bakış](../../../assets/imported/thm-client-server-basics/M4-03-02-pizza-analogy-overview.png)

Bu ekran görüntüsü istemci-sunucu modelini sezgisel hâle getirmek için basit bir benzetme kullanıyor:

- **İstemci**, sipariş veren müşteridir.
- **Sunucu**, siparişi hazırlayan dükkândır.
- Bir **istek**, “X istiyorum” demektir.
- Bir **yanıt**, “Al sana X (ya da bir hata)” demektir.
- Bir **protokol**, üzerinde anlaşılmış formattır (“burada sipariş böyle verilir”).
- Bir **port**, dükkânda belirli bir tezgâhı/sırayı seçmek gibidir (hangi servisle konuştuğun).
- **DNS**, dükkânın fiziksel koordinatlarını ezberlemek yerine adını (“Pizza Place”) kullanmak gibidir.

Bu benzetme önemli, çünkü gerçek sistemlerde sorun giderirken genellikle şunları sorarsın:

1) İstemci kim?
2) Hangi sunucuyla/servisle iletişim kuruluyor?
3) Hangi protokol üzerinden?
4) Hangi port’ta?
5) İsim/IP çözümlemesi (DNS) doğru mu?

---

### 3) Servis tanımlama: protokol + port + DNS
![M4-03-03 İstek/yanıt + protokol/port/DNS](../../../assets/imported/thm-client-server-basics/M4-03-03-request-response-protocol-port-dns.png)

Burada oda benzetmeyi ağ gerçekliğine dönüştürüyor:

- Bir **sunucu aynı anda birden çok servis çalıştırabilir** (web sunucusu, SSH, veritabanı vb.).
- **Port numarası**, istemcinin hangi servise ulaşmaya çalıştığını sunucuya söyler.
- **Protokol**, konuşmanın nasıl görünmesi gerektiğini tanımlar (HTTP mi, HTTPS mi, başka bir şey mi).
- **DNS** vardır, çünkü insanlar isimleri tercih eder ama bilgisayarlar trafiği IP adreslerine göre yönlendirir.

Alttaki soru bloğu (cevapları burada bilerek tekrar etmiyorum) şunları belirlemen gerektiğini pekiştiriyor:

- **Sunucu adresi** (domain/IP),
- İstediğin **servis**,
- O servisle ilişkili **port**.

AppSec açısından şunları düşünmeye burada başlıyorsun:

- “Gerçekte hangi endpoint’e istek gidiyor?”
- “İstek hedeflenen sisteme mi gidiyor, yoksa başka bir yere yönlendiriliyor/proxy’leniyor mu?”

---

### 4) Pratikte web iletişimi: HTTP/HTTPS ve durumsuzluk
![M4-03-04 HTTP komutları ve durumsuzluk](../../../assets/imported/thm-client-server-basics/M4-03-04-http-commands-and-state.png)

Bu bölüm **HTTP/HTTPS**’i baskın web protokolü olarak tanıtıyor ve önemli bir özelliği öne çıkarıyor: **HTTP durumsuzdur (stateless)**.

Pratikte “durumsuz” şu anlama gelir:

- Her istek “bağımsız” olarak işlenir.
- Uygulama **cookie**, **session** veya **token** gibi mekanizmalarla durum eklemediği sürece sunucu önceki istekleri otomatik olarak “hatırlamaz”.

Güvenlik açısından neden önemli:

- Kimlik doğrulama genellikle “durumu yeniden oluşturmak” için session cookie’leri/token’larla uygulanır.
- Birçok zafiyet, durumla ilgili varsayımların kırılmasını içerir:
  - Session fixation / hijacking
  - CSRF (tarayıcı cookie’leri otomatik gönderir)
  - Eksik yetkilendirme kontrolleri (sunucu istemci durumuna fazla güvenir)

Ekran görüntüsünde yaygın **HTTP metotları** da listeleniyor (GET, POST, PUT, DELETE vb.). Başlangıç seviyesinde bile bunları niyetle ilişkilendirmelisin:

- **GET** = veri getirme (iyi bir tasarımda güvenli/yan etkisiz olmalı).
- **POST/PUT/PATCH/DELETE** = durumu değiştirme (kimlik doğrulama + doğrulama beklediğin yer).

---

### 5) HTTP istek/yanıt akışı (GET → 200 OK)
![M4-03-05 HTTP GET akış diyagramı](../../../assets/imported/thm-client-server-basics/M4-03-05-http-get-flow-diagram.png)

Bu diyagram bir sayfanın yüklenmesindeki en basit “mutlu yolu” gösteriyor:

1) İstemci bir kaynak için HTTP **GET** isteği gönderir (ör. `/index.html`).
2) Sunucu bir **durum kodu** (ör. `200 OK`) ve istenen içerikle yanıt verir.

İçselleştirilmesi gereken iki önemli nokta:

- URL yolu (`/index.html` gibi) “sadece metin” değildir; sunucu tarafında bir route’a veya dosyaya karşılık gelir.
- Durum kodları hata ayıklama için hızlı sinyallerdir:
  - `200` başarılı
  - `301/302` yönlendirme
  - `401/403` kimlik doğrulama/yetki sorunu
  - `404` bulunamadı
  - `500` sunucu hatası

İleride AppSec writeup’larında bu kodları sürekli kanıt olarak kullanacaksın (“302, login yönlendirmesine işaret ediyor”, “403, erişim kontrolünün devreye girdiğini gösteriyor” vb.).

---

### 6) Gerçek trafik: DevTools Network sekmesi birden çok istek gösteriyor
![M4-03-06 DevTools Network sekmesi](../../../assets/imported/thm-client-server-basics/M4-03-06-devtools-network-tab.png)

Teorinin “gerçeğe” dönüştüğü an burası.

Network sekmesi, bir siteyi yüklemenin genellikle **birden çok GET isteği** tetiklediğini gösteriyor, örneğin:

- `index.html` (ana HTML dokümanı)
- `styles.css` (CSS stil dosyası)
- `script.js` (JavaScript)
- `favicon.ico` (site ikonu)

Bu, güvenlik testi için son derece önemli, çünkü:

- Her istek bir saldırı yüzeyidir (parametreler, header’lar, cookie’ler, origin’ler).
- Bazı zafiyetler yalnızca “ikincil” endpoint’lerde ortaya çıkar (JS bundle’ları, API çağrıları, takip pikselleri).
- Network şelalesini (waterfall) gözlemlemek, front-end’in gerçekte ne yaptığını anlamana yardımcı olur.

---

### 7) İstek detaylarını incelemek: şema, host, durum, header’lar
![M4-03-07 İstek detayları ve header’lar](../../../assets/imported/thm-client-server-basics/M4-03-07-request-details-headers.png)

Bu ekran görüntüsü tek bir isteğe yakınlaşıyor ve o isteğin “kimliğini” gösteriyor:

- **Şema** (ör. `http://` ve `https://`)
- **Host** (domain veya IP; burada local)
- **Adres** (ör. `127.0.0.1`)
- **Durum kodu** (ör. `200`)
- İstek/yanıt header’ları ve metadata

Neden faydalı:

- Birçok bug, header’lardaki “yanlış güven varsayımlarıyla” ilgilidir (Host header kötüye kullanımı, CORS, cache davranışı vb.).
- Bir sayfa bozulduğunda istek detay paneli çoğu zaman *nedenini* açıklar (engellenen mixed content, başarısız DNS, reddedilen bağlantı, yanlış port vb.).
- Tarayıcının birden çok origin’le (CDN’ler, API’ler) konuştuğunu da fark edebilirsin; bu da SOP/CORS ve veri sızıntısı açısından önemlidir.

---

### 8) URL anatomisi: şema, host ve yol
![M4-03-08 Şema/host/yol hata ayıklama](../../../assets/imported/thm-client-server-basics/M4-03-08-scheme-host-path-debug.png)

Pratikte AppSec testi çoğu zaman bu parçaları güvenli şekilde manipüle etmeyi gerektirir:

- Gizli endpoint’leri bulmak için yolları/parametreleri değiştirmek
- Yönlendirmeleri ve kanonik host davranışını doğrulamak
- Bir servisin HTTP mi HTTPS mi olduğunu ve gerçekte hangi port’u dinlediğini teyit etmek

---

## Güvenlik Notları (Bu oda AppSec için neden önemli)

- **Web zafiyetlerinin çoğu sadece “beklenmeyen isteklerdir”**: istekleri okuyamıyor/izleyemiyorsan kök nedenleri kaçırırsın.
- **Durumsuz HTTP, kimlik doğrulama tasarımını belirler**: session’lar/cookie’ler/token’lar ana güvenlik kontrol noktaları hâline gelir.
- **DevTools senin ilk “bedava Burp”un**: Burp Suite’i kullanmadan önce bile DevTools endpoint’leri, parametreleri ve hataları ortaya koyar.

---

---

- [TryHackMe odası](https://tryhackme.com/room/clientserverbasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M4-03-Client_Server_Basics.md)
