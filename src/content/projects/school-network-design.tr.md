---
title: "Packet Tracer’da segmentlere ayrılmış okul ağı"
description: "Ağ Teknolojileri dönem projesi: dört alt ağ, birden fazla router, DHCP, DNS ve HTTP için merkezî bir sunucu ile bağlantı ve yönlendirme doğrulaması içeren segmentli bir ağ."
coverAlt: "Ağ diyagramı: merkezî router ve sunucu etrafında dört segment"
screenshots:
  - alt: "DHCP adresi almış ve üç başarılı ping atmış PC31 komut satırı"
    caption: "Müdür Odası: adres DHCP’den geliyor; sunucu, school.local ve 1. Sınıf yanıt veriyor"
  - alt: "school.local sayfasını gösteren PC1 tarayıcısı"
    caption: "1. Sınıf, DNS ve HTTP üzerinden http://school.local adresini açıyor"
---

## Tasarım

Dört segment — 1. Sınıf, 2. Sınıf, Laboratuvar ve Müdür Odası — her biri kendi router’ının arkasında kendi özel alt ağında ve hepsi merkezî bir router ile birbirine bağlı. Ayrı bir sunucu DHCP, DNS ve HTTP sağlıyor. Router’lar yolları birbirine RIPv2 ile bildiriyor.

## Doğrulama

Alt ağlar arası erişilebilirlik `ping` ile test edildi, yönlendirme doğrulama komutlarıyla kontrol edildi ve her şey Packet Tracer dosyasının yanında bir PDF raporunda belgelendi. Teslim edilen sürümde üç hata vardı; repoda bu hatalar ve düzeltilip yeniden test edilmiş dosya yer alıyor.
