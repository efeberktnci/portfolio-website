---
title: "Sanallaştırmanın Temelleri"
description: "İlk ekran görüntüsü net bir problem tanımı ortaya koyuyor: modern internet servisleri esnek ve ölçeklenebilir işlem gücüne ihtiyaç duyar, ama her servis için ayrı fiziksel sunucu yaklaşımı pahalı ve verimsiz hâle gelir."
---

## Yönetici Özeti
- Bu oda eski "bir sunucu = bir uygulama" modelinin maliyet, hız ve donanım verimliliği açısından neden iyi ölçeklenmediğini açıklıyor.
- Sanallaştırma katmanlarını net bir şekilde tanıtıyor: **fiziksel sunucu -> hypervisor -> sanal makineler -> container’lar**.
- Pratik kapanış izleme ve operasyonlara odaklanıyor: bir sanallaştırma dashboard’undan VM durumlarını, host kapasitesini, uptime’ı ve arıza durumlarını okumak.

## Oda Bilgileri
- Tür: Walkthrough + pratik yönetim senaryosu
- Yol: Pre Security (Computer Fundamentals bölümü)
- Ana kavramlar: kaynak paylaşımı, hypervisor rolleri, Type 1 ve Type 2, VM izolasyonu, container’lar, operasyonel izleme

## Çözüm (Kanıt + Analiz)

### 1) Bu oda neden var: tek amaçlı fiziksel sunucuların ötesine ölçeklenmek
![M4-04-01 Giriş ve öğrenme hedefleri](../../../assets/imported/thm-virtualisation-basics/M4-04-01-room-overview.png)

İlk ekran görüntüsü net bir problem tanımı ortaya koyuyor: modern internet servisleri esnek ve ölçeklenebilir işlem gücüne ihtiyaç duyar, ama her servis için ayrı fiziksel sunucu yaklaşımı pahalı ve verimsiz hâle gelir.  
Oda metni, sanallaştırmanın tam olarak bu sorunu çözmek için ortaya çıktığını açıkça söylüyor.

Bu ekranda gösterilen önemli detaylar:
- Yönetici senaryosu ("bir web sitesini barındıran bilgisayarın donanım kullanımını iyileştirmek") konuyu sadece teori olarak değil, gerçek bir operasyonel problem olarak çerçeveliyor.
- Öğrenme hedefleri spesifik ve kademeli:
  1. Tek tek fiziksel sunucuların neden verimsiz olduğunu anlamak.
  2. Sanallaştırmanın kullanım oranı ve ölçeklenebilirlik sorunlarını nasıl çözdüğünü anlamak.
  3. Sanal makine bileşenlerini anlamak.
  4. Container’ların deployment’ı nasıl daha da optimize ettiğini anlamak.

Güvenlik ve mühendislik açısından önemi:
- Bu, paylaşılan altyapı riskini anlamanın temeli.
- AppSec ve Product Security’de sıklıkla sanallaştırılmış platformlarda çalışan uygulamaları değerlendirirsin, bu yüzden izolasyon sınırlarının nerede oluştuğunu bilmek zorunlu.

---

### 2) Eski modelin çöküşü: "Bir sunucu = bir uygulama" maliyet ve kullanım oranı problemi
![M4-04-02 Sanallaştırmaya genel bakış ve sorunlu noktalar](../../../assets/imported/thm-virtualisation-basics/M4-04-02-what-is-virtualization.png)

Bu bölüm tarihsel deployment örüntüsünü ve başarısızlıklarını çok doğrudan gösteriyor.  
Oda metni, her servisi ayrı fiziksel makinelerde çalıştırmanın tam olarak hangi sorunları doğurduğunu listeliyor:

- Yüksek maliyet (donanım + elektrik + soğutma + bakım + veri merkezi alanı).
- Düşük kullanım oranı (sunucular çoğu zaman boşta kalır, CPU, bellek ve depolama boşa gider).
- Yavaş deployment (yeni bir fiziksel sunucunun kurulumu günler/haftalar sürebilir).
- Düşük esneklik (ani talep artışları yeni donanım satın almayı gerektirir).

Görsel bunu pekiştiriyor: web/veritabanı/pazarlama için ayrı ayrı adanmış sunucular, düşük ortalama donanım kullanımıyla birlikte mükerrer harcama anlamına geliyor.

