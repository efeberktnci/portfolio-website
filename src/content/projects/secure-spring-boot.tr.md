---
title: "Spring Boot ile güvenli web uygulaması"
description: "Web Uygulamaları Güvenliği dersi projesi: oturum tabanlı kimlik doğrulama, rol tabanlı erişim kontrolü, BCrypt, CSRF koruması, kullanıcı bazlı veri yalıtımı, Flyway migration’ları, güvenlik günlüğü ve sıkılaştırılmış HTTP başlıkları."
---

## Uygulanan güvenlik kontrolleri

- **Kimlik doğrulama** — sunucu tarafı doğrulamalı kayıt, kara listeli bir parola politikası, BCrypt hash’leme, Spring Security ile oturum girişi, çıkışta oturumun geçersiz kılınması.
- **Yetkilendirme** — `ROLE_USER` / `ROLE_ADMIN`, uç nokta kuralları ve metot seviyesinde `@PreAuthorize`, gizli anahtarla korunan yönetici kaydı, düzgün 401/403 yönetimi.
- **Veri yalıtımı** — notlar `user_id` ile sahiplenilir; B kullanıcısı A kullanıcısının notlarını okuyamaz, düzenleyemez veya silemez.
- **Veritabanı** — Flyway migration’ları; yalnızca JPA ve hazır ifadeler (prepared statements).
- **Sıkılaştırma** — her POST formunda CSRF token’ı, kullanıcılara stack trace gösterilmemesi, güvenlik olaylarının günlüğe yazılması, CSP / nosniff / frame-options / referrer-policy başlıkları.
