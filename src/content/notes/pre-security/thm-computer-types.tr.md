---
title: "Bilgisayar Türleri"
description: "Gördüğün şey: ev Wi‑Fi ağına bağlı bir “akıllı buzdolabı” hakkında kısa bir hikâye. Mesele şu: bilişim artık sadece telefonlarda/dizüstülerde değil, her yerde."
---

## Yönetici Özeti
- Bu oda “bilgisayar” kavramını dizüstü/masaüstü bilgisayarların ötesine taşıyor ve modern ortamları **son kullanıcı cihazları + sunucular + gömülü/IoT sistemler** karışımı olarak çerçeveliyor.
- Amaç, **“işe uygun araç”** konusunda hızlı bir sezgi geliştirmek: mobilite, performans, maliyet ve güvenilirlik arasındaki ödünleşimler hangi tür bilgisayarı seçeceğini belirler.
- Güvenlik çıkarımı: farklı bilgisayar türleri farklı tehdit modelleri demektir (yama/izleme, kimlik, fiziksel erişim, ağ maruziyeti ve güncelleme mekanizmaları büyük ölçüde değişir).

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 4 (Computer Fundamentals)
- Odak: gördüğün bilgisayarlar ve görmediğin bilgisayarlar (sunucular, IoT, gömülü sistemler) + ödünleşimler

## Adım Adım Çözüm (Görev görev)

### 1) Giriş: günlük hayattaki “gizli bilgisayarları” bulmak
**Gördüğün şey:** ev Wi‑Fi ağına bağlı bir “akıllı buzdolabı” hakkında kısa bir hikâye. Mesele şu: bilişim artık sadece telefonlarda/dizüstülerde değil, her yerde.

**Bunun öğrettiği:**
- “Bilgisayar”, veri işleyebilen, mantık çalıştırabilen ve diğer sistemlerle etkileşime girebilen her sistemdir.
- Aklımıza gelmeyen birçok cihaz (buzdolapları, kapı zilleri, kameralar) ağlara bağlanan ve veri alışverişi yapan bilgisayarlar içerir.

**Güvenlik merceği:**
- Gizli bilgisayarlar genellikle **daha az görünürdür** (klavye/ekran yok), ama yine de yazılımları, kimlik bilgileri, ağ erişimleri ve zafiyetleri vardır.
- Tüketici IoT cihazlarının güncelleme hijyeni genellikle zayıftır → uzun ömürlü riskler (varsayılan kimlik bilgileri, güncel olmayan firmware, erişime açık servisler).

![Görev 1 - Giriş: gizli bilgisayarlar](../../../assets/imported/thm-computer-types/M4-02-01-intro-hidden-computers.png)

### 2) Önünde oturduğun bilgisayarlar (dizüstü, masaüstü, iş istasyonu, sunucu)
Bu bölüm, birbirine benzer görünebilen ama farklı amaçlar için üretilmiş “bilgisayar türlerini” karşılaştırıyor.

**Tabloda gösterilen temel farklar:**
- **Dizüstü**: taşınabilir günlük kullanım (mobilite öncelikli).
- **Masaüstü**: sabit bir konumda sürekli performans (güç/soğutma öncelikli).
- **İş istasyonu**: profesyonel hassasiyet/güvenilirlik (özel bileşenler, kararlılık).
- **Sunucu**: ağ üzerinden birçok kullanıcıya servis sağlar (genellikle kendine ait ekran/klavyesi yoktur).

**Bu ayrımlar neden önemli:**
- Mobilitenin bedeli performanstır: dizüstüler sürekli ağır iş yükü altında performans düşürür (throttling).
- Güvenilirliğin bedeli paradır: sunucular yedeklilik (güç kaynakları, diskler) kullanır ve kesintisiz çalışacak şekilde tasarlanır.

**Güvenlik merceği:**
- Sunucular *sürekli açık* ve ağa maruzdur → sıkılaştırma (hardening), yama ve izleme kritik hâle gelir.
- İş istasyonları genellikle hassas üretim verisi işler (mühendislik, tasarım) → veri koruma ve uç nokta güvenliği önem kazanır.
- Dizüstüler ağlar arasında dolaşır → Wi‑Fi riskleri, cihaz hırsızlığı ve uç nokta şifrelemesi merkezî konular olur.

