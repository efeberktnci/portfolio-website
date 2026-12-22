---
title: "Docker’lı gerçek zamanlı sohbet"
description: "Bulut odaklı web uygulamaları dersi için konteynerleştirilmiş bir sohbet uygulaması: React ön yüz, Node.js/Express API, MongoDB, Kafka pub/sub ve WebSocket yayını; hepsi Docker Compose ile başlatılıyor."
coverAlt: "İki deneme kullanıcısının test mesajlarıyla genel sohbet odası"
---

## Nedir

Bulut tabanlı web uygulamaları dersi için yapılmış gerçek zamanlı bir sohbet uygulaması. Herkese açık bir oda, arkadaşlık istekleri ve özel sohbetler var. Sohbet kısmı sıradan; projenin konusu, bir uygulamayı birlikte çalışan ve tek komutla başlayan konteynerlere bölmek.

## Parçalar

| Konteyner | Görevi |
|---|---|
| Frontend | Derlendikten sonra nginx ile sunulan React uygulaması |
| Backend | Node.js ve Express API’si ile WebSocket sunucusu |
| MongoDB | Kullanıcıları, arkadaşlık isteklerini ve mesajları saklar |
| Kafka | Yeni mesajları dağıtacak olana aktarır |
| ZooKeeper | Kafka’nın bu sürümü için gerekli |

## Bir mesajın yolu

```text
React → Express API → MongoDB’ye kaydedilir
                    → Kafka’ya yayımlanır
                    → backend’deki consumer okur
                    → WebSocket ile açık bütün tarayıcılara gider
```

Mesaj duyurulmadan önce kaydediliyor. Kafka bir an için erişilemez olsa bile sayfa yenilendiğinde mesaj yerinde duruyor.

## Özellikler

- Kayıt ve giriş. Parolalar bcrypt ile özetleniyor, sunucu tarayıcıya imzalı bir token (JWT) veriyor.
- Geçmişiyle birlikte herkese açık bir oda: "Global Chat".
- Sayfa yenilenmeden görünen arkadaşlık istekleri. Kabul edilince ikinize özel bir oda açılıyor.

## Çalıştır

```bash
git clone https://github.com/efeberktnci/dockerized-chat-app.git
cd dockerized-chat-app
docker compose up -d --build
```

Compose, backend’i başlatmadan önce MongoDB ile Kafka’nın hazır olmasını bekliyor. Bir iki dakika sonra uygulama `http://localhost:3000` adresinde açılıyor.

## API

| Adres | Ne yapıyor |
|---|---|
| `POST /api/auth/register`, `/login` | Hesap aç, giriş yap ve token al |
| `GET`, `POST /api/messages` | Genel odadaki mesajları oku ve gönder |
| `GET`, `POST /api/private/:roomId` | Özel mesajları oku ve gönder |
| `/api/friends/...` | Kullanıcıları listele, arkadaşlık isteği gönder ve kabul et, arkadaşları listele |
| `GET /health` | Veritabanının bağlı olup olmadığını gösterir |

Kayıt, giriş ve sağlık kontrolü dışındaki her şey token istiyor. Mesajlar Kafka'daki `chat-messages` konusu üzerinden geçiyor; arayüz yeni arkadaşlık isteklerini beş saniyede bir soruyor.

## Şu anki sınırları

Bu bir ders projesi, gerçek kullanıma hazır değil. Sunucu giriş yaptığını kontrol ediyor ama özel odanın sana ait olup olmadığına bakmıyor; depodaki ayarlar da geliştirme değerleri. Gerçek bir sürümde önce bu ikisi düzeltilmeli.
