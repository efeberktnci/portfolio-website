---
title: "Erişim kontrolü (PortSwigger) — temel kavramlar (notlar)"
description: "Erişim kontrolü, bir işlemi kimin yapabileceğini veya bir kaynağa kimin erişebileceğini tanımlar. Web uygulamalarında şunlara dayanır: - Kimlik doğrulama: kullanıcının kim olduğu - Oturum yönetimi: hangi isteklerin o kullanıcıya ait olduğu - Yetkilendirme (erişim kontrolü): kullanıcının neler…"
---

## Erişim kontrolü nedir?
Erişim kontrolü, bir işlemi kimin yapabileceğini veya bir kaynağa kimin erişebileceğini tanımlar. Web uygulamalarında şunlara dayanır:
- Kimlik doğrulama (authentication): kullanıcının kim olduğu
- Oturum yönetimi: hangi isteklerin o kullanıcıya ait olduğu
- Yetkilendirme (erişim kontrolü): kullanıcının neler yapmasına izin verildiği

## Yaygın hata türleri (yüksek sinyal)
- Hassas endpoint’lerde eksik yetkilendirme kontrolleri (admin URL’leri, ayrıcalıklı işlemler)
- “Gizlilik yoluyla güvenlik” (admin URL’sini gizleyip yetkilendirmeyi zorunlu kılmamak)
- İstemci tarafında kontrol edilen roller/izinler (cookie’ler, gizli alanlar, sorgu parametreleri)
- IDOR/BOLA: kullanıcı kontrolündeki tanımlayıcılarla diğer kullanıcıların kaynaklarına erişmek

## Nasıl test ediyorum (zihinsel model)
1. Hassas işlemleri listele (admin paneli, kullanıcı silme, API anahtarlarını görüntüleme, e-posta/parola değiştirme).
2. Doğrudan nesne erişimini dene (endpoint tahmin et, `robots.txt` kullan, JS içinde ara, linkleri takip et).
3. Tanımlayıcılar ve rol göstergeleriyle oyna (parametreler, cookie’ler, header’lar).
4. Kanıtla doğrula: yanıt durumu, dönen veri, yan etkiler.

Bu dosya bilerek “sadece notlar” şeklinde (kanıt gerekmiyor). Kanıtlar her `Lab:` writeup’ında ekleniyor.

---

Kaynak: [writeups/portswigger/server-side-vulns/02-access-control/00-notes-access-control-core-concepts.md](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/portswigger/server-side-vulns/02-access-control/00-notes-access-control-core-concepts.md)