![Görev 2 - Bilgisayar türleri karşılaştırması](../../../assets/imported/thm-computer-types/M4-02-02-computers-you-sit-in-front-of.png)

### 3) Gizli bilgisayarlar 2. ay (akıllı telefon, tablet, IoT cihazı, gömülü bilgisayar)
**Gördüğün şey:** doğrudan (telefon/tablet) ve dolaylı (IoT/gömülü) etkileşimde bulunduğun bilgisayar kategorilerini karşılaştıran bir tablo.

**Temel kavram:** **IoT ve gömülü**
- **IoT cihazı**: tek bir amaç için üretilmiş, ağa bağlı cihaz (termostat, kapı zili, takip cihazı).
- **Gömülü bilgisayar**: başka bir cihazın içine yerleştirilmiş, genellikle tek bir işi “arka planda” güvenilir şekilde yapan bilgisayar (kontrolcüler, sensörler, çipler).

Bu ikisi örtüşür, ama bağlantı temel ayırt edici unsurdur: gömülü sistemin ağa bağlı *olması gerekmez*, IoT ise tanımı gereği genellikle ağa bağlıdır.

**Güvenlik merceği:**
- Bağlantı saldırı yüzeyini büyütür: ağa bağlandığı anda port’lar/servisler, kimlik doğrulama, güncelleme kanalları ve olası uzaktan maruziyet devreye girer.
- Gömülü sistemlerin ömrü genellikle uzundur ve yamaları sınırlıdır → tasarım aşamasındaki güvenlik (secure boot, imzalı güncellemeler) daha da önemli hâle gelir.

![Görev 3 - Gizli bilgisayarlar (IoT ve gömülü)](../../../assets/imported/thm-computer-types/M4-02-03-hidden-computers-month2.png)

### 4) “İşe uygun araç” (ödünleşimler) + interaktif challenge
**Gördüğün şey:** oda, her şey için mükemmel bir bilgisayar olmadığını vurguluyor; her tasarım bir ödünleşimdir:
- Mobilite ve sürekli güç
- Güvenilirlik ve maliyet (yedeklilik)
- Tek bir işi “sessizce” iyi yapan amaca özel cihazlar

Ardından interaktif bir alıştırmayı tamamlıyorsun (günlük nesnelerde bilgisayar türlerini bulmak / final quiz) ve tamamlama geri bildirimi alıyorsun.

**Güvenlik merceği:**
- Ödünleşimler güvenlik sonuçları doğurur:
  - Ucuz IoT → daha zayıf yama döngüleri
  - Sürekli açık sunucular → daha yüksek maruziyet
  - Mobil uç noktalar → daha yüksek hırsızlık/kaybolma riski
- Savunmacı zihniyeti şudur: cihaz türünü belirle, sonra doğru kontrolleri uygula (sıkılaştırma, izleme, ağ segmentasyonu, güncelleme stratejisi).

![Görev 4 - İnteraktif challenge tamamlandı](../../../assets/imported/thm-computer-types/M4-02-04-interactive-challenge-complete.png)

## Güvenlik Notları (Portfolyo katmanı)

### Etki
- Tüm cihazlara aynı şekilde davranmak boşluklara yol açar: sunucuların, dizüstülerin ve IoT’nin maruziyetleri ve operasyonel kısıtları farklıdır.
- “Gizli” bilgisayarlar (IoT/gömülü) yönetilmediğinde ağlara sessiz giriş noktaları hâline gelebilir.

### Düzeltme / İyi Pratik
- Cihazları türüne göre envantere al (uç noktalar, sunucular, IoT/gömülü) ve sahiplik + yama sorumluluklarını ata.
- IoT’yi hassas sistemlerden izole tutmak için ağları segmentlere ayır.
- Temel güvenliği zorunlu kıl: cihazın rolüne uygun güçlü kimlik doğrulama, güvenli güncellemeler, loglama ve izleme.

### Nasıl Test Edilir
- Hangi cihazların bulunduğunu ve hangi servisleri dışarı açtıklarını doğrula (varlık keşfi).
- Güncelleme durumunu/firmware sürümlerini ve güvenli güncelleme yollarının olup olmadığını kontrol et.
- Segmentasyon kurallarını teyit et: IoT’nin kritik varlıklara doğrudan yolu olmamalı.

---

- [TryHackMe odası](https://tryhackme.com/room/computertypes)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M4-02-Computer_Types.md)
