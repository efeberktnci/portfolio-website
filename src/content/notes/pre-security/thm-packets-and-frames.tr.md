---
title: "Paketler ve Frame’ler"
description: "AppSec için bile bu önemli, çünkü gerçek zafiyetlerin çoğunun kökeninde \"katman karışıklığı\" yatıyor: kimlik için yanlış katmana güvenmek, kontrolleri yanlış katmana yerleştirmek ya da bir güvenlik duvarının neyi koruyup neyi koruyamayacağını yanlış anlamak."
---

## Yönetici Özeti
Bu oda "OSI Modeli" kavramlarını, verinin ağlar üzerinde gerçekte nasıl taşındığına odaklanarak birbirine bağlıyor:

- **Paketler ve Frame’ler** ve neden kullanıldıkları (verimlilik + adresleme)
- **Kapsülleme** (her katman kendi metadata’sını ekler)
- Pratik açıdan **TCP** ve **UDP** (güvenilirlik ve hız)
- **Port’ların** neden var olduğu ve ağ trafiğini doğru uygulamaya/servise nasıl eşlediği

AppSec için bile bu önemli, çünkü gerçek zafiyetlerin çoğunun kökeninde "katman karışıklığı" yatıyor:
kimlik için yanlış katmana güvenmek, kontrolleri yanlış katmana yerleştirmek ya da bir güvenlik duvarının neyi koruyup neyi koruyamayacağını yanlış anlamak.

---

## Kanıtlar (1–9) + detaylı analiz

### 1) Paketler ve Frame’ler (OSI bağlamı + önemli header’lar)
![01](../../../assets/imported/thm-packets-and-frames/M2-04-01.png)

Gördüklerin:
- Oda **paketler** ile **frame’ler** arasındaki farkı tanıtıyor ve bunu OSI’ye bağlıyor:
  - Paket ≈ Katman 3 (Network), IP seviyesinde adresleme bilgisi içerir.
  - Frame ≈ Katman 2 (Data Link), bir paketi yerel ağ içinde teslim edilmek üzere sarar (MAC seviyesinde teslimat).

Tabloda gösterilen temel kavramlar (bu header’lar neden var):
- **Time To Live (TTL):** yönlendirme hataları yüzünden bir paketin sonsuza kadar döngüde kalmasını önler. Her router hop’u genellikle TTL’i azaltır.
- **Checksum:** bozulmuş verinin tespit edilebilmesi için bütünlük kontrolü.
- **Source Address / Destination Address:** IP seviyesindeki "dönüş adresi" ve "hedef adres".

Bunun önemi (pratik düşünce):
- **IP adresleriyle** uğraşıyorsan genellikle paketlerden ve Katman 3 yönlendirmesinden bahsediyorsundur.
- **MAC adresleriyle** uğraşıyorsan genellikle Katman 2 yerel teslimatın içindesindir.

Güvenlik açısı:
- TTL ve yönlendirme davranışı, taramaların ve traceroute’un ağ yapısını ortaya çıkarabilmesinin nedenlerinden biri.
- Checksum’lar bozulma tespitinin var olduğunu gösteriyor, ama bu kriptografik bütünlükle (TLS/HMAC) aynı şey değil. Saldırganlar pek çok bağlamda paketleri değiştirip checksum’ı yeniden hesaplayabilir.

---

### 2) TCP/IP modeli + TCP bağlantı tabanlıdır
![02](../../../assets/imported/thm-packets-and-frames/M2-04-02.png)

Gördüklerin:
- TCP/IP’nin genellikle basitleştirilmiş bir model olarak sunulduğuna dair kısa bir özet ve ardından **TCP**’nin **bağlantı tabanlı** olmasına odaklanma.
- TCP’nin artılarını/eksilerini karşılaştıran bir tablo ve yaygın TCP header alanlarını gösteren bir tablo.

Yorum:
- Bağlantı tabanlı olması, veri akmaya başlamadan önce iki tarafın parametreler üzerinde anlaşması demek (bu da **üçlü el sıkışmayı** kurar).
- Listelenen TCP header alanları (port’lar, IP’ler, sıra numarasıyla ilgili alanlar) TCP’nin güvenilir ve sıralı teslimat yapabilmesi için var.

