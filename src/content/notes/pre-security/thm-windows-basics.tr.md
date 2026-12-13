---
title: "Windows Temelleri"
description: "İlk ekran Windows’u sadece bir işletim sistemi olarak değil, hesap türü ve ortam farkındalığının hangi işlemlerin mümkün olduğunu belirlediği günlük bir operasyon platformu olarak çerçeveliyor."
---

## Yönetici Özeti
- Bu oda temel Windows oryantasyonundan pratik iş istasyonu yönetimine ve güvenlik operasyonlarına ilerliyor.
- Ekran görüntüleri yeni başlayandan pratiğe uzanan eksiksiz bir akış gösteriyor: arayüzde gezinme, dosya işlemleri, güncelleme yaşam döngüsü, yazılım kurma/kaldırma ve yerleşik koruma katmanları.
- AppSec/Product Security perspektifinden bu kritik bir temel çalışma, çünkü gerçek güvenlik testleri ve sıkılaştırma çoğu zaman endpoint görünürlüğü, host kontrolleri ve operasyonel hijyenle başlar.

## Çözüm (Kanıt + Analiz)

### 1) Windows çalışma alanına giriş: bağlam, kullanıcı türleri ve ortam modeli
![M5-02-a Giriş](../../../assets/imported/thm-windows-basics/M5-02-a.png)

İlk ekran Windows’u sadece bir işletim sistemi olarak değil, hesap türü ve ortam farkındalığının hangi işlemlerin mümkün olduğunu belirlediği günlük bir operasyon platformu olarak çerçeveliyor. Metin yerel ve ağ hesabı kavramlarını açıkça ayırıyor; bu da rol ve politikanın neyin çalıştırılabileceğini belirlediği kurumsal sistemlerde önemli.

Diyagram ve giriş içeriği, araçlara dokunmadan önce “nerede çalıştığına” dair bir zihinsel model de oluşturuyor:
- iş istasyonu bağlamı,
- hesap bağlamı,
- yetki bağlamı,
- ve politika bağlamı.

Güvenlik odaklı iş akışları için doğru başlangıç noktası bu, çünkü sorun giderme ve sıkılaştırma hatalarının çoğu bu katmanlardan birini görmezden gelmekten kaynaklanır.

---

### 2) Evrim + giriş modeli: Windows davranışı neden nesiller arasında farklılık gösterir
![M5-02-b Çalışma alanına genel bakış](../../../assets/imported/thm-windows-basics/M5-02-b.png)

Bu kanıt, platformun tarihsel evrimini pratik arayüz ve güvenlik davranışına bağlıyor. Ekran görüntüleri sürümlerden (eskiden yeniye) bahsetse de asıl değer, güvenlik varsayılanlarının, yönetim panellerinin ve güncelleme davranışının zaman içinde ciddi şekilde geliştiğini anlamakta.

Giriş paneline odaklanılması da faydalı: kimlik doğrulama sadece bir arayüz değil. Oturum oluşturmayı, token verilmesini ve giriş sonrası kaynak görünürlüğünü kontrol eden kapıdır. AppSec öğrenenler için bu, endpoint tarafındaki hesap/oturum bilgisinin web katmanındaki kimlik doğrulama testlerini neden tamamladığını pekiştiriyor.

---

### 3) Masaüstünün anatomisi: görev çubuğu, başlatma noktaları ve hızlı yönetim gezintisi
![M5-02-c Masaüstü bileşenleri](../../../assets/imported/thm-windows-basics/M5-02-c.png)

Bu ekran görüntüsü Windows masaüstünü işlevsel bileşenlerine ayırıyor. Değer sadece görsel aşinalıkta değil; operasyonel hızda:
- uygulamaların nereden başlatıldığı,
- arka plan/servis bildirimlerinin nerede göründüğü,
- bağlam menülerinin nerede hızlı yönetim yolları sunduğu,
- ve sistem durumunun nerede anında gözlemlenebildiği.

Pratik incelemelerde bu arayüz çapaları teşhis süresini kısaltır. Örneğin önce Settings’i, Control Panel’i ya da Task Manager’ı açmak arasındaki fark, bir yapılandırma veya performans sorununun ne kadar hızlı izole edileceğini değiştirebilir.

---

