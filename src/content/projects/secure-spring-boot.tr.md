---
title: "Spring Boot ile güvenli web uygulaması"
description: "Web Uygulamaları Güvenliği dersi projesi: oturum tabanlı kimlik doğrulama, rol tabanlı erişim kontrolü, BCrypt, CSRF koruması, kullanıcı bazlı veri yalıtımı, Flyway migration’ları, güvenlik günlüğü ve sıkılaştırılmış HTTP başlıkları."
coverAlt: "SecurityConfig.java içindeki erişim kuralları ve normal bir kullanıcının ADMIN adresinde aldığı 403 sayfası"
---

## Nedir

Web Uygulamaları Güvenliği dersim için yaptığım küçük bir not uygulaması. Kullanıcılar kayıt oluyor, giriş yapıyor ve kendi notlarını yönetiyor; yönetici de kullanıcıları listeleyebiliyor. Notlar bilerek basit: projenin konusu, etraflarındaki güvenlik.

## Riskler ve aldığım önlemler

| Risk | Önlem |
|---|---|
| Parolaların çalınması | Yalnızca BCrypt özeti olarak saklanıyor (maliyet 12), günlüğe hiç yazılmıyor |
| Zayıf parolalar | En az 8 karakter, büyük ve küçük harf, rakam ve sembol; yaygın parolalar reddediliyor |
| Kullanıcının yönetici sayfasını açması | Rol, hem adreste hem de metotta kontrol ediliyor |
| Başkasının notlarını okumak | Her not sorgusunda sahibinin kimliği var |
| Başka siteden sahte istek (CSRF) | Değişiklik yapan her formda bir token |
| SQL injection | Yalnızca JPA ve hazır ifadeler (prepared statements) |
| Hata sayfasından bilgi sızması | Stack trace içermeyen genel hata sayfaları |
| Tarayıcı tarafındaki saldırılar | Content-Security-Policy ve üç güvenlik başlığı daha |

## Kim nereyi açabilir

| Adres | Erişim |
|---|---|
| `/login`, `/register` | Herkes |
| `/user/**` | Kullanıcılar ve yöneticiler |
| `/admin/**` | Yalnızca yöneticiler |
| `/notes` dahil diğer her şey | Giriş yapmış her kullanıcı |

Üstteki görselde bu kuralların koddaki hâli ve normal bir kullanıcının yönetici sayfasını denediğinde gördüğü ekran var.

## Dikkat ettiğim iki ayrıntı

- **Başkasının notu "yasak" değil, "bulunamadı" yanıtı veriyor.** B kullanıcısı A’nın notunun numarasını tahmin etse bile 404 yanıtı, o notun var olduğunu ele vermiyor.
- **Kimse yanlışlıkla yönetici olamıyor.** Yönetici olarak kaydolmak için sunucu ayarlarındaki gizli anahtar gerekiyor. Anahtar boşsa yönetici kaydı kapalı.

Başarısız girişler ve engellenen istekler, parola veya token yazılmadan günlüğe kaydediliyor.

## Biri kayıt olduğunda ne oluyor

1. E-posta adresi düzenleniyor ve biçimi sunucuda kontrol ediliyor.
2. Zaten kayıtlı bir adres reddediliyor.
3. Parola, büyük-küçük harfe bakılmadan yaygın parolalar listesiyle karşılaştırılıyor.
4. Parola kuralları kontrol ediliyor.
5. Parola BCrypt ile özetleniyor ve yalnızca özeti kaydediliyor.
6. Doğru yönetici sırrı girilmediyse hesap normal kullanıcı oluyor.

## Tarayıcı tarafındaki koruma

| Başlık | Etkisi |
|---|---|
| Content-Security-Policy | Betikler yalnızca uygulamanın kendisinden çalışır; eklentiler engellenir |
| X-Frame-Options | Başka siteler sayfaları çerçeve içinde gösteremez |
| X-Content-Type-Options | Tarayıcı dosya türünü tahmin etmez |
| Referrer-Policy | Sayfanın adresi başka sitelere iletilmez |

Çıkış yapmak sunucudaki oturumu bitiriyor ve çerezini siliyor.

## Kod nasıl düzenlendi

| Klasör | İçerik |
|---|---|
| `config/` | Güvenlik kuralları, kayıt tutma ve hata yönetimi |
| `controller/` | Sayfalar ve formlar |
| `service/` | İş mantığı ve sahiplik kontrolleri |
| `repository/` | Veritabanı erişimi |
| `model/`, `dto/` | Kullanıcılar, notlar ve girdi-çıktı nesneleri |

Veritabanı SQLite, tablolarını Flyway oluşturuyor. Sayfalar Thymeleaf ile hazırlanıyor.

## Testler

58 test; giriş, roller, CSRF, not sahipliği ve parola politikasını kapsıyor. GitHub Actions bunları her push’ta çalıştırıp kapsam raporunu saklıyor.

```bash
git clone https://github.com/efeberktnci/Lab-Spring-Boot.git
cd Lab-Spring-Boot
./mvnw test
```
