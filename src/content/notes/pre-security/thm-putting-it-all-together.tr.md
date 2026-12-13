---
title: "Hepsini Bir Araya Getirmek"
description: "Diyagramın gösterdiği: normal bir web ziyaretinin üst seviye “pipeline”ı: 1) Tarayıcında bir web sitesi talep edersin. 2) DNS alan adını bir IP adresine çözer (böylece nereye bağlanacağını bilirsin)."
---

## Yönetici Özeti
- Bu oda “istek → DNS → HTTP → yanıt → render” zincirinin tamamını birbirine bağlıyor ve **load balancer**, **CDN**, **veritabanı** ve **WAF** gibi gerçek production bileşenlerini tanıtıyor.
- Ayrıca bir **web sunucusunun** ne olduğunu (HTTP konuşan ve içerik sunan yazılım) ve **virtual host**’lar kullanarak birden fazla siteyi nasıl barındırabildiğini netleştiriyor.
- Güvenlik çıkarımı: yolda ne kadar çok bileşen varsa, o kadar çok **güven sınırı** ve **yanlış yapılandırma** fırsatı vardır (origin’in açığa çıkması, zayıf WAF kuralları, güvensiz dinamik render, uygulama/sunucu katmanlarında sızan sırlar).

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 3 (Web Fundamentals)
- Odak: uçtan uca web isteği zinciri, web sunucusunun sorumlulukları, gerçek deployment’lardaki “diğer bileşenler”

## Çözüm (Görev görev)

### 1) Hepsini bir araya getirmek: URL’den render edilmiş sayfaya
**Diyagramın gösterdiği:** normal bir web ziyaretinin üst seviye “pipeline”ı:
1) Tarayıcında bir web sitesi talep edersin.
2) **DNS** alan adını bir IP adresine çözer (böylece nereye bağlanacağını bilirsin).
3) Tarayıcın web sunucusuna bağlanmak ve kaynakları istemek için **HTTP/HTTPS** kullanır.
4) Sunucu yanıtları (HTML/CSS/JS/görseller) döndürür ve tarayıcı bunları render eder.

**Önemli detay:** DNS web sitesini “sunmaz”; yalnızca web sitesinin *nerede* olduğunu (IP) cevaplar. Asıl içerik HTTP/HTTPS üzerinden gelir.

**Güvenlik merceği:**
- Bu, çoğu web saldırısının temel zinciridir. **Herhangi bir adımı** etkileyebiliyorsan, çoğu zaman kullanıcının ne gördüğünü ya da sunucunun neyi işlediğini de etkileyebilirsin.
- Örnekler:
  - DNS poisoning / spoofing (belirli tehdit modellerinde) → kullanıcı saldırganın altyapısına yönlendirilir
  - HTTP manipülasyonu / güvensiz yönlendirmeler → oturum sızıntısı / phishing
  - Sunucuda zayıf girdi işleme → injection zafiyetleri

![Görev 1 - Hepsini bir araya getirmek](../../../assets/imported/thm-putting-it-all-together/M3-04-01-putting-it-all-together.png)

### 2) Diğer bileşenler: Load balancer’lar, CDN’ler, veritabanları, WAF
Bu bölüm gerçek deployment’ların neden nadiren “bir tarayıcı bir sunucuyla konuşur” gibi göründüğünü açıklıyor.

#### Load Balancer’lar
**Ne yaparlar:** birden fazla backend sunucusunun önünde durur ve istekleri **round-robin** ya da “least connections” gibi stratejilerle dağıtırlar. Ayrıca bozuk node’lara trafik göndermeyi bırakmak için **health check**’ler çalıştırırlar.

**Güvenlik merceği:**
- Load balancer bir “politika uygulama noktası” olabilir (TLS sonlandırma, header normalizasyonu, rate limiting).
- Yanlış yapılandırma riskleri: `X-Forwarded-For`’a körü körüne güvenmek, dahili admin endpoint’lerini açığa çıkarmak ya da node’lar arasında tutarsız güvenlik header’ları.