### 4) Başlat menüsü ve sabitlenmiş araçlar: yerleşik yönetim yeteneklerini keşfetmek
![M5-02-d Başlat menüsü ve yönetim görünümü](../../../assets/imported/thm-windows-basics/M5-02-d.png)

Buradaki görev dizisi yönlendirmeli keşfi öğretiyor: her yolu ezberlemek yerine çekirdek sistem modüllerini bulmak için Başlat/arama’yı kullan. Bu, tanımadığın host’lardaki gerçek yönetici davranışını yansıtıyor.

Önemli çıkarım: Windows aynı işleve birden fazla yol sunar (arama, sabitlenmiş uygulama, Run penceresi, doğrudan panel yolu). Bu yedekliliği bilmek, bir yol politika ile kısıtlandığında ya da sıkılaştırılmış bir imajda mevcut olmadığında dayanıklılığı artırır.

---

### 5) Yerleşik araçlar + About PC: işlem yapmadan önce temel host envanteri
![M5-02-e Yerleşik araçlar ve sistem bilgisi](../../../assets/imported/thm-windows-basics/M5-02-e.png)

Bu güçlü bir operasyonel ekran görüntüsü, çünkü iki kavramı birleştiriyor:
1. Yerleşik araç ekosistemi (Notepad, File Explorer vb.).
2. “About your PC” üzerinden yapılandırılmış host envanteri.

Sağ panel güvenlik detaylarını, cihaz özelliklerini ve OS detaylarını öne çıkarıyor. Değişiklik yapmadan önce tam olarak istediğin üçlü bu:
- Güvenlik detayları: mevcut koruma durumu.
- Cihaz özellikleri: kapasite kısıtları.
- OS detayları: uyumluluk ve yama bağlamı.

Gerçek ortamlarda bu temel durumu atlamak çoğu zaman yanlış varsayımlara (desteklenmeyen installer, uyumsuz mimari ya da yanlış sorun giderme yolu) yol açar.

---

### 6) Dosya keşfi iş akışı: klasör hiyerarşisi, hedefleme ve doğrulama
![M5-02-f Dosya keşfi ve yönetimi](../../../assets/imported/thm-windows-basics/M5-02-f.png)

Kanıt, numaralandırılmış adımlarla pratik bir dosya gezintisi iş akışı gösteriyor: hedef klasörü bul, Explorer’da aç, adres çubuğunu doğrula, dosya listesini incele ve gerektiğinde arama kullan.

Burada önemli olan disiplinli doğrulama:
- mevcut yolu doğrula,
- nesne türünü (klasör/uygulama/metin) doğrula,
- ve çalıştırmadan önce beklenen artefaktları doğrula.

Bu doğrudan güvenlikle ilgili: yanlış yoldan kazara çalıştırma ya da yanlış etiketlenmiş dosyalara güvenmek, yaygın bir endpoint risk örüntüsüdür.

---

### 7) Güncelleme yaşam döngüsü ve kurulum kanalları: bir güvenlik kontrolü olarak yama
![M5-02-g Uygulamaları güncelleme ve kurma](../../../assets/imported/thm-windows-basics/M5-02-g.png)

Bu ekran görüntüsü OS güncelleme yolunu üçüncü taraf uygulama güncelleme yolundan net bir şekilde ayırıyor. Bu ayrım şart:
- Windows Update OS/güvenlik bileşeni yamalarını yönetir.
- Üçüncü taraf uygulamalar kendi kendini güncelleyebilir, uyarı verebilir ya da manuel kurulum gerektirebilir.

7-Zip örneği aynı zamanda kaynak/kanal güvenini de tanıtıyor. Kurulum mekanizması yazılımın kendisi kadar önemlidir. Güvenli operasyonlarda güncelleme sıklığı + kaynak doğrulaması + bütünlük kontrolleri, endpoint’inin zaman içinde savunulabilir kalıp kalmayacağını belirler.

---

### 8) Uygulamalı kurma/kaldırma işlemleri: kontrollü yazılım yaşam döngüsü
![M5-02-h Kurulum ve kaldırma akışı](../../../assets/imported/thm-windows-basics/M5-02-h.png)

Bu kanıt teoriden görev uygulamasına geçiyor. Operatörün bir onboarding klasöründen sağlanan installer’ı açtığını, ardından standart kaldırma yollarını (Settings, Control Panel, uygulamanın kendi kaldırıcısı) incelediğini gösteriyor.

