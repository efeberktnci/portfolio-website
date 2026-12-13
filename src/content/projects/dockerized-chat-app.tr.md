---
title: "Docker’lı gerçek zamanlı sohbet"
description: "Bulut odaklı web uygulamaları dersi için konteynerleştirilmiş bir sohbet uygulaması: React ön yüz, Node.js/Express API, MongoDB, Kafka pub/sub ve WebSocket yayını; hepsi Docker Compose ile başlatılıyor."
---

Mesajlar MongoDB’ye kaydedilir ve Kafka’ya yayımlanır; bir tüketici bunları WebSocket üzerinden bağlı her istemciye iletir. Kimlik doğrulama ara katmanı, arkadaşlık istekleri ve özel mesajlar da var. Tek bir `docker compose up` tüm yığını başlatır.
