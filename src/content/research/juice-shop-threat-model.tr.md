---
title: "Tehdit modeli: OWASP Juice Shop"
description: "Amaç her iç modülü birebir yansıtmak değil; veri akışlarını ve güven sınırlarını modellemek."
---

## Kapsam / Hedef

- Hedef: yerelde `http://127.0.0.1:3000` adresinde çalışan OWASP Juice Shop
- Amaç: eğitim / portfolyo (yalnızca yetkili laboratuvar ortamı)
- Kapsam içi:
  - kullanıcıya açık web arayüzü ve arka uç API davranışı
  - kimlik doğrulama ve hesap yaşam döngüsü (giriş, kayıt, parola sıfırlama)
  - sepet/ödeme akışları (iş bütünlüğü)
  - kullanıcı tarafından üretilen içerik (geri bildirim, fotoğraf duvarı)
  - yapay zekâ sohbet yüzeyi (prompt ile yönlendirilen kullanıcı girdisi)
- Kapsam dışı:
  - host işletim sistemi sıkılaştırması, Docker çalışma zamanı güvenliği ve yerel makinenin altyapı sıkılaştırması
  - üçüncü taraf sağlayıcıların güvenlik durumu (bunları dış bağımlılık olarak ele alıyoruz)

### Entegrasyonlar (mevcut)

- Arayüzde Google ile giriş (üçüncü taraf kimlik doğrulama) bulunuyor.
  - Kapsam dışı: Google altyapısı
  - Kapsam içi: uygulamanın bu entegrasyon etrafında yönlendirmeleri/token’ları/oturum bağlamayı nasıl ele aldığı

## Sistemin Ayrıştırılması

### Temel kullanıcı yolculukları (üst düzey)

- Ürünlere göz atma, arama ve ürün ayrıntılarını görüntüleme.
- Ürünleri sepete ekleme ve ödemeye geçme.
- Hesap oluşturma (kayıt) ve giriş yapma.
- Parola sıfırlama ile hesabı kurtarma (parolamı unuttum akışı).
- Kullanıcı içeriği gönderme (müşteri geri bildirimi).
- Kullanıcı içeriğine göz atma (fotoğraf duvarı).
- Yapay zekâ sohbetini kullanma (chatbot arayüzü).

### Giriş noktaları (gözlemlenen arayüz rotaları)

- `/#/login` (giriş)
- `/#/register` (kayıt)
- `/#/forgot-password` (parola sıfırlama / kurtarma)
- `/#/basket` (sepet + ödeme girişi)
- `/#/contact` (iletişim + müşteri geri bildirimi)
- `/#/photo-wall` (medya/içerik yüzeyi)
- `/#/chatbot` (yapay zekâ sohbet yüzeyi)
- `/#/about` (içerik sayfası)

## Varlıklar (neyi koruyoruz)

- Hesaplar: e-posta, parola, güvenlik sorusu/cevabı, hesap profil verileri
- Kimlik doğrulama durumu: oturum çerezleri/token’ları, beni hatırla durumu
- Hesap kurtarma: parola sıfırlama akışı ve doğrulama kanalları
- Sepet/ödeme bütünlüğü: ürün miktarları, fiyatlar, toplamlar, sipariş oluşturma
- Bonus/sadakat puanları: dolandırıcılık ve kötüye kullanım potansiyeli
- Kullanıcı tarafından üretilen içerik: geri bildirim metni, fotoğraf duvarı içeriği
- Gizli bilgiler: JWT imzalama anahtarları, API anahtarları, ortam değişkenleri, yönetici kimlik bilgileri (varsa)
- Günlükler ve telemetri: güvenli ele alınmazsa kişisel veri veya gizli bilgi içerebilir

## Aktörler (tehdit unsurları)

- Anonim saldırgan (hesabı yok)
- Kimliği doğrulanmış kullanıcı (normal kullanıcı)
- Yönetici kullanıcı (ayrıcalıklı hesap)
- Otomatik saldırgan (credential stuffing, kaba kuvvet, veri kazıma)