AppSec eşlemesi:
- Pek çok "ağ kontrolü" TCP varsayımları üzerine kurulur: oturumlar, timeout’lar, rate limit’ler, load balancer health check’leri.
- TCP’nin durum (state) tuttuğunu anlamak bazı savunmaları (ve durumsuz UDP’nin neden farklı davrandığını) anlamana yardımcı olur.

---

### 3) TCP kontrol bayrakları + el sıkışma/kapanış terminolojisi
![03](../../../assets/imported/thm-packets-and-frames/M2-04-03.png)

Gördüklerin:
- Yaşam döngüsü boyunca kullanılan TCP mesaj türlerini/bayraklarını listeleyen bir tablo:
  - **SYN** (bağlantıyı başlat)
  - **SYN/ACK** (sunucu onaylar + senkronize eder)
  - **ACK** (onay)
  - **DATA** (payload)
  - **FIN** (düzgün kapanış)
  - **RST** (ani sıfırlama)

Nasıl okunmalı:
- Bu bayraklar, güvenilir bir kanal kurmak ve kapatmak için TCP’nin “dili”.
- **RST** önemli, çünkü genellikle bir şey bağlantıyı aktif olarak reddettiğinde (ya da araya giren bir cihaz müdahale ettiğinde) görünür.

Güvenlik açısı:
- Tekrarlanan **RST** yanıtları filtrelemeye, güvenlik duvarı davranışına ya da kapalı bir servise işaret edebilir.
- Bu bayraklar aynı zamanda pek çok IDS/IPS imzasının ve stateful güvenlik duvarı davranışının temelidir.

---

### 4) TCP üçlü el sıkışması (SYN → SYN/ACK → ACK)
![04](../../../assets/imported/thm-packets-and-frames/M2-04-04.png)

Gördüklerin:
- Alice ↔ Bob arasında şu adımların tamamlandığını gösteren görsel bir diyagram:
  1) SYN
  2) SYN/ACK
  3) ACK
- Sıra numaralarına ve veriyi yeniden oluşturmak için iki tarafın neden anlaşması gerektiğine dair bir not.

El sıkışma neden var:
- Şunları kesinleştirir:
  - iki taraf da gönderip alabiliyor,
  - iki taraf da başlangıç sıra numaraları üzerinde anlaşıyor,
  - bağlantı artık güvenilir ve sıralı veri taşıyabilir.

AppSec/altyapı açısı:
- El sıkışma davranışı sayesinde "port açık mı?" sorusu uygulama protokollerini konuşmadan test edilebilir.
- SYN flood saldırılarının var olmasının nedeni de bu: sunucuları yarı açık bağlantılar için durum ayırmaya zorlamak.

---

### 5) TCP bağlantısının kapatılması (FIN + ACK dizisi)
![05](../../../assets/imported/thm-packets-and-frames/M2-04-05.png)

Gördüklerin:
- Düzgün bir TCP kapanışını gösteren diyagram: Alice ile Bob arasında FIN/ACK alışverişleri.

Neden önemli:
- TCP durum tutar ve kaynakları elinde tutabilir. Düzgün kapanış gereksiz kaynak tüketimini önler.
- Production sistemlerde "sızdıran" bağlantılar, "uygulama yavaş" gibi görünen ama aslında transport katmanında kaynak tükenmesi olan performans sorunlarına yol açabilir.

Güvenlik açısı:
- Bağlantı yönetimi sorunları DoS durumlarına katkıda bulunabilir.
- Bazı güvenlik araçları normal kapanış davranışına güvenir; anormal reset’ler loglama/telemetriyi bozabilir.

---

### 6) Pratik görevin tamamlanması (statik lab / bayrak sorusu)
![06](../../../assets/imported/thm-packets-and-frames/M2-04-06.png)

Gördüklerin:
- Oda, etkileşimli/statik bir lab kullanarak bir TCP alışverişini doğru sırayla yeniden kurmanı istiyor.

Bunun öğrettiği (cevap metni olmasa bile):
- TCP yaşam döngüsü mesajlarının doğru sırasını içselleştirmek zorunda kalıyorsun.
- “Bir kere okudum”u “bir capture/log’da tanıyabilirim”e dönüştürmenin uygulamalı bir yolu.

Güvenlik açısı:
- Bu beceri doğrudan Wireshark capture’larını okumaya ve el sıkışma hatalarını teşhis etmeye aktarılıyor.

