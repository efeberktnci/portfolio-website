---
title: "İşletim Sistemleri: Giriş"
description: "Bu açılış ekranı gerçekçi bir kurgu oluşturuyor: günlük bilgisayar kullanımı kusursuz hissettiriyor, ama bu akıcılık ancak işletim sisteminin arka planda donanımı ve yazılımı sürekli yönetmesi sayesinde mümkün."
---

## Yönetici Özeti
- Bu oda işletim sistemlerini, kullanıcılar/uygulamalar ile fiziksel donanım arasında duran koordinasyon katmanı olarak açıklıyor.
- İçerik kavramdan (bir OS ne yapar) mimariye (kernel space ve user space), oradan da pratik etkileşime (System Monitor, GUI/CLI, dosya sistemi kontrolleri) ilerliyor.
- Son görevler, OS bilgisinin teorik değil operasyonel olduğunu gösteriyor: sistem detaylarını okumak, disk/dosya sistemi özelliklerini belirlemek ve inceleme için kullanıcı dizinlerinde gezinmek.

## Oda Bilgileri
- Tür: Giriş + yönlendirmeli pratik etkileşim
- Yol: Pre Security
- Odak: OS’in temel rolleri, yetki sınırları, arayüz kullanımı ve gerçek dünyadaki OS kategorileri

## Çözüm (Kanıt + Analiz)

### 1) Giriş, senaryo ve odanın hedefleri
![M5-01-1 Giriş](../../../assets/imported/thm-operating-systems-introduction/M5-01-1.png)

Bu açılış ekranı gerçekçi bir kurgu oluşturuyor: günlük bilgisayar kullanımı kusursuz hissettiriyor, ama bu akıcılık ancak işletim sisteminin arka planda donanımı ve yazılımı sürekli yönetmesi sayesinde mümkün.

Senaryo pratik: eline eski bir bilgisayar geçiyor ve yükseltmeye, sıfırlamaya, satmaya ya da başka bir amaçla kullanmaya karar vermeden önce üzerinde ne çalıştığını incelemen gerekiyor. Bu tam olarak temel teknik triage zihniyeti.

Öğrenme hedefleri yolu net bir şekilde tanımlıyor:
- OS’in ne olduğunu anlamak,
- OS’in görevlerini açıklamak,
- OS ailelerini/kullanım alanlarını tanımak,
- ve OS ile etkileşim kurarak sistem bilgisi toplamayı pratik etmek.

Bu da odayı en baştan aksiyon odaklı yapıyor.

---

### 2) "Görünmez Yönetici": kullanıcı, uygulamalar ve donanım arasında arabulucu olarak OS
![M5-01-2 Görünmez yönetici](../../../assets/imported/thm-operating-systems-introduction/M5-01-2.png)

Bu ekran temel katman yapısını tek ve temiz bir modelle tanıtıyor:
- Kullanıcı
- Uygulamalar
- İşletim Sistemi
- Donanım

Kontrol ve koordinasyonu açıklamak için havalimanı benzetmesi kullanılıyor:
- donanım fiziksel havalimanı altyapısıdır,
- uygulamalar kaynak talep eden farklı uçuşlar/hizmetlerdir,
- OS ise planlama yapan ve çakışmaları önleyen hava trafik kontrolüdür.

Buradaki temel teknik mesaj önemli:
bir OS olmasaydı her uygulama CPU’ya, belleğe, dosyalara ve cihazlara doğrudan erişmeye çalışır, bu da kararsızlığa ve kaynak çakışmalarına yol açardı.

Yani OS sadece bir başlatıcı değil. Düzeni sağlayan hakemlik ve zamanlama katmanıdır.

---

### 3) Yetki ayrımı + OS görevleri + OS seviyesinde güvenlik temeli
![M5-01-3 Yetki katmanları ve görevler](../../../assets/imported/thm-operating-systems-introduction/M5-01-3.png)

Bu, odadaki kavramsal olarak en yoğun ekran. Üç ana sütunu bir araya getiriyor.