Güvenlik açısından yorum:
- kurulum, güvenilir çalışma yollarına kod sokar,
- kaldırma saldırı yüzeyini azaltır,
- ve yazılım yaşam döngüsü kontrolü sadece bir temizlik işi değil, önleyici bir önlemdir.

Stabil bir endpoint sadece “güncel” değildir; aynı zamanda gereksiz ya da yönetilmeyen yazılımlardan arındırılmıştır.

---

### 9) Yerleşik Windows Security konsolu: pratik tespit iş akışı
![M5-02-i Windows Security ve özel tarama](../../../assets/imported/thm-windows-basics/M5-02-i.png)

Bu, odadaki en önemli ekran görüntülerinden biri. Windows Security bölümleri arasında gezinmeyi ve seçilen bir klasörde hedefli bir özel tarama çalıştırmayı gösteriyor.

Süreç gerçek triage akışını yansıtıyor:
- koruma dashboard’unu aç,
- tehdit odaklı bölümü seç,
- tarama modunu seç,
- belirli bir konumu hedefle,
- bulguları/detayları incele.

Ekran görüntüsü, yerleşik korumanın ancak operatör taramaların kapsamını belirlemeyi ve sonuçlarını incelemeyi bildiğinde operasyonel olarak işe yaradığını vurguluyor. Bu sadece işaretlenecek bir özellik değil, pratikteki endpoint güvenliği.

---

### 10) Defender Firewall ve gelişmiş kuralların görünürlüğü
![M5-02-j Defender Firewall ve kurallar görünümü](../../../assets/imported/thm-windows-basics/M5-02-j.png)

Bu kanıt profil tabanlı güvenlik duvarı işleyişini (domain/private/public) açıklıyor, ardından gelişmiş kural yönetimine iniyor. Numaralandırılmış panel yönlendirmeleri gelen/giden kural listelerine ve filtreleme/kontrol aksiyonlarına işaret ediyor.

Bu, host seviyesinde trafik kontrolünü anlamanın temeli:
- gelen (inbound) kurallar yerel servislere neyin ulaşabileceğini kontrol eder,
- giden (outbound) kurallar yerel süreçlerin dışarıda nereye ulaşabileceğini kontrol eder,
- profil bağlamı, mevcut ağın güven seviyesine göre davranışı değiştirir.

AppSec odaklı çalışmalar için bu, kod aynı olsa bile uygulama davranışının dev/test/prod ortamlarında host politikası yüzünden neden farklılaşabileceğini netleştiriyor.

---

### 11) İş istasyonu artefaktları üzerinde uçtan uca pratik doğrulama
![M5-02-k Pratik tamamlama görünümü](../../../assets/imported/thm-windows-basics/M5-02-k.png)

Son kanıt görev panelini aktif iş istasyonu penceresiyle birleştiriyor ve cevapların tahminle değil, gerçek etkileşimle (tarama geçmişi/detayları, onboarding dosyaları ve sistem araçları) elde edildiğini gösteriyor.

Operasyonel olarak en güçlü kapanış sinyali bu:
- incele,
- doğrula,
- çapraz kontrol et,
- sonra sonuca var.

Bu süreç disiplini doğrudan olay müdahalesine ve güvenli operasyonlara taşınıyor. Oda, gerçek ortamlarda Windows yönetimi ile Windows güvenliğinin birbirinden ayrılamayacağını pekiştirerek bitiyor.

## Temel Çıkarımlar
- Windows güvenlik durumu hem yapılandırmaya hem de operatörün iş akışının kalitesine bağlıdır.
- Dosya/yol disiplini, güncelleme hijyeni ve yazılım yaşam döngüsü kontrolü temel savunma alışkanlıklarıdır.
- Yerleşik kontroller (Windows Security + Defender Firewall) ancak hedefli, kanıta dayalı prosedürlerle kullanıldığında güçlü hâle gelir.
- İşlem yapmadan önce temel host envanteri çıkarmak, önlenebilir pek çok operasyonel ve güvenlik hatasını engeller.

---

- [TryHackMe odası](https://tryhackme.com/room/windowsbasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M5-02-Windows_Basics.md)
