---
title: "Windows Komut Satırı"
description: "Açılış bölümü bu room’un neden var olduğunu açıklıyor: GUI ile başlamak kolay, ancak tekrarlanan işlemlerde CLI çok daha hızlı ve ölçeklenebilir hale geliyor."
---

## 1) CLI motivasyonu ve room kapsamı

![01](../../../assets/imported/thm-windows-command-line/M4-01-01.png)

Açılış bölümü bu room’un neden var olduğunu açıklıyor: GUI ile başlamak kolay, ancak tekrarlanan işlemlerde CLI çok daha hızlı ve ölçeklenebilir hale geliyor. Ekran görüntüsü üç pratik nedeni vurguluyor: **daha düşük kaynak kullanımı** (tam masaüstü ortamı olmayan sunucularda önemli), **otomasyon** (manuel tıklama yerine script’le tekrar) ve **uzaktan yönetim** (özellikle SSH üzerinden). Ayrıca Windows CLI temelleri için net bir öğrenme hedefi koyuyor: host/sistem bilgisi toplamak, ağ durumunu kontrol etmek, dosya/dizinleri yönetmek ve çalışan process’leri terminalden yönetmek.

## 2) AttackBox’tan SSH erişim akışı

![02](../../../assets/imported/thm-windows-command-line/M4-01-02.png)

Bu görsel ilk bağlantı akışını birebir belgeliyor: terminali aç, SSH komutunu çalıştır, host parmak izini onayla, ardından parolayla kimlik doğrula. Numaralı açıklamalar gerçekçi bir ilk seferlik güven onayını (`yes/no`) ve kimlik bilgisi girme aşamasını gösteriyor; bu, host key onayını sık sık parola hatasıyla karıştıran yeni başlayanlar için kritik. Operasyonel olarak, oturuma güvenmeden önce uzak host’un kimliğini doğrulama alışkanlığını kazandırıyor.

## 3) Temel sistem keşif komutları

![03](../../../assets/imported/thm-windows-command-line/M4-01-03.png)

Ekran görüntüsü üç temel Windows komutunu doğru sırayla zincirliyor: `set` (ortam değişkenleri ve PATH görünürlüğü), `ver` (işletim sistemi sürümü) ve `systeminfo` (tam host profili). Room önce komutun çalışma bağlamını (PATH farkındalığı) öğretiyor, sonra çıktının derinliğini kademeli olarak artırıyor. Bu gerçek sorun gidermede önemli, çünkü komut davranışı ortam değişkenlerine ve shell’in çözümleme sırasına bağlı.

## 4) Çıktı yönetimi ve hızlı host parmak izi çıkarma

![04](../../../assets/imported/thm-windows-command-line/M4-01-04.png)

Burada room komut çalıştırmaktan çıktı kontrolüne geçiyor. Uzun sonuçlar için (ör. sürücü envanteri) `more` ile sayfalamayı tanıtıyor, ardından gezinme düzeni için `help` ve `cls` gibi kolaylık komutlarını öne çıkarıyor. Sağ tarafta host seviyesindeki detayların komut satırı kanıtını görebiliyoruz (yama/hotfix blokları, ağ kartı satırları, domain/workgroup bağlamı); bu da CLI’ın GUI’ye bağımlı olmadan denetime uygun bir anlık görüntü ürettiğini gösteriyor.

## 5) `ipconfig` ile ağ temel durumu

![05](../../../assets/imported/thm-windows-command-line/M4-01-05.png)

Bu bölüm yerel arayüz gerçeğine odaklanıyor: `ipconfig`’ten IPv4/IPv6, alt ağ maskesi ve varsayılan ağ geçidi, ardından `ipconfig /all`’dan daha zengin adaptör meta verileri (DNS, DHCP durumu, MAC/fiziksel adres, kira bilgileri). Ekran, `ipconfig`’in olay triyajında neden genellikle ilk durak olduğunu gösteriyor: daha derin paket seviyesinde hata ayıklamaya geçmeden önce adresleme ve ağ geçidi varsayımlarının geçerli olup olmadığını anında doğruluyor.

## 6) Bağlantı yolu testi (`ping` + `tracert`)

![06](../../../assets/imported/thm-windows-command-line/M4-01-06.png)

Ekran görüntüsü gecikme/erişilebilirliği (`ping`) rota seviyesindeki görünürlükle (`tracert`) eşleştiriyor. Ayrıca birçok ara hop zaman aşımına uğrarken son hedefin yine de başarılı olabildiği gerçek dünya davranışını gösteriyor. Bu ayrım operasyonel olarak önemli: hop zaman aşımları tek başına her zaman kesinti anlamına gelmez; yol üzerindeki ICMP filtrelemesini veya hız sınırlamasını yansıtıyor olabilir.

## 7) DNS ve soket seviyesinde görünürlük

![07](../../../assets/imported/thm-windows-command-line/M4-01-07.png)

Bu adım iki yüksek değerli tanılama aracını tanıtıyor: `nslookup` (seçilen çözümleyici üzerinden isim çözümleme) ve `netstat` (aktif bağlantılar/dinleyiciler). İki `nslookup` örneği, çözümleyici uç noktasını değiştirmenin aynı domain’i yine çözebildiğini gösteriyor ve dağıtık DNS altyapısı fikrini pekiştiriyor. Ardından `netstat`, açık oturumları ve dinleyen servisleri açığa çıkararak tartışmayı process/ağ gerçekliğine oturtuyor.

