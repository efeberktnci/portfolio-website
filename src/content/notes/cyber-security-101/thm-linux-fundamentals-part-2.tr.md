---
title: "Linux Temelleri Bölüm 2"
description: "Bu giriş ekran görüntüsü, Bölüm 2’nin Bölüm 1 üzerine inşa edildiğini ve odağı sadece yerel/tarayıcı temellerinden uzak Linux terminallerini kontrol etmeye kaydırdığını açıkça söylüyor."
---

## Yönetici Özeti
- Bu room, tarayıcı içi temel Linux kullanımından SSH ile pratik uzak erişime geçiyor.
- Flag/switch’ler, manual sayfaları, dosya sistemi işlemleri ve arama araçlarıyla komut satırı akıcılığını derinleştiriyor.
- Ardından günlük operasyonlarda ve güvenlik çalışmalarında önemli olan izin modellerini ve kilit Linux dizinlerini tanıtıyor.

## Kanıtlar + Ekran Görüntüsü Tabanlı Analiz

### 1) Bölüm 2’nin kapsamı ve Bölüm 1’den ilerleyiş
![01](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-01.png)
Bu giriş ekran görüntüsü, Bölüm 2’nin Bölüm 1 üzerine inşa edildiğini ve odağı sadece yerel/tarayıcı temellerinden **uzak** Linux terminallerini kontrol etmeye kaydırdığını açıkça söylüyor. Görünen maddeler yolu net çiziyor: flag ve argüman kullanmak, daha zengin dosya sistemi işlemleri yapmak (kopyalama/taşıma), erişim kontrolünü anlamak ve script’ler/çalıştırılabilir dosyalarla başlamak. Bu yapı önemli, çünkü room artık “Linux nedir?” sorusunu değil, “gerçekçi iş akışlarında Linux’u nasıl etkili kullanırım?” sorusunu ele alıyor.

### 2) SSH kavramı ve şifreli uzaktan çalıştırma
![02](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-02.png)
Bu ekran görüntüsü SSH’ı uzaktan komut satırı yönetiminin merkezi protokolü olarak tanıtıyor. Diyagram (“My Computer -> Internet -> Linux Server”) ve iletim sırasında dönüştürülen payload, aktarım sırasında şifrelemeyi görsel olarak açıklıyor: okunabilir girdi ağdan geçerken korunuyor ve hedefe ulaşınca tekrar kullanılabilir hale geliyor. Ayrıca bu room’daki iki makineyi (hedef Linux makinesi + AttackBox) birbirinden ayırarak, saldırgan/iş istasyonu ile uzak hedef şeklinde düşünmeye hazırlıyor; bu da ileriki güvenlik lab’larının temelini oluşturuyor.

### 3) AttackBox’ı başlatma ve SSH ile giriş yapma
![03](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-03.png)
Burada room teoriden prosedüre geçiyor: AttackBox’ı başlat, hedef makinenin IP’sini oku, ardından kullanıcı + hedef adresle bir SSH giriş komutu oluştur. Ekran görüntüsü ilk bağlantıdaki host güven onayını ve parola girişindeki davranışı (yazarken karakter görünmemesi) da öne çıkarıyor. Temel operasyonel ders hassasiyet: tek bir yanlış kullanıcı adı/IP giriş akışını bozar, bu yüzden makine kartındaki bilgileri dikkatle okumak da becerinin bir parçası.

### 4) `ls` ile flag ve switch’ler (`-a`, `--help`)
![04](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-04.png)
Bu bölüm komut davranışının argümanlarla nasıl değiştiğini gösteriyor: düz `ls` ile `ls -a` (gizli girdiler) ve `ls --help` (yerleşik seçeneklere genel bakış). Ekran görüntüsü komutların sabit tek satırlıklar değil, yapılandırılabilir modlara sahip araçlar olduğunu öğretiyor. Önemli çıkarım şu: flag’ler gizli durumu açığa çıkarır ve tahmin yürütmeyi azaltır; pratik incelemelerde bu doğrudan hız ve görünürlüğü etkiler.

### 5) Komut dokümantasyonu için manual sayfalarını (`man`) kullanma
![05](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-05.png)
Ekran görüntüsü `man ls` üzerine odaklanıyor ve komut dokümantasyonunun yapısını gösteriyor: name, synopsis, description ve seçenek listesi. Ayrıca manual içeriğinde gezinmeni ve işe yarar flag’leri (örneğin insan tarafından okunabilir çıktı) bulmanı isteyen görev soruları da var. Bu temel bir alışkanlık: her şeyi ezberlemek yerine, yetkili kullanım detaylarını sistemin kendisinden hızlıca çekmeyi öğren.

