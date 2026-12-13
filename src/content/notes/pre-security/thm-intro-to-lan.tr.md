---
title: "LAN’a Giriş"
description: "Ne görüyorsun: - Cihazlar tek bir merkezi cihaza (genellikle bir switch) bağlanıyor. - Alıştırma, etkisini gözlemlemek için merkezdeki cihazı bozmayı ima ediyor."
---

## Yönetici Özeti
- Bu oda, cihazların bir **Yerel Alan Ağı (LAN)** içinde nasıl iletişim kurduğuna dair pratik bir giriş.
- İleride troubleshooting ve güvenlik için tekrar tekrar kullanacağın bir zihinsel model kuruyor: topoloji → switch/router rolleri → subnetting → ARP → DHCP.
- AppSec açısından bu önemli, çünkü birçok “uygulama sorunu” aslında ağ erişilebilirliği, segmentasyon ya da yapılandırma problemidir.

> Not: cevap kutuları yayından önce bilerek bulanıklaştırıldı. Aşağıdaki odak, gizlenmiş quiz metni değil, her ekran görüntüsünde gösterilen kavramdır.

---

## Kanıtlar (1–11) + detaylı analiz

### 1) Yıldız topolojisi (tek bağımlılık noktası)
![01](../../../assets/imported/thm-intro-to-lan/M2-02-01.png)

Ne görüyorsun:
- Cihazlar tek bir merkezi cihaza (genellikle bir switch) bağlanıyor.
- Alıştırma, etkisini gözlemlemek için merkezdeki cihazı bozmayı ima ediyor.

Ne anlama geliyor:
- Uç cihazlar birbirlerinin arızalarından etkilenmez ama merkezi switch **tek hata noktası** haline gelir.

Bu neden önemli:
- Erişilebilirlik: bir switch arızası tüm segmenti çökertebilir.
- Güvenlik/operasyon: izleme ve segmentasyon çoğu zaman merkezi switching noktasında başlar.

---

### 2) Bus topolojisi (paylaşılan ortam)
![02](../../../assets/imported/thm-intro-to-lan/M2-02-02.png)

Ne görüyorsun:
- Birden fazla cihaz tek bir omurgayı paylaşıyor.

Ne anlama geliyor:
- Paylaşılan ortam, ağ büyüdükçe çakışmayı artırır ve arızayı izole etmeyi zorlaştırır.

Bu neden önemli:
- Güvenilirlik: tek bir kopukluk herkesi etkileyebilir.
- Tarihsel olarak paylaşılan ortamlı ağlarda sniffing/dinleme mantığını kavramak daha kolaydır.

---

### 3) Halka topolojisi (arızanın yayılması)
![03](../../../assets/imported/thm-intro-to-lan/M2-02-03.png)

Ne görüyorsun:
- Cihazlar bir döngü oluşturuyor; alıştırma bir bağlantıyı kesmeyi öneriyor.

Ne anlama geliyor:
- Yedeklilik olmadan tek bir kopukluk tüm halkayı bozabilir.

Bu neden önemli:
- Ağ tasarımı tercihlerinin arıza durumundaki dayanıklılığı belirlediğini pekiştiriyor.

---

### 4) Switch ve Router (Katman 2 ve Katman 3 rolleri)
![04](../../../assets/imported/thm-intro-to-lan/M2-02-04.png)

Ne görüyorsun:
- Görsel karşılaştırma: switch LAN içinde dağıtım yapar; router farklı ağları birbirine bağlar.

Ne anlama geliyor:
- Switch: LAN içinde yerel teslimat.
- Router: paketleri ağlar/subnet’ler arasında gönderir; “yerel mi uzak mı” kararının verildiği noktadır.

Pratikte neden önemli:
- Birçok “servise erişemiyorum” hatası aslında routing, gateway ya da segmentasyon sorunudur.

---

### 5) Topoloji/routing terimleri kontrolü (bulanık)
![05](../../../assets/imported/thm-intro-to-lan/M2-02-05.png)

Bunun doğruladığı şey:
- Terimleri ezberlemek yerine topoloji ödünleşimlerini ve cihaz rollerini (switch ve router) ayırt edebildiğin.

---

### 6) Subnetting’e giriş (ağları bilinçli olarak bölmek)
![06](../../../assets/imported/thm-intro-to-lan/M2-02-06.png)

Ne görüyorsun:
- Benzetme: bir şirketi departmanlara ayırmak = bir ağı subnet’lere ayırmak.

Ne anlama geliyor:
- Subnetting yönetilebilir sınırlar oluşturur: daha az broadcast gürültüsü, daha net politika bölgeleri, daha temiz troubleshooting.

Güvenlik açısı:
- Subnet’ler çoğu zaman segmentasyonun temelidir (kullanıcılar, sunucular, yönetim ağı).

---

### 7) Network/Host/Gateway rolleri (adresler nasıl kullanılır)
![07](../../../assets/imported/thm-intro-to-lan/M2-02-07.png)

Ne görüyorsun:
- Oktetlere ayrılmış IPv4 ve roller: ağ adresi, host adresi, varsayılan gateway.

Ne anlama geliyor:
- **Varsayılan gateway**, hedef yerel olmadığında trafiğin gittiği yerdir.
- Subnetting, “yerel”in ne anlama geldiğine karar vermekle ilgilidir.

---

### 8) Subnetting bilgi kontrolü (bulanık)
![08](../../../assets/imported/thm-intro-to-lan/M2-02-08.png)

Bunun doğruladığı şey:
- Subnet maskesi kavramlarını pratikteki “yerel mi uzak mı” kararıyla ilişkilendirebildiğin.

---

### 9) ARP (LAN içinde IP ↔ MAC eşlemesi)
![09](../../../assets/imported/thm-intro-to-lan/M2-02-09.png)

Ne görüyorsun:
- ARP istek/yanıt akışı ve önbellekleme.

Ne anlama geliyor:
- IP hedefi mantıksal olarak tanımlar ama Ethernet teslimatı için bir MAC adresi gerekir.
- ARP, yerel ağda bu boşluğu kapatır.

---

### 10) ARP bilgi kontrolü (bulanık)
![10](../../../assets/imported/thm-intro-to-lan/M2-02-10.png)

Bunun doğruladığı şey:
- MAC (fiziksel tanımlayıcı) ile IP’yi (mantıksal tanımlayıcı) ayırt edebildiğin ve ARP’nin rolünü anladığın.

---

### 11) DHCP (otomatik yapılandırma) + bilgi kontrolü (bulanık)
![11](../../../assets/imported/thm-intro-to-lan/M2-02-11.png)

Ne görüyorsun:
- DORA akışı: Discover → Offer → Request → ACK.

Ne anlama geliyor:
- DHCP, ağa katılan host’ların IP yapılandırmasını otomatikleştirir.

Güvenlik açısı:
- Sahte (rogue) bir DHCP sunucusu gateway/DNS ayarlarını etkileyip trafiği yönlendirebilir; yapılandırmayı kontrol eden, gücü elinde tutar.

---

## Özet
Bu oda topoloji + cihaz rolleri + subnetting + ARP + DHCP konularını, LAN iletişiminin gerçekte nasıl işlediğine dair tek bir zihinsel modelde birleştiriyor.

---

- [TryHackMe odası](https://tryhackme.com/room/introtolan)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M2-02-Intro_to_LAN.md)
