---
title: "Packet Tracer’da segmentlere ayrılmış okul ağı"
description: "Ağ Teknolojileri dönem projesi: dört alt ağ, birden fazla router, DHCP, DNS ve HTTP için merkezî bir sunucu ile bağlantı ve yönlendirme doğrulaması içeren segmentli bir ağ."
coverAlt: "Bütün cihazları ve arayüz adresleriyle Packet Tracer topolojisi"
screenshots:
  - alt: "DHCP adresi almış ve üç başarılı ping atmış PC31 komut satırı"
    caption: "Müdür Odası: adres DHCP’den geliyor; sunucu, school.local ve 1. Sınıf yanıt veriyor"
  - alt: "school.local sayfasını gösteren PC1 tarayıcısı"
    caption: "1. Sınıf, DNS ve HTTP üzerinden http://school.local adresini açıyor"
---

## Nedir

Ağ Teknolojileri dersimin final projesi: Cisco Packet Tracer’da tasarlanıp test edilen küçük bir okul ağı. Her bölüm ayrı bir ağ, yani aralarındaki trafik bir router’dan geçmek zorunda.

## Tasarım

| Bölüm | Ağ | Bilgisayar |
|---|---|---|
| 1. Sınıf | 192.168.69.0/26 | 10 |
| 2. Sınıf | 192.168.69.64/26 | 10 |
| Laboratuvar | 192.168.69.128/26 | 15 |
| Müdür Odası | 192.168.69.192/27 | 1 |
| Sunucu | 192.168.69.224/27 | |

- **Router’lar:** her bölümün kendi router’ı ve switch’i var. Dört router, seri bağlantılarla merkezî bir router’a bağlanıyor; beşi de yolları RIPv2 ile birbirinden öğreniyor.
- **Adresler:** tek bir sunucu, bütün bölümlere DHCP ile adres veriyor. Router’lar istekleri `ip helper-address` ile ona iletiyor.
- **Ad ve web sayfası:** aynı sunucuda DNS ve HTTP de çalışıyor, bu sayede ağın içinde `http://school.local` açılıyor.

## Sonradan bulduğum üç hata

Teslim ettiğim sürümde üç hata vardı. Bunları ikinci bir dosyada düzelttim, özgün dosyayı da yanında bıraktım:

| Hata | Düzeltme |
|---|---|
| Sunucu ile Müdür Odası aynı ağı kullanıyordu | İki ayrı /27 ağa bölündü |
| Bir router bağlantısının iki ucunda aynı adres vardı | Merkezî router’ın ucu 192.168.75.1 yapıldı |
| DNS kapalıydı | Açıldı ve `school.local` kaydı eklendi |

## Cihazlar

| Cihaz | Sayı |
|---|---|
| Cisco 2911 yönlendirici | 5: her alana bir tane ve bir merkez yönlendirici |
| Cisco 2960 anahtar | 4, her alana bir tane |
| DHCP, DNS ve HTTP sunucusu | 1 |
| Bilgisayar | 36: sınıflarda 10 + 10, laboratuvarda 15, müdür odasında 1 |

Yönlendiriciler 192.168.72.0 ile 192.168.75.0 arasındaki /30 ağlarla bağlı; her birinde tam iki adres var. RIPv2'de otomatik özetleme kapalı, böylece küçük /26 ve /27 ağları doğru duyuruluyor.

## Düzeltilmiş ağın testleri

- Müdür Odası’ndaki bilgisayar adresini DHCP sunucusundan alıyor.
- Oradan `ping`; sunucuya, `school.local` adına ve 1. Sınıf’ın router’ına kayıpsız ulaşıyor.
- 1. Sınıf’taki bir bilgisayar adresini alıyor, Müdür Odası’na ulaşıyor ve `http://school.local` sayfasını açıyor.

Düzeltilmiş dosyada 2. Sınıf’ı ve laboratuvarı tek tek test etmedim.

Depoda iki Packet Tracer dosyası ve teslim ettiğim [rapor (PDF, İngilizce)](https://efeberktnci.github.io/school-network-design/report/network-design-report.pdf) var; rapor özgün sürümü anlatıyor.