### 6) Genişletilmiş dosya sistemi işlemleri (`touch`, `mkdir`, `cp`, `mv`, `rm`, `file`)
![06](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-06.png)
Bu görsel dosya yaşam döngüsünü yönetmek için daha geniş bir komut setini tanıtıyor: oluşturma, kopyalama, taşıma ve silme. Somut mini örnekler (`touch`, `mkdir`) içeriyor ve bunları günlük yönetim işlerine bağlıyor. İlerleyiş, Linux yetkinliğinin sıralamaya dayalı olduğunu gösteriyor: durumu oluştur, durumu incele, durumu değiştir, sonra sonuçları doğrula.

### 7) Silme, kopyalama, taşıma ve üzerine yazma mantığı
![07](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-07.png)
Bu ekran görüntüsü davranış farklarına iniyor:
- `rm` dosyaları siler, `rm -R` dizinleri özyinelemeli olarak siler,
- `cp` içeriği çoğaltır,
- `mv` ikinci bir kopya bırakmadan taşır veya yeniden adlandırır.
Room, öncesi/sonrası `ls` çıktılarını göstererek sadece sözdizimini değil etkinin doğrulanmasını vurguluyor. Bu doğrulama zihniyeti güvenli operasyonlarda kritik, çünkü yıkıcı komutları yanlış yazmak çok kolay.

### 8) `file` ile dosya türünü belirleme + pratik doğrulama
![08](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-08.png)
Ekran görüntüsü uzantıların tek başına neden yanıltıcı olabileceğini açıklıyor ve gerçek dosya türü imzalarını incelemek için `file <name>` kullanımını gösteriyor. Sağ taraftaki pratik terminal aynı iş akışını canlı bir makine bağlamında destekliyor. Bu güvenlik analizinde önemli, çünkü gizlenmiş dosyalar ve yanıltıcı adlar çok yaygın; tür doğrulaması temel bir savunma ve inceleme adımı.

### 9) İzin modelinin temelleri (sembolik -> sayısal)
![09](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-09.png)
Bu bölüm sahip/grup/diğerleri için izin üçlülerini tanıtıyor ve sembolik bitleri (`rwx`) sayısal değerlere (4/2/1) eşliyor. Tablo ve çözümlü örnek (`rwxrwxrwx = 777`) dönüşüm mantığını grup grup gösteriyor. Ekran görüntüsü, sayısal modların okuma/yazma/çalıştırma yetkilerinin sadece kompakt aritmetik gösterimleri olduğunu netleştiriyor.

### 10) Yaygın izin setleri ve `chmod`’un etkileri
![10](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-10.png)
Ekran görüntüsü pratik izin örneklerini (ör. 755, 644, 700) karşılaştırıyor ve bunları sahip/grup/diğerleri için erişim sonuçlarına bağlıyor. Ardından politikanın nasıl uygulandığını pekiştirmek için somut bir komutta `chmod` kullanıyor. Temel çıkarım etki odaklı düşünmek: izin numaraları süs değil; hassas dosyaları kimin okuyabileceğini, değiştirebileceğini veya çalıştırabileceğini doğrudan belirliyor.

### 11) Kilit Linux dizinleri ve operasyonel amaçları (`/etc`, `/var`, `/root`, `/tmp`)
![11](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-11.png)
Bu görsel yüksek değerli dosya sistemi konumlarını açıklıyor:
- `/etc` yapılandırma ve güvenlikle ilgili dosyalar için (`passwd`, `shadow`, `sudoers`),
- `/var` değişen çalışma zamanı verileri/loglar için,
- `/root` root kullanıcısının ev dizini olarak,
- `/tmp` geçici yazılabilir alan olarak.
Sonraki triyaj çalışmaları için güçlü bir bağlam haritası: hangi tür verinin genellikle *nerede* durduğunu bilmek, inceleme hızı için şart.

### 12) Dizin kavramı kontrol noktası (loglar, geçici depolama, root ev dizini)
![12](../../../assets/imported/thm-linux-fundamentals-part-2/M2-02-12.png)
Son ekran görüntüsü ham komut ezberinden çok dizin anlamlarının kavranıp kavranmadığını doğruluyor. Sorular, kavramları konumlarla eşleştirip eşleştiremediğini (log yolu beklentileri, RAM benzeri geçicilik davranışı, root kullanıcısının ev dizini yolu) ve ardından gezinmeyi pratikte uygulayıp uygulayamadığını test ediyor. Room’un hedefini doğruluyor: komut bilgisi + dosya sistemi zihinsel modeli bir arada.

## Önemli Çıkarımlar
- SSH, uzak Linux terminal erişimi için standart güvenli yoldur.
- Flag/switch’ler ve manual sayfaları komutları esnek araçlara dönüştürür.
- Dosya işlemleri, hataları önlemek için mutlaka doğrulamayla birlikte yapılmalıdır.
- İzinler bir güvenlik kontrol yüzeyidir; sayısal modlar gerçek erişim politikasını yansıtır.
- Dizin okuryazarlığı (`/etc`, `/var`, `/root`, `/tmp`) hem yönetim işleri hem de güvenlik analizi için temeldir.

---

- [TryHackMe room’u](https://tryhackme.com/room/linuxfundamentalspart2)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M2-02-Linux_Fundamentals_Part_2.md)