Ardından oda geçiş fikrini tanıtıyor:
- "fiziksel sunucuların yerini almak" değil,
- **aynı fiziksel sunucuyu güvenli ve verimli bir şekilde paylaşmak**.

Hypervisor da tam burada, donanım ile izole iş yükleri arasındaki kontrol katmanı olarak devreye giriyor.

---

### 3) Bina benzetmesi: gayrimenkulü sanallaştırma mimarisine eşlemek
![M4-04-03 Hypervisor ile bina benzetmesi](../../../assets/imported/thm-virtualisation-basics/M4-04-03-hypervisor-types.png)

Bu ekran görüntüsü odadaki en temiz zihinsel modellerden birini sunuyor:
- Bina = fiziksel sunucu
- Daireler = sanal makineler
- Kiracılar = uygulamalar ya da işletim sistemleri
- Bina yöneticisi = hypervisor

Diyagram israf ile verimliliği görsel olarak karşılaştırıyor:
- Sol taraf: kapasitenin çoğu boş, tek bir kiracı binanın tüm yükünü taşıyor.
- Sağ taraf: ayrı dairelere izole edilmiş birden fazla kiracı, binanın temel kaynaklarını paylaşıyor.

Diyagramın altındaki metin önemli bir teknik noktanın da altını çiziyor:
- Her VM kendi OS’i/uygulamaları/ayarlarıyla bağımsız bir sistem gibi davranır,
- tüm VM’ler aynı fiziksel donanımı paylaşıyor olsa bile.

Operasyonel değeri:
- İş yükü ayrımını kaybetmeden daha iyi donanım kullanımı.
- Yeni VM’ler yazılım tanımlı birimler olduğu için daha hızlı servis hazırlama.

---

### 4) Sanallaştırma bileşenlerine derinlemesine bakış: hypervisor sorumlulukları + Type 1/Type 2 kararları
![M4-04-04 Sanallaştırma bileşenleri ve kullanım alanları](../../../assets/imported/thm-virtualisation-basics/M4-04-04-virtual-machines-vs-containers.png)

Bu, odadaki mimari açıdan en yoğun ekran.  
Metin somut hypervisor sorumlulukları veriyor:
- bir fiziksel bilgisayarı birden fazla sanal bilgisayara bölmek,
- her VM’e CPU/bellek/depolama ayırmak,
- VM’leri izole ve güvende tutmak,
- VM yaşam döngüsünü yönetmek (başlatma, durdurma, duraklatma, klonlama, silme).

Ardından hypervisor türlerini pratik bağlamla ayırıyor:
- Type 1: doğrudan donanım üzerinde çalışır, production/veri merkezi tarzı ortamlar için daha uygundur.
- Type 2: bir host OS’in üzerinde çalışır, yerel öğrenme/test/küçük lab’lar için daha uygundur.

Kullanım alanı tablosu bunu örneklerle destekliyor:
- production/veritabanı/veri merkezi Type 1’e doğru eşleniyor,
- malware testi/yazılım testi/Kali lab’ı tarzı aktiviteler Type 2’ye doğru eşleniyor.

Alt bölüm VM’leri açıkça tanımlıyor:
- kendi sanal CPU’su/RAM’i/depolaması/ağı vardır,
- farklı işletim sistemleri çalıştırabilir,
- diğer VM’lerden izoledir.

Aynı bölümden bir güvenlik notu:
- Sanallaştırılmış lab’larda malware testi yine de sıkı host koruması ve izolasyon stratejisi gerektirir.
- VM izolasyonu yardımcı olur, ama operasyonel hatalar yine de host’u ya da diğer iş yüklerini açığa çıkarabilir.

---

### 5) Container’lar bölümü: daha hafif izolasyon modeli ve VM’lerle ilişkisi
![M4-04-05 Container’lar ve VM ilişkisi](../../../assets/imported/thm-virtualisation-basics/M4-04-05-cloud-and-virtualization.png)

Bu ekran görüntüsü container’laştırmayı VM’lerden sonraki optimizasyon katmanı olarak ele alıyor.

Odada doğrudan belirtilen temel noktalar:
- Container hafiftir ve genellikle tek bir uygulamayı ve gerekli bağımlılıklarını çalıştırır.
- Container’lar tam bir misafir OS taşımak yerine host’un kernel’ini paylaşır.
- Tam VM’lere göre daha hızlı başlar ve daha az kaynak tüketirler.
- Host kernel’iyle uyumluluk kısıtlarına uymak zorundadırlar.

