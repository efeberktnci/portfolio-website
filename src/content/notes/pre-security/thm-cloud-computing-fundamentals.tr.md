---
title: "Bulut Bilişimin Temelleri"
description: "Bu görev bulutu ani bir değişim olarak değil, zaman içindeki bir evrim olarak sunuyor: - Fiziksel sunucu dönemi (adanmış donanım, yavaş ölçeklenme) - Sanallaştırma aşaması (tek host üzerinde birden çok sanal sunucu, daha iyi kaynak kullanımı) - Otomasyon ve uzaktan…"
---

## Yönetici Özeti
- Oda gerçek bir ölçeklenme problemiyle başlıyor: tek bir yerel makinede barındırılan faydalı bir uygulama, küresel kullanıcılara, yüksek eşzamanlılığa veya kesintisizlik ihtiyaçlarına güvenilir şekilde hizmet veremez.
- Ardından bulut bilişimin fiziksel sunuculardan ve sanallaştırmadan, talep üzerine kullanılabilen ve küresel olarak erişilebilen altyapıya nasıl evrildiğini anlatıyor.
- Pratik bölüm, bulut mimarisi kararlarının aynı anda hem operasyonel hem de finansal olduğunu gösteriyor: VM tipi ve VM durumu aylık maliyeti doğrudan değiştiriyor.

## Oda Bilgileri
- Tür: Giriş + pratik bulut konsolu alıştırmaları
- Yol: Pre Security (Modül 4 ilerlemesi)
- Odak: bulut temelleri, dağıtım/servis modelleri, temel bulut operasyonları ve maliyet davranışı

## Adım Adım Çözüm (Kanıt + Analiz)

### 1) Giriş: yerel barındırma sınıra dayandığında bulut neden gerekli hâle gelir
![M4-05-01 Giriş ve öğrenme hedefleri](../../../assets/imported/thm-cloud-computing-fundamentals/M4-05-01-cloud-intro.png)

Açılış görevi, gerçekçi bir sıkıntıyı göstermek için bir öğrencinin siber güvenlik uygulaması örneğini kullanıyor:
- Uygulama tek bir kişisel bilgisayarda barındırılıyorsa, diğer bölgelerdeki kullanıcılar gecikme yaşayabilir.
- Aynı anda çok sayıda kullanıcı bağlanırsa performans düşer.
- Kişisel makine kapatılırsa servis de çöker.

Oda bulutu açıkça bu büyüme engellerinin çözümü olarak konumlandırıyor.  
Ayrıca bulutu daha önce çalışılan teknolojilerle (sanallaştırma ve container’lar) ilişkilendiriyor; bulutun sihir olmadığını, bu temellerin üzerine kurulmuş bir operasyon katmanı olduğunu gösteriyor.

Bu ekrandaki öğrenme hedefleri odanın kapsamını net şekilde tanımlıyor:
- Bulut bilişim nedir
- Servis modelleri (IaaS, PaaS, SaaS)
- Dağıtım türleri (Public / Private / Hybrid)
- Bulut bilişimin faydaları
- Büyük şirketler bulut platformlarını nasıl kullanıyor

Bu güçlü bir başlangıç, çünkü yalnızca tanım vermek yerine kavramı iş/operasyon bağlamıyla birleştiriyor.

---

### 2) Bulut bilişime genel bakış: tarihsel evrim ve benimsenmenin neden hızlandığı
![M4-05-02 Evrim ve faydalar](../../../assets/imported/thm-cloud-computing-fundamentals/M4-05-02-cloud-models.png)

Bu görev bulutu ani bir değişim olarak değil, zaman içindeki bir evrim olarak sunuyor:
- Fiziksel sunucu dönemi (adanmış donanım, yavaş ölçeklenme)
- Sanallaştırma aşaması (tek host üzerinde birden çok sanal sunucu, daha iyi kaynak kullanımı)
- Otomasyon ve uzaktan yönetim aşaması
- Bulutun doğuşu (donanıma sahip olmadan talep üzerine işlem gücü/depolama kiralama)
- Modern bulut dönemi (container’lar, küresel ölçekli platformlar, yönetilen servisler)