## 8) Gelişmiş `netstat` korelasyonu (servis ↔ port ↔ PID)

![08](../../../assets/imported/thm-windows-command-line/M4-01-08.png)

Room, `netstat -abon` kullanarak her dinleyen/kurulu soketi çalıştırılabilir dosya adı ve PID ile ilişkilendiriyor; bu, host inceleme iş akışları için kilit önemde. Görsel servis process’lerini doğrudan bilinen port’lara bağlıyor (uzaktan erişimle ilgili girdiler dahil) ve komut satırında process-port eşlemesinin neden pratik bir güvenlik yeteneği olduğunu gösteriyor: beklenmeyen maruziyeti tespit etmeye ve şüpheli bir dinleyicinin hangi binary’ye ait olduğunu belirlemeye yardımcı oluyor.

## 9) Dizin gezinme temelleri

![09](../../../assets/imported/thm-windows-command-line/M4-01-09.png)

Bu ekran görüntüsü temel dosya sistemi yön bulmayı kapsıyor: `cd`, `dir` ve `tree`, gizli/sistem dosyaları ve özyinelemeli listeleme için faydalı switch’lerle birlikte. Hem düz listelemeyi hem de hiyerarşik görünümü öğretiyor; bu, tanımadığın bir sunucunun dizin yapısını hızlıca anlamak için kritik. Sıralama bilinçli olarak yeni başlayan dostu ama doğrudan gerçek yönetim görevlerine karşılık geliyor.

## 10) Yollar arasında hareket ve dizin yaşam döngüsü

![10](../../../assets/imported/thm-windows-command-line/M4-01-10.png)

Burada yol geçişlerini (`cd target`, `cd ..`) ve `dir` ile öncesi/sonrası doğrulamalı dizin oluşturma/silme işlemlerini (`mkdir`, `rmdir`) görüyoruz. Ekran görüntüsü komutların öngörülebilirliğini ve geri alınabilirliğini vurguluyor: oluştur, doğrula, sil, tekrar doğrula. Bu disiplin kontrollü operasyonlar için faydalı ve yanlış çalışma dizininde kazara değişiklik yapmayı önlüyor.

## 11) Dosya işlemleri: okuma/kopyalama/taşıma

![11](../../../assets/imported/thm-windows-command-line/M4-01-11.png)

Bu görsel dosya seviyesinde işlemleri tanıtıyor: metin çıktısını okumak, `copy` ile dosya çoğaltmak ve `move` ile dosya taşımak. Terminal parçaları listeler arasındaki durum değişikliğini (işlemlerden önce/sonra dosya sayıları ve adları) açıkça gösteriyor. Room’un ilerleyişi, öğrencilerin veri çoğaltma ile veri taşıma arasındaki farkı ayırt etmesine yardımcı oluyor; bu da kanıt koruma ve script’li bakım işlerinde önemli.

## 12) Dosya silme ve joker karakter zihniyeti

![12](../../../assets/imported/thm-windows-command-line/M4-01-12.png)

Bu bölüm dosya yönetimini silme (`del`/`erase`) ve joker karakter tabanlı hedeflemeye genişletiyor. Sağ panel, pratik adımı hedef bir dizinden canlı terminal çıktısıyla doğruluyor; dosya keşfi ve `type` ile içerik okuma görevi tamamlıyor. Kavramsal olarak mesele hassasiyet: geniş kapsamlı yıkıcı komutları körü körüne çalıştırmak yerine doğru dosyaları seçmek ve sonuçları doğrulamak.

## 13) CLI’dan görev/process yönetimi

![13](../../../assets/imported/thm-windows-command-line/M4-01-13.png)

Bu ekran görüntüsü GUI’deki Task Manager kavramlarını terminal komutlarına eşliyor: envanter için `tasklist`, image adına göre daraltmak için filtreli sorgular (`/FI`) ve sonlandırma için `taskkill /PID`. Önemli operasyonel nokta, process kontrolünün hem listeleyici hem de cerrahi olabilmesi: önce tam process kimliğini belirle, sonra yan etkiyi önlemek için PID ile sonlandır.

## 14) Room kapanışı ve komutların pekiştirilmesi

![14](../../../assets/imported/thm-windows-command-line/M4-01-14.png)

Son panel pratik komut ailelerini özetliyor ve evrensel bir yedek yol olarak yardım keşfini (`/?`) pekiştiriyor. Ayrıca `more` ile uzun çıktı yönetimine tekrar değinerek çıktıda gezinmeyi günlük CLI düzeninin bir parçası haline getiriyor. Sonuç bölümü bu room’u PowerShell’e ve daha ileri Windows otomasyonu/güvenlik iş akışlarına geçiş için bir temel olarak konumlandırıyor.

## Önemli Çıkarımlar

- Windows CLI sadece alternatif bir arayüz değil; düşük maliyetli, otomasyona hazır bir kontrol yüzeyi.
- Ekran görüntüleri boyunca güvenilir bir sorun giderme zinciri görülüyor: host bilgisi → ağ durumu → çözümleme/yol testleri → soket/process eşlemesi.
- Dosya ve dizin komutları her zaman açık doğrulamayla (`dir`, hedefli yol kontrolleri) birlikte kullanıldığında daha güvenli hale geliyor.
- Process/ağ korelasyonu (`netstat` + PID + çalıştırılabilir dosya), bu modülde tanıtılan en pratik güvenlik becerilerinden biri.

---

- [TryHackMe room’u](https://tryhackme.com/room/windowscommandline)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M4-01-Windows_Command_Line.md)