Diyagram katmanları görselleştiriyor:
- Fiziksel Sunucu
- Hypervisor
- VM A / VM B
- Bir VM bağlamı içinde çalışan container’lar

Metin özeti önemli ve dengeli:
- VM’ler "tam daire" tarzında daha güçlü ayrım ve esneklik sağlar.
- Container’lar hızlı, ölçeklenebilir deployment’lar için optimize edilmiş "hafif odalar" sağlar.

Gösterilen pratik öneri:
- Container’laştırılmış iş yüklerini oluşturmak/deploy etmek/çalıştırmak için ana akım bir platform olarak Docker.

---

### 6) Pratik dashboard operasyonları: kapasite baskısı, arıza durumları ve VM yönetim kararları
![M4-04-06 Sanallaştırma yöneticisi uygulaması](../../../assets/imported/thm-virtualisation-basics/M4-04-06-summary-quiz.png)

Bu, odadaki gerçek dünyaya en yakın ekran, çünkü kavramdan operasyona geçiyor.

Ekran görüntüsünün sol panelinde gösterilenler:
- Kritik kapasiteye yaklaşmış bir host (`HV-PROD-02`):
  - CPU ~%98
  - Bellek ~%90
  - Depolama ~%95
  - açıkça neredeyse dolu olarak işaretlenmiş
- Bağlantısı kesilmiş / çalışmayan ve aktif kullanımı %0 olan başka bir host (`HV-BACKUP-01`).
- Operasyon verisini yorumlamaya odaklanan soru seti:
  - en uzun süredir çalışan VM,
  - en çok bellek tüketen VM,
  - bir sunucu sorunu çözüldükten sonra çalışan VM sayısı,
  - en fazla VM yükü taşıyan fiziksel host.

Sağ panelin (Virtualization Manager) ekledikleri:
- Üst seviye ortam özet kartları (host sayısı, çalışan/durdurulmuş VM’ler, datastore’lar).
- Durum/aksiyon kontrolleri içeren VM envanter tablosu.
- Kaynak sağlığı için merkezi host izleme bölümü.

Neden önemli:
- Sanallaştırma sadece "VM oluşturmak" değildir; sürekli bir kaynak yönetişimidir.
- Kapasite sıcak noktaları (CPU/bellek/depolamadaki kırmızı bölgeler) uptime’ı ve performansı doğrudan etkiler.
- Arıza yönetimi bir koordinasyon işidir: VM durumu, host durumu ve yerleşim kararları birlikte izlenmelidir.

Güvenlik ve güvenilirlik açısı:
- Aşırı yüklenmiş host’lar kararsızlık riskini ve olay olasılığını artırır.
- Bağlantısı kesilmiş altyapı bileşenleri yedekliliği ve dayanıklılığı azaltır.
- Net görünürlük (durum, uptime, host eşlemesi) güvenli operasyonların bir parçasıdır, çünkü kör altyapı gizli risk yaratır.

## Güvenlik Notları (Portfolyo Katmanı)

### Etki
- Kötü sanallaştırma yönetimi performans çöküşüne, kesinti riskine ve izolasyona olan güvenin zayıflamasına yol açar.
- Kötü yönetilen paylaşılan altyapı, tek bir host sorununu birden çok servisi etkileyen bir soruna dönüştürebilir.

### Düzeltme / İyi Uygulama
- Host doygunluğunu sürekli izle ve kritik seviyelerden önce alarm eşikleri tanımla.
- Host yedekliliğini sağlıklı tut; bağlantısı kesilmiş bir yedek node’a güvenme.
- Bir iş yükü yerleşim stratejisi kullan (VM’leri doğru boyutlandır, ağır VM’leri yeniden dengele, uptime ve sağlık trendlerini takip et).

### Nasıl Test Edilir
- Dashboard’ların host başına CPU/bellek/depolama ve VM eşlemesini gerçek zamanlı gösterdiğini doğrula.
- Yüksek yük koşullarını simüle et ve alarm + düzeltme iş akışını doğrula.
- VM yaşam döngüsü kontrollerinin ve durum geçişlerinin loglandığını ve denetlenebilir olduğunu doğrula.

---

- [TryHackMe odası](https://tryhackme.com/room/virtualisationbasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M4-04-Virtualisation_Basics.md)
