---
title: "Packet Tracer’da segmentlere ayrılmış okul ağı"
description: "Ağ Teknolojileri dönem projesi: dört alt ağ, birden fazla router, DHCP, DNS ve HTTP için merkezî bir sunucu ile bağlantı ve yönlendirme doğrulaması içeren segmentli bir ağ."
coverAlt: "Dört segmentin mantıksal ağ diyagramı"
---

## Tasarım

Dört segment — 1. Sınıf, 2. Sınıf, Laboratuvar ve Müdür Odası — her biri kendi router’ının arkasında kendi özel alt ağında ve hepsi merkezî bir router ile birbirine bağlı. Ayrı bir sunucu DHCP, DNS ve HTTP sağlıyor. Router’lar yolları birbirine RIPv2 ile bildiriyor.

## Doğrulama

Alt ağlar arası erişilebilirlik `ping` ile test edildi, yönlendirme doğrulama komutlarıyla kontrol edildi ve her şey Packet Tracer dosyasının yanında bir PDF raporunda belgelendi. Teslim edilen sürümde üç hata vardı; repoda bu hatalar ve düzeltilip yeniden test edilmiş dosya yer alıyor.
