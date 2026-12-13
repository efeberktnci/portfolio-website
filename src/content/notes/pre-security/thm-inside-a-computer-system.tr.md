---
title: "Bir Bilgisayar Sisteminin İçi"
description: "Ne görüyorsun: oda konuyu bir “kale” benzetmesiyle çerçeveliyor. Bir şeyi korumadan önce şunları anlaman gerekir: - önemli parçaların neler olduğunu (hazine odası), - erişimin nasıl gerçekleştiğini (kapılar, muhafızlar), - ve her şeyin birbirine nasıl bağlandığını."
---

## Yönetici Özeti
- Bu oda bir bilgisayarın **temel yapı taşlarını** (CPU, RAM, depolama, anakart, GPU, PSU) tanıtıyor ve bunların bir sistem olarak nasıl birlikte çalıştığını açıklıyor.
- Asıl değer interaktif alıştırmalarda: isimleri ezberlemek yerine her bileşeni görevine ve nereye bağlandığına eşleştirmeyi pratik ediyorsun.
- Güvenlik çıkarımı: anlamadığın şeyi savunamazsın. İşletim sistemi sıkılaştırma, zararlı yazılım davranışı, adli bilişim ve hatta web güvenliği nihayetinde bu donanım/yazılım katmanlarının üzerinde çalışır.

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 4 (Computer Fundamentals)
- Odak: bilgisayar bileşenleri ve açılış süreci (güç verilmesinden işletim sisteminin yüklenmesine kadar)

## Walkthrough (Görev görev)

### 1) Giriş: neyi koruduğumuzu anlamak
**Ne görüyorsun:** oda konuyu bir “kale” benzetmesiyle çerçeveliyor. Bir şeyi korumadan önce şunları anlaman gerekir:
- önemli parçaların neler olduğunu (hazine odası),
- erişimin nasıl gerçekleştiğini (kapılar, muhafızlar),
- ve her şeyin birbirine nasıl bağlandığını.

**Pratikte bunun anlamı:**
- Siber güvenlikte “sistem” yalnızca bir uygulama değildir; donanım + firmware + işletim sistemi + uygulamalardır.
- Bir sorunu doğru katmana yerleştirebildiğinde güvenlik işi kolaylaşır:
  - “bu bir işletim sistemi yapılandırma sorunu mu?”
  - “bu bir ağ sorunu mu?”
  - “bu uygulama mantığı mı?”

**Bu AppSec için de neden önemli:**
- Web uygulamaları bile işletim sistemine, dosya sistemine, belleğe, CPU zamanlamasına ve ağ iletişimine bağımlıdır.
- Sistem seviyesinde “kod çalıştırmanın” aslında ne anlama geldiğini kavradığında birçok zafiyet (RCE, dosya yükleme, deserialization) çok daha sezgisel hale gelir.

![Görev 1 - Oda girişi ve hedefleri](../../../assets/imported/thm-inside-a-computer-system/M4-01-01-intro.png)

### 2) Bileşenler: parçaları görevlerine (ve nereye bağlandıklarına) eşlemek
Bu bölüm “büyük parçaları” ve sorumluluklarını öğretiyor. Ekran görüntüsünde oda insan vücudu benzetmeleri kullanıyor (hızlı sezgi kazanmak için faydalı):

- **Anakart**: “iskelet + sinirler”; bileşenleri slotlar/chipset üzerinden birbirine bağlar ve iletişim kurdukları veri yollarını sağlar.
- **CPU**: “beyin”; komutları çalıştırır, hesaplamanın koordinasyon noktasıdır.
- **RAM**: “kısa süreli bellek”; o anda çalışan programlar ve veriler için hızlı çalışma alanı.
- **Depolama (HDD/SSD)**: “uzun süreli bellek”; kalıcı dosyalar, işletim sistemi kurulumu, programlar, loglar.
- **GPU**: “görsel korteks”; grafik/paralel hesaplama iş yüklerini hızlandırır.
- **PSU**: “kalp ve akciğerler”; her şeye kararlı güç sağlar.