Sistem yetki katmanları:
- Kernel space: donanıma doğrudan erişimi olan yetkili çekirdek.
- User space: sıradan uygulamalar kısıtlı haklarla çalışır ve yetkili işlemleri system call’lar aracılığıyla talep etmek zorundadır.

Bu ayrım bir kararlılık ve güvenlik mekanizması olarak sunuluyor: user space’teki hatalı bir uygulama çekirdek OS katmanını doğrudan çökertememeli ya da tamamen kontrol edememeli.

İşletim sistemi görevleri tablosu:
- Süreç yönetimi (zamanlama ve yaşam döngüsü)
- Bellek yönetimi (ayırma, izolasyon, geri kazanma, sanal bellek)
- Dosya sistemi yönetimi (yollar, isimler, metadata, izinler)
- Kullanıcı yönetimi (hesaplar, kimlik doğrulama, erişim kararları)
- Cihaz yönetimi (sürücüler ve donanım soyutlaması)

Güvenliğin temeli olarak OS:
- kimlik doğrulama,
- izin sınırları,
- izolasyon,
- kritik sistem dosyalarının/ayarlarının korunması.

Bu ekran teoriyi somut sorumluluklarla birleştiriyor; bu da uygulamalı görevlerden önce şart.

---

### 4) Pratik etkileşim başlıyor: System Monitor ile host OS detaylarını toplamak
![M5-01-4 System Monitor uygulaması](../../../assets/imported/thm-operating-systems-introduction/M5-01-4.png)

Bu ekran görüntüsü kavramdan kanıt toplamaya geçişi işaret ediyor.

Gösterilenler:
- System Monitor’ü açmak için bir masaüstü kısayolu (`About This Computer`) kullanılıyor.
- System sekmesi dağıtım/sürüm/sistem detaylarını gösteriyor.
- Sorular değerleri doğrudan makinenin durumundan istiyor (donanıma sınırsız erişimi olan OS alanı, kullanıcı yönetimi sorumluluğu, Ubuntu Mate sürümü, ayrılan bellek).

Bunun önemi:
- Tanımları ezberlemiyorsun; onları canlı bir ortamda doğruluyorsun.
- İlk host değerlendirmesi sırasında güvenilir sistem metadata’sının nereden okunacağını pekiştiriyor.

---

### 5) OS etkileşim modeli: aynı iş akışında GUI ve CLI
![M5-01-5 GUI ve CLI karşılaştırması](../../../assets/imported/thm-operating-systems-introduction/M5-01-5.png)

Bu bölüm aynı işletim sistemine açılan iki arayüzü açıklıyor:
- GUI (grafiksel gezinme, simgeler/pencereler/menüler)
- CLI (açık sözdizimli metin komutları)

Ekran görüntüsü dizin içeriğini almak için iki görünümü doğrudan karşılaştırıyor:
- GUI klasörleri dosya yöneticisinde görsel olarak gösteriyor.
- CLI içerikleri terminal komutlarıyla listeliyor.

Odanın vurgusu operasyonel verimlilik ve kontrol:
- GUI keşif ve gezinme için sezgisel.
- CLI tekrarlayan/yönetim ağırlıklı işler için daha hızlı, script’lenebilir ve kesin.

Bu ikilik siber güvenlik iş akışlarının temelidir; triage çoğu zaman GUI’de başlar ama inceleme/otomasyon hızla CLI’ye kayar.

---

### 6) İşletim sistemi manzarası: ortama ve kısıtlara göre kategoriler
![M5-01-6 OS manzarası tablosu](../../../assets/imported/thm-operating-systems-introduction/M5-01-6.png)

Bu ekran OS türlerini kullanım bağlamına göre sınıflandırıyor:
- Masaüstü
- Sunucu
- Mobil
- Gömülü
- Sanal/Bulut

Tablo ayrıca her birini birincil kullanım alanı ve teknik özellikleriyle eşleştiriyor. Örneğin:
- Sunucu OS’leri çalışma süresini (uptime), uzaktan erişimi ve çok kullanıcılı çalışmayı ön plana çıkarır.
- Gömülü OS’ler minimum kaynak kullanımını ve kısıtlı donanımla uyumluluğu ön plana çıkarır.
- Sanal/Bulut ortamları hafif, ölçeklenebilir ve hızlı deployment özelliklerini ön plana çıkarır.