Aynı ekran görüntüsündeki “Cloud Benefits and Characteristics” listesi oldukça net:
- Ölçeklenebilirlik
- Talep üzerine self-servis
- Sadece kullandığın kadar öde
- Altyapı katmanında sağlanan güvenlik kontrolleri
- Yüksek erişilebilirlik
- Küresel erişim

Bu ekrandan çıkardığım önemli yorum:
- Bulutun değeri sadece “sunucunun başka bir yerde olması” değil; hızlı kaynak tahsisi + finansal esneklik + dayanıklı mimari kalıplarıdır.

---

### 3) Bulut türleri + servis modeli sorumlulukları + gerçek sağlayıcı manzarası
![M4-05-03 Dağıtım ve servis modelleri](../../../assets/imported/thm-cloud-computing-fundamentals/M4-05-03-cloud-practical-step1.png)

Bu bölüm yoğun ve çok faydalı, çünkü üç katmanı bir araya getiriyor:

1. Dağıtım türleri:
- Public cloud (paylaşımlı sağlayıcı ortamı, geniş erişilebilirlik, daha düşük yönetim yükü)
- Private cloud (tek bir kurumun kontrolü, daha güçlü izolasyon/yönetişim beklentileri)
- Hybrid cloud (ölçek ve kontrolü dengelemek için public + private karışımı)

2. Servis modelleri:
- IaaS: daha fazlasını sen yönetirsin (işletim sistemi/uygulama yığını), sağlayıcı temel altyapıyı sunar.
- PaaS: sağlayıcı altyapıyı/platformu yönetir, sen uygulama mantığına/deploy’a odaklanırsın.
- SaaS: tarayıcı/uygulama üzerinden tamamen hazır yazılım tüketim modeli.

3. Pazar bağlamı:
- Büyük sağlayıcılar listeleniyor; AWS en yaygın kullanılan olarak öne çıkarılıyor.
- Şirket örnekleri (Netflix, Spotify, Instagram, online mağazalar), bulutun ani trafik artışlarına ve küresel talebe ne kadar uygun olduğunu gösteriyor.

Bu ekran görüntüsündeki IaaS/PaaS/SaaS ev benzetmesi etkili:
- IaaS boş bir daireye benzer (daha fazla kontrol, daha fazla kurulum eforu).
- PaaS yarı eşyalı bir daireye benzer (dengeli kontrol/kolaylık).
- SaaS otelde kalmaya benzer (kullanıma hazır servis).

Bu eşleme, sorumluluk ve operasyonel yük hakkında hızlıca akıl yürütmeye yardımcı oluyor.

---

![M4-05-04 Sorular kontrol noktası](../../../assets/imported/thm-cloud-computing-fundamentals/M4-05-04-cloud-practical-step2.png)

---

### 5) Pratik bulut konsolu: VM yaşam döngüsü ve fiyatlandırma davranışı
![M4-05-05 EC2 tarzı pratik ve faturalandırma](../../../assets/imported/thm-cloud-computing-fundamentals/M4-05-05-vm-pricing-setup.png)

Bu, odanın en somut pratik kısmı.

Ekran görüntüsünün sol tarafı:
- Kullanılmayan VM’lerin durdurulmasını ve ardından faturalandırmanın kontrol edilmesini gösteriyor.
- Bir faturalandırma tablosu, durdurulmuş makinelerin çalışma maliyetine `0` katkı yaptığını doğruluyor.
- Vurgulanan toplam tahmin, operasyonel işlemden sonra maliyetin düştüğünü gösteriyor.