**Alıştırmanın doğruladığı şey:**
- Sadece “RAM nedir” değil, “fiziksel olarak nerede durur / nereye bağlanır”.
- Bu, gerçek bir troubleshooting/güvenlik alışkanlığını yansıtır: mimariyi bilirsen hata türleri ve saldırı yüzeyi hakkında akıl yürütebilirsin.

**Güvenlik merceği:**
- RAM uçucudur → bellek adli analizinin neden hızlı yapılması gerektiği.
- Depolama kalıcıdır → disk şifreleme + güvenli silmenin neden önemli olduğu.
- Anakart/firmware katmanı vardır → UEFI/BIOS güvenliğinin ve secure boot’un modern sıkılaştırmada neden yer aldığı.

![Görev 2 - Bileşenlere genel bakış + yerleştirme alıştırması](../../../assets/imported/thm-inside-a-computer-system/M4-01-02-components-exercise.png)

### 3) Açılış sırası: güç düğmesine bastığında neler oluyor
Bu bölüm özünde şunu anlatıyor: **makine “kapalı” durumdan “işletim sistemi çalışıyor” durumuna nasıl geçer**.

**Odada gösterilen akış:**
1) **Güç düğmesine basılır** → PSU güç verir, bileşenler uyanır.
2) **Firmware başlar** (UEFI/BIOS) → sistemin ilk düşük seviyeli kontrolü.
3) **POST** (Power-On Self Test) → gerekli bileşenlerin var olduğunu ve çalıştığını doğrulayan hızlı kontroller.
4) **Önyükleme cihazı seçilir** → işletim sisteminin nereden yükleneceğine karar verilir (disk/USB/ağ).
5) **Bootloader başlatılır** → işletim sistemi kernel’ini yükler + kontrolü işletim sistemine devreder.

**Bu neden önemli:**
- “Boot sırasının” neden önemli olduğunu açıklıyor (ör. USB’den boot).
- Firmware güvenliğinin neden hassas olduğunu açıklıyor: bir saldırgan boot adımlarını kontrol ederse, işletim sisteminin “altında” kalıcılık sağlayabilir.

**Güvenlik merceği:**
- Secure Boot ve güvenilir boot zincirleri, değiştirilmiş bootloader’ları/firmware’leri engellemek için vardır.
- Boot/firmware seviyesinde kalıcılık sağlayan zararlı yazılımları tespit etmek, kullanıcı alanındaki zararlılara göre çok daha zordur.

![Görev 3 - Açılış sırasına genel bakış + tamamlanma](../../../assets/imported/thm-inside-a-computer-system/M4-01-03-boot-sequence.png)

## Güvenlik Notları (Portfolyo katmanı)

### Etki
- Temel sistem bilgisi olmadan sorunları yanlış teşhis edersin (ör. “CPU” ve “RAM” belirtilerini karıştırmak) ve kontrollerin nerede uygulanması gerektiğini kaçırırsın.
- Boot/firmware, işletim sisteminden önce çalıştığı için kalıcılık açısından yüksek değerli bir hedeftir.

### Düzeltme / İyi Uygulama
- Firmware’i (UEFI/BIOS) güncel tut ve uygun olan yerlerde Secure Boot’u etkinleştir.
- İşletim sistemi seviyesinde (kullanıcılar/servisler) en az yetki ilkesini ve sistem sıkılaştırmasını uygula, çünkü çalıştırdığın her şey işletim sisteminin uyguladığı kurallara bağlıdır.

### Nasıl Test Edilir
- Boot sırasının kilitli olduğunu doğrula (istenmeyen harici boot olmasın).
- Secure Boot durumunun ve firmware versiyonlarının yönetildiğini teyit et.
- Olay müdahalesi kararları için hassas verinin nerede yaşadığını (RAM ya da disk) açıklayabildiğini doğrula.

---

- [TryHackMe odası](https://tryhackme.com/room/insideacomputer)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M4-01-Inside_a_Computer_System.md)