---

### 7) UDP özeti + TCP ile ortak header’lar
![07](../../../assets/imported/thm-packets-and-frames/M2-04-07.png)

Gördüklerin:
- UDP **durumsuz (stateless)** olarak tanımlanıyor (el sıkışma yok, bağlantı durumu yok).
- UDP’nin avantajlarını/dezavantajlarını karşılaştıran bir tablo.
- UDP’nin yine de ihtiyaç duyduğu alanları gösteren bir header tablosu (TTL, kaynak/hedef adresler, port’lar, veri).

Yorum:
- "Durumsuz" demek "yapısız" demek değil; TCP’deki gibi yerleşik bir güvenilirlik konuşması olmadığı anlamına geliyor.
- UDP genellikle hızın önemli olduğu ve ara sıra kaybın kabul edilebilir olduğu durumlarda kullanılır.

Güvenlik açısı:
- Durumsuz protokolleri tamamen stateful varsayımlarla korumak daha zordur.
- UDP altyapıda yaygındır (DNS ve keşif benzeri diğer davranışlar), bu yüzden onu anlamak tuhaf, aralıklı sorunları ayıklarken işe yarar.

---

### 8) UDP istek/yanıt örüntüsü (el sıkışma yok)
![08](../../../assets/imported/thm-packets-and-frames/M2-04-08.png)

Gördüklerin:
- Basitleştirilmiş bir UDP alışverişi: SYN/SYN-ACK/ACK olmadan istek → yanıt(lar).

Bunun pekiştirdiği:
- UDP iletişimi transport seviyesinde “gönder ve umut et” mantığıyla çalışır.
- Gerekiyorsa her türlü güvenilirlik uygulama protokolünün kendisi tarafından (yeniden denemeler, sıra ID’leri) sağlanmalıdır.

Güvenlik açısı:
- UDP üzerindeki bazı uygulama protokollerinin kendi anti-replay ve sıralama mekanizmalarını uygulamasının nedeni bu.
- UDP servislerini test etmenin çoğu zaman tarayıcı tabanlı hata ayıklama yerine paket seviyesinde araçlar gerektirmesinin nedeni de bu.

---

### 9) Port’lara giriş (trafiği doğru servise eşlemek)
![09](../../../assets/imported/thm-packets-and-frames/M2-04-09.png)

Gördüklerin:
- Port’ların neden var olduğunu açıklayan bir "liman" benzetmesi.
- Yaygın protokolleri port numaralarıyla eşleyen bir tablo (FTP 21, SSH 22, HTTP 80, HTTPS 443, SMB 445, RDP 3389).
- Bir host’a belirli bir port üzerinden bağlanmaya atıfta bulunan pratik bir görev.

Neden önemli:
- Bir IP adresi seni bir makineye/ağa ulaştırır. Bir **port** ise seni o makinedeki belirli bir **servise** ulaştırır.
- Varsayılan port’lar sihir değil, gelenektir. Servisler standart olmayan port’larda çalışabilir, ama bu durumda istemcilerin nereye bağlanacaklarını bilmesi gerekir.

Güvenlik açısı:
- Hassas servisleri erişilebilir port’larda açıkta bırakmak, ele geçirilmenin en hızlı yollarından biridir (ör. açıkta kalan RDP/SMB).
- “Saldırı yüzeyi” dendiğinde ağ seviyesinde çoğu zaman kastedilen şudur: “Hangi port’larda ne dinliyor ve nereden erişilebilir?”

---

## Özet (bundan sonra kullanacaklarım)
- Paketler/frame’ler ve kapsülleme, IP/MAC/port’ların arkasındaki "tesisat".
- TCP ve UDP farkı, bazı uygulamaların neden güvenilir, bazılarının neden kayıplı hissettirdiğini (ve bazı saldırıların neden bağlantı durumunu hedef aldığını) açıklıyor.
- Port’lar, ağ bağlantısı ile uygulamanın açığa çıkması arasındaki köprü.

Bu oda OSI modelini uygulanabilir kılıyor: model bir diyagram olmaktan çıkıp hata ayıklama + güvenlik muhakemesi aracına dönüşüyor.

---

- [TryHackMe odası](https://tryhackme.com/room/packetsframes)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M2-04-Packets_and_Frames.md)