Temel içgörü:
OS tasarımı bağlama bağlıdır. İş yükünden, donanım sınırlarından ve güvenilirlik gereksinimlerinden bağımsız tek bir "en iyi OS" yoktur.

---

### 7) Kategoriler genelinde gerçek dünyadaki aileler ve dağıtımlar
![M5-01-7 Gerçek dünyadaki işletim sistemleri](../../../assets/imported/thm-operating-systems-introduction/M5-01-7.png)

Bu ekran kategorileri somut aileler ve örneklerle temellendiriyor:
- Masaüstü: Windows, macOS, Linux dağıtımları
- Sunucu: Windows Server, Linux sunucu dağıtımları, Unix varyantları
- Mobil: Android ve iOS
- Gömülü/IoT: Embedded Linux ve RTOS aileleri
- Sanal/Bulut: bulut için optimize edilmiş Linux ve container odaklı minimal dağıtımlar

Ayrıca faydalı bir pratik gerçeğin altını çiziyor:
Linux tek parça bir OS ürünü olarak değil, farklı hedeflere göre ayarlanmış birden çok dağıtım olarak karşımıza çıkar.

Bu da yeni başlayanların sık yaşadığı bir karışıklığı önlüyor: kernel/aile olarak "Linux" ile operasyonel paketleme olarak dağıtım seçimleri arasındaki fark.

---

### 8) Neden bu kadar çok işletim sistemi var + yönlendirmeli mini inceleme
![M5-01-8 Neden çok sayıda OS var + inceleme](../../../assets/imported/thm-operating-systems-introduction/M5-01-8.png)

Son bölüm kavramsal döngüyü kapatıyor:
- Farklı ortamların farklı öncelikleri var (kullanılabilirlik, çalışma süresi, güç verimliliği, gerçek zamanlı davranış, özelleştirme).
- Bu yüzden tek bir evrensel seçenek yerine bir OS aileleri ekosistemi gelişti.

Ardından oda pratik incelemeye dönüyor:
- `/dev/root` için cihaz türünü belirlemek üzere `System Monitor`’ün dosya sistemleri sekmesini kullan.
- Masaüstünden `Home`’a geç, kullanıcı dizinlerini incele.
- Alex’in `Documents` klasörünü keşfet ve `note.txt` dosyasını incele.

Bu kapanış etkili, çünkü OS teorisini temel host keşif davranışıyla birleştiriyor: sistem metadata’sını kontrol et, dosya sistemi bağlamını incele ve user space artefaktlarında metodik şekilde gezin.

## Güvenlik Notları (Portfolyo Katmanı)

### Etki
- OS sınırlarının (kernel ve user space) zayıf anlaşılması, yetkiler hakkında hatalı varsayımlara yol açar.
- Eksik OS triage’ı önemli host bilgilerini (sürüm, bellek kısıtları, dosya sistemi düzeni, kullanıcı artefaktları) gözden kaçırabilir.

### Düzeltme / İyi Uygulama
- OS’i ilk güven sınırın olarak gör: kullanıcı haklarını, süreç izolasyonunu ve dosya izinlerini erkenden doğrula.
- GUI ve CLI’yi yerinde kullan: yön bulmak için GUI, kesinlik ve tekrarlanabilirlik için CLI.
- Büyük işlemlerden (yükseltme, sıfırlama, taşıma, sıkılaştırma) önce host’un temel durum bilgilerini kaydet.

### Nasıl Test Edilir
- OS kimliğini/sürümünü sistem araçlarıyla doğrula.
- Erişilebilir dosya sistemi mount’larını ve root cihaz eşlemesini doğrula.
- Kullanıcı dizinlerini listele ve beklenen doküman yollarını kontrollü bir şekilde incele.

---

- [TryHackMe odası](https://tryhackme.com/room/operatingsystemsintroduction)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M5-01-Operating_Systems_Introduction.md)