Ekran görüntüsünün sağ tarafı (TryHackMe Cloud Console / EC2 tarzı görünüm):
- Çalışıyor/durduruldu durumlarıyla VM envanteri
- VM oluşturma paneli (isim, tip, durum)
- Instance tipine göre fiyat referansı
- Çalışan/durdurulan sayıları ve tahmini maliyet için özet kartları

Bunun operasyonel olarak kanıtladığı şey:
- Bulut faturalandırması duruma duyarlıdır: çalışan instance’lar maliyet doğurur; durdurulan instance’ların işlem gücü harcaması sıfıra inebilir.
- Instance tipi seçimi aylık kredi/maliyeti ciddi şekilde belirler (`t3.micro`, `t3.small`, `m5.large` farklı aylık değerlerle gösteriliyor).
- Kaynak tahsisi ve bütçe birbirine bağlıdır; mimari tercihler finansal etki incelemesini de içermelidir.

Alttaki soru bloğu, canlı yapılandırmadan aritmetik akıl yürütmeyi pekiştiriyor:
- belirli makineler durdurulduktan sonra toplam ortam maliyeti,
- seçilen bir instance ailesinin aylık maliyeti,
- sadece yeni instance’lar çalışırken maliyetin yeniden hesaplanması,
- başka bir VM tipi eklendikten sonra yeniden hesaplama.

Yani bu adım sadece “VM oluştur” değil; maliyet bilinciyle operasyon yürütmeyi öğretiyor.

---

### 6) Sonuç: terim özeti ve kavramsal kapanış
![M4-05-06 Sonuç ve terimler](../../../assets/imported/thm-cloud-computing-fundamentals/M4-05-06-cloud-summary.png)

Son görev odayı sözlük tarzında temiz bir özetle bitiriyor:
- Public cloud
- Private cloud
- Hybrid cloud
- IaaS
- PaaS
- SaaS
- EC2 (hızlıca oluşturulabilen/boyutlandırılabilen bulut işlem birimleri olarak)

Ardından odanın öne çıkan bulut faydalarını tekrar ediyor:
- Ölçeklenebilirlik
- Talep üzerine self-servis
- Kullandıkça öde
- Güvenlik
- Yüksek erişilebilirlik
- Küresel erişim

İşletim sistemlerine yönlendiren “Further Learning” önerisi de mantıklı:  
bulut kavramlarından sonra, işletim sistemi seviyesindeki süreç/bellek/güvenlik davranışını anlamak, güvenli altyapı operasyonları için bir sonraki temel.

## Güvenlik Notları (Portfolyo Katmanı)

### Etki
- Yanlış bulut modeli/servis modeli seçimleri hem operasyonel kırılganlık hem de gereksiz güvenlik maruziyeti yaratabilir.
- Maliyetten habersiz VM tahsisi kaynak dağınıklığına ve uzun vadeli riske yol açar (kullanılmayan ama erişime açık instance’lar, zayıf yaşam döngüsü hijyeni).

### Düzeltme / İyi Pratik
- Dağıtım modelini (public/private/hybrid) veri hassasiyetine ve uyumluluk gereksinimlerine göre belirle.
- Doğru boyutlandırma ve VM yaşam döngüsü politikaları kullan (başlat/durdur/sonlandır disiplini).
- Fiyatlandırma, mimari ve güvenlik incelemesini ayrı adımlar olarak değil, tek bir iş akışı olarak ele al.

### Nasıl Test Edilir
- Konsolda ve faturalandırma özetinde çalışan ve durdurulan instance’ların faturalandırma davranışını doğrula.
- Instance tipinin ve durumunun hedeflenen iş yüküyle ve bütçe varsayımlarıyla eşleştiğini kontrol et.
- VM karışımını değiştirdiğinde öngörülen aylık maliyeti yeniden hesapla, ardından dashboard tahminiyle karşılaştırarak teyit et.

---

- [TryHackMe odası](https://tryhackme.com/room/cloudcomputingfundamentals)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M4-05-Cloud_Computing_Fundamentals.md)