## Üst Düzey Mimari (DFD)

Amaç her iç modülü birebir yansıtmak değil; veri akışlarını ve güven sınırlarını modellemek.

```mermaid
flowchart LR
  B["Kullanıcı Tarayıcısı"] --> UI["Juice Shop SPA (Arayüz)"]
  UI --> API["Juice Shop Arka Uç API"]
  API --> DB["Veritabanı / Depolama"]

  API -.-> EMAIL["E-posta / Sıfırlama kanalı (isteğe bağlı)"]
  API -.-> OAUTH["Google OAuth/OIDC Sağlayıcısı (isteğe bağlı)"]
  API -.-> LLM["LLM Uç Noktası (isteğe bağlı)"]
```

## Güven Sınırları

- Tarayıcı ↔ Sunucu sınırı: istemciden gelen tüm girdiler güvenilmezdir (çerezler, başlıklar ve parametreler dahil).
- Kimlik doğrulama sınırı: anonim, kimliği doğrulanmış ve yönetici işlemleri sunucu tarafında zorunlu kılınmalıdır.
- Kullanıcı içeriği sınırı: geri bildirim ve fotoğraf duvarı içeriği saldırganın kontrol ettiği girdi olarak ele alınmalıdır.
- Dış entegrasyon sınırları: OAuth sağlayıcısı ve LLM uç noktaları dış güven bölgeleridir.

## Tehdit Kaydı (önceliklendirilmiş)

| # | Tehdit | Nerede | Etki | Olasılık | Önlem (özet) | Doğrulama (nasıl test edilir) |
|---:|---|---|---|---|---|---|
| 1 | Bozuk erişim kontrolü (IDOR/BOLA) | Sepet, hesap, API’ler | Hesap/veri ifşası, yetki yükseltme | Yüksek | Sunucu tarafı yetki kontrolleri; varsayılan olarak reddet | ID/rol manipülasyonu dene; tutarlı 403/engelleme olduğunu doğrula |
| 2 | Kimlik doğrulama kaba kuvveti / credential stuffing | Giriş | Hesap ele geçirme | Yüksek | Hız sınırı, kilitleme, MFA, izleme | Yüksek hızda giriş denemesi yap; yavaşlatma/kilitlemeyi doğrula |
| 3 | Parola sıfırlamanın kötüye kullanımı | Parolamı unuttum | Hesap ele geçirme | Orta/Yüksek | Güvenli sıfırlama token’ları, süre sonu, doğrulama | Sıfırlamanın sahiplik kanıtı istediğini ve süresinin dolduğunu doğrula |
| 4 | SQL enjeksiyonu | Arama/filtre/giriş/API | Veri hırsızlığı, kimlik doğrulama atlatma | Orta/Yüksek | Parametreli sorgular; doğrulama | Klasik payload’ları dene; veri olarak işlendiğini doğrula |
| 5 | Kalıcı/Yansıtılan/DOM XSS | Geri bildirim, fotoğraf duvarı, arama | Oturum çalma, hesap ele geçirme | Yüksek | Çıktı kodlama, temizleme, CSP | Payload gönder; zararsız işlendiğini ve CSP’nin engellediğini doğrula |
| 6 | Durum değiştiren işlemlerde CSRF | Profil değişiklikleri, ödeme | Zorla yaptırılan işlemler | Orta | CSRF token’ları + SameSite + Origin kontrolleri | PoC form gönderimi; sunucunun reddettiğini doğrula |
| 7 | İş mantığının kötüye kullanımı | Sepet/ödeme/puanlar | Dolandırıcılık, fiyat manipülasyonu | Orta | Sunucu tarafı toplamlar, bütünlük kontrolleri, denetimler | İstemci değerlerini değiştir; sunucunun yeniden hesapladığını doğrula |
| 8 | Güvensiz dosya/içerik işleme | Fotoğraf duvarı/medya | RCE, içerik enjeksiyonu | Orta | Sıkı yükleme kuralları, web kökü dışında saklama | Polyglot/çalıştırılabilir dosya yüklemeyi dene; engellendiğini/etkisiz olduğunu doğrula |
| 9 | Hassas veri ifşası | Hatalar/günlükler/API yanıtları | Token/kişisel veri sızıntısı | Orta | Güvenli hata yönetimi, günlük hijyeni | Hata oluştur; gizli bilgi/kişisel veri sızmadığını doğrula |
| 10 | Prompt enjeksiyonu / LLM kötüye kullanımı | Yapay zekâ sohbeti | Veri sızdırma, araç kötüye kullanımı | Düşük/Orta | Prompt’ları güvenilmez say; izin listeleri | Talimat enjeksiyonu dene; ayrıcalıklı işlem yapılmadığını doğrula |

