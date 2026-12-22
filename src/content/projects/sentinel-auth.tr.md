---
description: "OpenID tarzı bir giriş akışında kimlik beyanı manipülasyonunu yeniden üreten, ardından sağlayıcı tarafı doğrulamanın, HMAC bütünlük kontrollerinin ve nonce tekrar korumasının bunu nasıl durdurduğunu gösteren yerel bir laboratuvar."
coverAlt: "Zafiyetli ve güvenli giriş yollarını gösteren SentinelAuth ana sayfası"
screenshots:
  - alt: "claimed_id değeri değiştirilmiş Burp isteği"
    caption: "Yakalanan callback’te kimliği değiştirmek"
  - alt: "Zafiyetli giriş üzerinden açılan hedef hesabın paneli"
    caption: "Zafiyetli giriş diğer hesabı açıyor"
  - alt: "Manipüle edilmiş beyanı reddeden güvenli callback"
    caption: "Güvenli tüketici, manipüle edilmiş beyanı reddediyor"
---

## Nedir

Birçok site, başka bir hizmet üzerinden giriş yapmana izin verir. O hizmet, tarayıcını kim olduğunu söyleyen imzalı bir mesajla geri gönderir. SentinelAuth, site bu mesajdaki kimliği okuyup imzayı kontrol etmezse ne olacağını ve bunun doğrusunun nasıl yapıldığını gösteren yerel bir laboratuvar.

## Saldırı

1. Saldırgan kendi hesabıyla, yani A ile giriş yapar.
2. Sağlayıcı, A hesabı için bir mesaj imzalar ve tarayıcı üzerinden geri gönderir.
3. Saldırgan mesajı Burp Suite’te durdurur; `openid.claimed_id` ve `openid.identity` alanlarındaki hesap numarasını B yapar. İmzaya dokunmaz.
4. Zafiyetli site yalnızca B hesabının var olup olmadığına bakar ve B’nin oturumunu açar.

Saldırganın B’nin parolasına hiç ihtiyacı olmadı.

## Yan yana iki sürüm

| | Zafiyetli giriş | Güvenli giriş |
|---|---|---|
| Kimlik kimin? | Mesaja inanır | Sağlayıcıya doğrulatır |
| İmza | Kontrol edilmez | HMAC-SHA256 ile yeniden hesaplanır |
| Aynı mesaj iki kez gelirse | Kabul edilir | Reddedilir, her mesaj bir kez geçerlidir |
| Saldırının sonucu | B olarak giriş yapılır | Erişim reddedilir, nedeni gösterilir |

## Savunma nasıl çalışıyor

- Site, mesajın tamamını sağlayıcının `check_authentication` uç noktasına geri gönderir.
- Sağlayıcı; kimlik, dönüş adresi ve tek kullanımlık değer (nonce) dahil yedi imzalı alan üzerinden HMAC’i yeniden hesaplar. Biri bile değiştiyse yanıt `is_valid:false` olur.
- Site daha önce gördüğü nonce’ları hatırlar. Böylece ele geçirilen geçerli bir mesaj tekrar kullanılamaz.

## Laboratuvarın parçaları

| Parça | Görevi |
|---|---|
| Site | Giriş yapmak istediğin yer; biri açıklı, biri güvenli iki girişi var |
| Sağlayıcı | Kullanıcı adı ve parolayı kontrol eder, sonra mesajı imzalar |
| `core/security.py` | İmzalı mesajı oluşturur ve doğrular |
| JSON API | Hesapları gösterir, imzayı kontrol eder ve kaydedilen olayları listeler |

İki rol de aynı yerel uygulamada çalışıyor ama aralarındaki mesaj gerçekten tarayıcıdan geçiyor. Saldırganın mesajı değiştirebildiği yer burası.

## Saldırgan ne yapabilir, ne yapamaz

| Yapabilir | Yapamaz |
|---|---|
| Kendi hesabıyla giriş yapmak | Hedefin parolasını bilmek |
| Kendi tarayıcı trafiğini durdurup değiştirmek | Sağlayıcının gizli anahtarını bilmek |
| Yakaladığı mesajı yeniden göndermek | Değiştirilmiş kimlik için geçerli imza üretmek |

## Güvenli giriş neleri kontrol ediyor

1. Beklenen bütün alanlar var ve biçimleri doğru.
2. `openid.claimed_id` ile `openid.identity` aynı hesabı gösteriyor.
3. Dönüş adresi ve sağlayıcı beklenenle aynı.
4. Mesaj en fazla on dakikalık.
5. İmza içerikle uyuşuyor.
6. Tek kullanımlık değer daha önce kullanılmamış.

Kontrollerden biri tutmazsa giriş, nedenini yazan bir 403 sayfasıyla duruyor. Laboratuvar bir olay da kaydediyor: engellenen deneme `HIGH`, kontrol edilmeden kabul edilen kimlik ise `CRITICAL` olarak işaretleniyor.

## Dene

Python veya Docker ile çalışır ve yalnızca kendi bilgisayarını dinler, çünkü bir yarısı bilerek zafiyetli. Depoda Burp Suite adımlarının tamamı, mimari notları ve bir tehdit modeli var.

```bash
git clone https://github.com/efeberktnci/sentinel-auth.git
cd sentinel-auth
docker compose up --build
```

On otomatik test iki tarafı da kapsıyor: değiştirilmiş mesaj zafiyetli girişte başarılı, güvenli girişte başarısız olmak zorunda.

Sağlayıcı bir simülasyon. Laboratuvar belirli bir şirketin hizmetini değil, OpenID tarzı bir girişin yapısını taklit ediyor.
