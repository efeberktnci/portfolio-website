---
title: "Siber güvenlik öğrenme portfolyosu (GitHub)"
description: "Bu sitenin büyük kısmının arkasındaki depo: Hack The Box, TryHackMe, PortSwigger ve LetsDefend’den düzenli writeup’lar, SOC notları, bir Juice Shop tehdit modeli ve raporlama şablonları."
coverAlt: "Deponun GitHub’daki README sayfasının başı"
---

## Nedir

Laboratuvarlarda öğrendiğim her şey önce buraya giriyor. Depoda writeup’larım, SOC notlarım, bir tehdit modeli ve bunları yazarken kullandığım şablonlar var. Bu sitedeki writeup’lar oradan aktarılıyor.

## İçinde ne var

| Bölüm | İçerik |
|---|---|
| Hack The Box | Starting Point makineleri, 0. ve 1. seviye |
| PortSwigger Academy | Path traversal, erişim kontrolü, kimlik doğrulama, SSRF, dosya yükleme, komut enjeksiyonu, SQL injection ve CSRF laboratuvarları |
| LetsDefend | SOC temelleri: roller, sorumluluklar ve analistin SIEM’i nasıl kullandığı |
| TryHackMe | Nmap ve kriptografi temelleri gibi öğrenme yollarından notlar |
| Tehdit modeli | OWASP Juice Shop incelemesi; sitede [araştırma yazısı](/research/juice-shop-threat-model/) olarak da var |
| Şablonlar | Biri bulgu, biri kısa laboratuvar raporu için |

## Bir writeup’ı nasıl yazıyorum

1. Başkası da tekrarlayabilsin diye adımlar.
2. Kanıt olarak ekran görüntüleri.
3. Yalnızca komut değil, her adımın neden işe yaradığı.
4. Zafiyetin nasıl giderileceği.

Flag’ler, parolalar, token’lar ve kişisel IP adresleri yayımlanmadan önce çıkarılıyor.

## İçinde ne kadar var

| Platform | Writeup |
|---|---|
| Hack The Box | 15 Starting Point makinesi: 8'i tier 0, 7'si tier 1 |
| TryHackMe | Pre Security'den 30, Cyber Security 101'den 20 oda |
| PortSwigger Academy | 14 lab ve erişim kontrolü üzerine bir not sayfası |
| LetsDefend | SOC Fundamentals'tan 4 ders |

Her platformun kendi dizin sayfası var, böylece bir writeup kolayca bulunuyor.

## Kendiliğinden çalışan kısım

Bir GitHub Actions iş akışı, ön sayfadaki öne çıkan writeup listesini ve "son güncelleme" rozetini güncel tutuyor. Bana yalnızca writeup’ı eklemek kalıyor.

Buradaki her laboratuvar yasal bir eğitim ortamı. Depodaki hiçbir şey izinsiz olarak gerçek bir sistemde denenmedi.