#### CDN (Content Delivery Network)
**Ne yapar:** statik kaynakları (görseller, JS, CSS) kullanıcılara yakın yerlerde önbelleğe alır; böylece sayfalar daha hızlı yüklenir ve origin sunucular daha az trafik karşılar.

**Güvenlik merceği:**
- CDN önbelleklemesi saldırı yüzeyini değiştirir: cache poisoning, eskimiş içerik ve hatalı cache key’ler yanlış yapılandırıldığında kullanıcıya özel verileri açığa çıkarabilir.
- DDoS’a karşı dayanıklılığa da yardımcı olur, ama uygulama zafiyetlerini “düzeltmez”.

#### Veritabanları
**Ne yaparlar:** kullanıcı verilerini ve uygulama durumunu (hesaplar, siparişler, oturumlar, içerik) saklarlar.

**Güvenlik merceği:**
- Injection zafiyetlerinin felakete dönüştüğü yer veritabanıdır (SQLi/NoSQLi).
- Erişim kontrolü önemli: en az yetkili DB kullanıcıları, parametreli sorgular, denetim kaydı (audit logging).

#### WAF (Web Application Firewall)
**Ne yapar:** kullanıcı ile web sunucusu arasında durur, şüpheli örüntüler (temel saldırı imzaları) için istekleri filtreler ve rate limit uygulayabilir.

**Güvenlik merceği:**
- WAF uygulamayı düzeltmenin yerine geçmez; bir **hafifletme katmanıdır**.
- Kötü WAF yapılandırmaları meşru kullanıcıları engelleyebilir ya da kodlama hileleri, parameter pollution veya yeni payload’larla atlatılabilir.

![Görev 2 - Diğer bileşenlere genel bakış](../../../assets/imported/thm-putting-it-all-together/M3-04-02-other-components-lb-cdn-waf.png)

### 3) Bilgi kontrolü (quiz)
**Ne oluyor:** oda, şunların rolünü anladığını doğrulamak için kısa sorular soruyor:
- CDN (statik dosyaları barındırmak ve ziyaretleri hızlandırmak)
- Load balancer health check’leri (host’ların ayakta/sağlıklı olduğunu doğrulamak)
- WAF (yaygın web saldırı örüntülerine karşı korumaya yardımcı olmak)

**Neden önemli:** bu “tanımlar” doğrudan gerçek olay triage’ına karşılık geliyor. Bir şey bozulduğunda (ya da saldırıya uğradığında) *hangi katmanın* sorumlu olduğunu bilmen gerekir:
- Sayfa origin çöktüğü için mi yavaş, yoksa CDN cache miss’leri yüzünden mi?
- Trafik, LB bir node’u sağlıksız olarak işaretlediği için mi başarısız oluyor?
- WAF bir isteği mi engelliyor (false positive), yoksa bir saldırıyı mı kaçırıyor (false negative)?

![Görev 3 - Quiz kontrolleri](../../../assets/imported/thm-putting-it-all-together/M3-04-03-quiz-answers.png)

### 4) Web sunucusu nedir? Virtual host’lar + statik ve dinamik içerik
Bu bölüm yoğun ve önemli.

#### Web sunucusu (yazılım)
**Temel fikir:** web sunucusu şunları yapan bir yazılımdır:
- gelen bağlantıları dinler
- HTTP protokolünü konuşur
- kaynakları (dosyaları ya da üretilmiş yanıtları) döndürür

Bahsedilen örnekler: **Apache**, **Nginx**, **IIS**, **NodeJS** HTTP sunucuları.

#### Virtual host’lar
**Öğretilen şey:** tek bir web sunucusu **birden fazla web sitesini** (birden fazla alan adını) barındırabilir. Hangi site yapılandırmasını sunacağına karar vermek için isteğin **Host header**’ını kullanır.

