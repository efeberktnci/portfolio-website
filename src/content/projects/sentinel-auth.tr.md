---
description: "OpenID tarzı bir giriş akışında kimlik beyanı manipülasyonunu yeniden üreten, ardından sağlayıcı tarafı doğrulamanın, HMAC bütünlük kontrollerinin ve nonce tekrar korumasının bunu nasıl durdurduğunu gösteren yerel bir laboratuvar."
coverAlt: "SentinelAuth ana sayfası"
screenshots:
  - alt: "claimed_id değeri değiştirilmiş Burp isteği"
    caption: "Yakalanan callback’te kimliği değiştirmek"
  - alt: "Manipüle edilmiş beyanı reddeden güvenli callback"
    caption: "Güvenli tüketici, manipüle edilmiş beyanı reddediyor"
---

## Hata

Bir kullanıcı A hesabıyla giriş yapar; sağlayıcı A için bir callback imzalar. Saldırgan callback’i yakalar ve `openid.claimed_id` ile `openid.identity` değerlerini B hesabıyla değiştirir. Bu alanlara imzayı yeniden kontrol etmeden güvenen bir tüketici, B hesabını teslim eder.

## Laboratuvar

Yan yana iki callback işleyicisi:

- **Zafiyetli** — beyan edilen kimliğe doğrudan güvenir.
- **Güvenli** — beyanı sağlayıcının `check_authentication` uç noktasına geri gönderir, imzalı alanlar üzerindeki HMAC’i doğrular ve tekrar kullanılan nonce’ları reddeder.

Beyan paketi gerçeğini birebir yansıtır (`return_to`, `realm`, `assoc_handle`, `response_nonce`, `signed`, `sig`) ve saldırının tamamı Burp Suite’te elle yeniden üretilebilir. Yerelde veya Docker’da, testleriyle birlikte çalışır.