## Önlem Planı (kontrol listesi)

Kimlik doğrulama ve oturumlar:
- Hız sınırlamayı ve şüpheli giriş izlemeyi zorunlu kılın.
- Çerezleri güvenli yapın (`HttpOnly`, `Secure`, `SameSite`) ve yetki değişikliklerinden sonra oturumları yenileyin.
- Parola sıfırlamayı sıkılaştırın (tek kullanımlık token’lar, süre sonu, doğrulama, hız sınırı).

Yetkilendirme:
- Yetki kontrollerini sunucu tarafında merkezileştirin (istemcinin gönderdiği yönetici bayraklarına güvenmeyin).
- Her API rotasında nesne sahipliğini doğrulayın (BOLA/IDOR önleme).

Enjeksiyon savunmaları:
- Tüm veritabanı sorgularını parametreli yapın.
- Kullanıcı içeriği için güçlü çıktı kodlama + temizleme uygulayın.
- XSS etkisini azaltmak için Content Security Policy (CSP) uygulayın.

Durum değiştiren işlemlerin korunması:
- Durum değiştiren işlemler için CSRF token’ları; derinlemesine savunma olarak Origin/Referer doğrulaması.
- Uygun yerlerde hassas hesap değişiklikleri için ek kimlik doğrulama (step-up).

İş bütünlüğü:
- Fiyat/toplamları sunucu tarafında yeniden hesaplayın; istemcinin gönderdiği toplamlara asla güvenmeyin.
- Hassas işlemler ve dolandırıcılığa benzeyen örüntüler için denetim günlükleri ekleyin.

Operasyonel hijyen:
- Hatalarda/günlüklerde gizli bilgi sızdırmaktan kaçının; hassas alanları maskeleyin.
- Bağımlılıkları güncel tutun; mümkünse CI’da SCA ve gizli bilgi taraması kullanın.

## Doğrulama / Bakım

- Juice Shop bulguları üretmeye başladığımızda, her bulgu yukarıdaki ilgili tehdit kaydına bağlanacak.
- Yeni ve büyük bir özellik yüzeyi eklendiğinde (yeni uç nokta sınıfı, yükleme entegrasyonu, ödeme vb.) bu modeli güncelleyin.

## Ekran görüntüleri (sistem haritalama)

1) Yapay zekâ sohbeti (`/#/chatbot`)

![Yapay zekâ sohbet yüzeyi](../../assets/imported/juice-shop-threat-model/01-ai-chat.png)

2) Hakkında sayfası (`/#/about`)

![Hakkında sayfası](../../assets/imported/juice-shop-threat-model/02-about.png)

3) Giriş (`/#/login`)

![Giriş sayfası](../../assets/imported/juice-shop-threat-model/03-login.png)

4) Kayıt (`/#/register`)

![Kayıt sayfası](../../assets/imported/juice-shop-threat-model/04-register.png)

5) Sepet (`/#/basket`)

![Sepet sayfası](../../assets/imported/juice-shop-threat-model/05-basket.png)

6) Müşteri Geri Bildirimi (`/#/contact` üzerinden)

![Müşteri geri bildirim formu](../../assets/imported/juice-shop-threat-model/06-feedback.png)

7) Fotoğraf Duvarı (`/#/photo-wall`)

![Fotoğraf Duvarı sayfası](../../assets/imported/juice-shop-threat-model/07-photo-wall.png)