**Güvenlik merceği:** `Host` header’ı saldırganın kontrol ettiği bir girdidir. Virtual host’larla ilgili yanlış yapılandırmalar şunlara yol açabilir:
- host header injection etkileri (parola sıfırlama zehirlemesi, cache poisoning bağlamları)
- istenmeyen vhost’lara yönlendirme / varsayılan sitenin açığa çıkması

#### Statik ve dinamik içerik
**Statik içerik:** herkes için aynıdır (görseller, JS, CSS, “about.html”). Genellikle doğrudan diskten ya da bir CDN’den sunulur.

**Dinamik içerik:** her istek için sunucuda üretilir (kişiselleştirilmiş sayfalar, arama sonuçları, giriş yapılmış dashboard’lar).

**Güvenlik merceği:** ciddi zafiyetlerin çoğu dinamik içerikte yaşar:
- injection (SQLi, command injection)
- erişim kontrolü (IDOR, yetki yükseltme)
- kimlik doğrulama/oturum bug’ları

Oda ayrıca kullanıcı girdisinin çıktıyı nasıl etkileyebileceğini göstermek için backend script’lemeye de değiniyor (örnek bir PHP parçası).

![Görev 4 - Web sunucuları, vhost’lar, statik ve dinamik](../../../assets/imported/thm-putting-it-all-together/M3-04-04-how-web-servers-work.png)

### 5) Son alıştırma: istek akışını yeniden sırala
**Ne oluyor:** “View Site” alıştırması, bir web isteğinin adımlarını sıraladığın sürükle-bırak bir zaman çizelgesi. Şunları zihninde modelleyebildiğini kontrol ediyor:
- DNS sorgusu
- sunucuya bağlanma
- HTTP istek/yanıt
- tarayıcının render etmesi

**Neden önemli (AppSec alışkanlığı):**
- Bir zafiyeti ayıklarken temelde şu soruyu cevaplıyorsun: *bu zincirin neresinde güven sınırı kırıldı?*
- Bu modeli SSRF (sunucunun dışarıya istek yapması), XSS (tarayıcının saldırganın kontrol ettiği içeriği çalıştırması) ve kimlik doğrulama akışları (cookie’lerin/token’ların isteklerle taşınması) gibi konularda tekrar tekrar kullanacaksın.

![Görev 5 - Son quiz sürükle-bırak](../../../assets/imported/thm-putting-it-all-together/M3-04-05-final-quiz-drag-drop.png)

## Güvenlik Notları (Portfolyo katmanı)

### Etki
- Gerçek production web yığınları birden fazla katman ekler (LB/CDN/WAF/DB). Her katman güvenlik sorununa dönüşebilecek yanlış yapılandırmalar getirebilir.
- Dinamik backend mantığı + kullanıcı girdisi, kritik zafiyetlere giden en yaygın yoldur (injection + erişim kontrolü sorunları).

### Düzeltme / İyi Uygulama
- Gelen her header’a/parametreye güvenilmez gözüyle bak; erkenden doğrula ve normalize et.
- Net bir mimari diyagramı tut: TLS nerede sonlanıyor, kimlik doğrulama nerede kontrol ediliyor ve hangi katman neyi logluyor.
- Bileşenler arasında en az yetki ilkesini uygula (uygulama ↔ DB, edge ↔ origin).

### Nasıl Test Edilir
- İstekleri tarayıcı devtools’u + proxy ile haritala ve hangi katmanın yanıt verdiğini doğrula (CDN mi origin mi).
- Vhost yönlendirmesini ve `Host` header’ının nasıl işlendiğini doğrula.
- WAF kurallarının gözlemlenebilir olduğunu (loglar) doğrula ve güvenli test string’leriyle false positive/negative durumlarını test et.

---

- [TryHackMe odası](https://tryhackme.com/room/puttingitalltogether)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M3-04-Putting_It_All_Together.md)
