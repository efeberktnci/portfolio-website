---
title: "Packet Tracer’da segmentlere ayrılmış okul ağı"
description: "Ağ Teknolojileri dönem projesi: dört alt ağ, birden fazla router, DHCP, DNS ve HTTP için merkezî bir sunucu ile bağlantı ve yönlendirme doğrulaması içeren segmentli bir ağ."
coverAlt: "Dört segmentin mantıksal ağ diyagramı"
---

## Tasarım

Dört segment — 1. Sınıf, 2. Sınıf, Laboratuvar ve Müdür Odası — her biri kendi router’ının arkasında kendi özel alt ağında ve hepsi merkezî bir router ile birbirine bağlı. Ayrı bir sunucu her segmente DHCP, DNS ve HTTP sağlıyor.

## Doğrulama

Alt ağlar arası erişilebilirlik `ping` ile test edildi, yönlendirme doğrulama komutlarıyla kontrol edildi ve her şey Packet Tracer dosyasının yanında bir PDF raporunda belgelendi (ders ödevi olduğu için gizli).
