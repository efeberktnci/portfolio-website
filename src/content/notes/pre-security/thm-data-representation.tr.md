---
title: "Veri Temsili"
description: "İlk ekran görüntüsü temel uyuşmazlığı çerçeveliyor: insanlar doğal olarak 10 tabanında düşünür, dijital sistemler ise içeride 0 ve 1’e karşılık gelen iki elektriksel durumla çalışır."
---

## Yönetici Özeti
- Bu oda bilgisayarların bilgiyi (özellikle renkleri ve sayıları) bitler ve farklı sayı tabanları kullanarak nasıl temsil ettiğini anlatıyor.
- Akış ikilik mantıktan (`0/1`) başlıyor, pratik renk kodlamasına (RGB + onaltılık) ölçekleniyor ve son olarak taban dönüştürme matematiğine (ikilik/onluk/hex/sekizlik) geri dönüyor.
- Güvenlik öğrenenleri için bu temel bir konu, çünkü paket analizi, bellek değerleri, kodlamalar ve araç çıktıları sürekli onluk olmayan biçimlerde karşımıza çıkıyor.

## Adım Adım Çözüm (Kanıt + Analiz)

### 1) Oda kurulumu: insanın onluk sezgisinden makinenin ikilik mantığına
![M6-01-1 Giriş ve hedefler](../../../assets/imported/thm-data-representation/M6-01-1.png)

İlk ekran görüntüsü temel uyuşmazlığı çerçeveliyor: insanlar doğal olarak 10 tabanında düşünür, dijital sistemler ise içeride `0` ve `1`’e karşılık gelen iki elektriksel durumla çalışır. Oda ayrıca net hedefler koyuyor (8 renk modeli, 16M renk, ikilik, hex, isteğe bağlı sekizlik); her hedef bir öncekinin üzerine kurulduğu için bu güçlü bir öğrenme sırası.

Pratikte bu giriş AppSec için önemli, çünkü birçok düşük seviye kalıntı (loglar, protokol alanları, hash’ler/parçalar, bellek benzeri değerler) onluk olmayan biçimlerde görünür. Taban dönüşümünde zayıfsan analiz hızı düşer ve hatalar artar.

---

### 2) Üç aç/kapa kanallı RGB: neden 2 × 2 × 2 = 8 renk
![M6-01-2 İlk sekiz renk modeli](../../../assets/imported/thm-data-representation/M6-01-2.png)

Bu ekran görüntüsü mümkün olan en sade renk modelini tanıtıyor: her kanal (`R`, `G`, `B`) ya kapalı ya açık. Bu toplamda 3 bit eder ve `2^3 = 8` kombinasyon verir. Tablo ardından bit desenlerini (`000`’dan `111`’e) gerçek renk adlarıyla eşliyor; bu da kavramı soyut olmaktan çıkarıp somutlaştırıyor.

Buradaki önemli kavramsal sıçrama şu: **bitler sadece “sayı” değildir**; durum seçimlerini de temsil edebilirler. Güvenlik işlerinde aynı fikir, header’lardaki ve izinlerdeki flag’ler/bitmask’ler olarak karşımıza çıkar.

---

### 3) Gerçek dünya renk derinliğine ölçeklenme: 24-bit RGB ve hex sıkıştırması
![M6-01-3 24-bit renk ve onaltılık eşleme](../../../assets/imported/thm-data-representation/M6-01-3.png)

Burada oda 8 renkten pratik ekranlara ölçekleniyor: her RGB kanalı 8 bit (0–255) alıyor, böylece toplam derinlik 24 bit (3 byte) oluyor ve ~16,7 milyon kombinasyon mümkün hâle geliyor. Ardından her hex basamağının 4 bite karşılık geldiği kompakt bir gösterim olarak onaltılık sistemi tanıtıyor.

`#RRGGBB`’nin pratik olmasının nedeni tam olarak bu:
- ikilik doğrudur ama uzundur,
- hex ise hassasiyeti korurken okunabilir/düzenlenebilir kalır.

Bu ekran görüntüsü ayrıca hata ayıklamada ve güvenlik araçlarında yoğun şekilde tekrar kullanılan `0–F` hex tablosunu pekiştiriyor.

---

### 4) İnteraktif renk çözücü: hex, ikilik, onluk ve görsel çıktıyı çapraz kontrol etmek
![M6-01-4 Renk çözücü pratiği](../../../assets/imported/thm-data-representation/M6-01-4.png)

Bu kanıt güçlü bir pratik kontrol noktasını gösteriyor: tek bir renk girdisi aynı anda şunlara yansıyor:
- onaltılık temsil,
- ikilik temsil,
- onluk temsil,
- ve görsel renk önizlemesi.

Eğitsel değeri yüksek, çünkü ezber yerine temsiller arasındaki eşdeğerliği doğruluyor. Bir temsil yanlışsa önizlemenin/çıktının da kaydığını hemen görebiliyorsun; bu da hızlı geri bildirim sağlıyor.

---

### 5) Fiziksel durumlardan aritmetik açılıma ikilik sayılar
![M6-01-5 İkilik sayıların temelleri](../../../assets/imported/thm-data-representation/M6-01-5.png)

Bu ekran görüntüsü renk kodlamasından sayı sistemlerine geçiyor ve ikilik sistemi ikinin kuvvetleri üzerinden matematiksel olarak açıklıyor. Ayrıca dijital durumları fiziksel/elektriksel davranışa bağlıyor; bu da ikilik sistemin ezberlenecek bir kural değil, önemli bir “neden”i olduğunu gösteriyor.

Odanın açılım örnekleri (`1001`, `1100` vb.) çok önemli, çünkü tekrarlanabilir bir yöntem kazandırıyor:
1. basamak ağırlıklarını ata (`2^n`),
2. her bitle çarp,
3. sonuçları topla.

Bu yöntem subnet mask’leri, protokol alanlarını veya izin tarzı bit değerlerini okurken doğrudan tekrar kullanılabilir.

---

### 6) Kompakt bir ikilik indeks olarak onaltılık tablo
![M6-01-6 Onaltılık sayılar tablosu](../../../assets/imported/thm-data-representation/M6-01-6.png)

Bu tablo, analistlerin çoğunun günlük olarak dayandığı pratik köprü: 4 bitlik bir nibble tek bir hex basamağına karşılık gelir. Bu eşlemeyi akıcı tuttuğunda (`A=10`, `F=15` vb.) dönüşümler çok daha hızlı ve hatasız hâle gelir.

Güvenlik operasyonlarında bu sürekli işe yarar:
- trafik dökümlerindeki byte’ları yorumlarken,
- kodlanmış tanımlayıcıları okurken,
- varsayılan olarak hex gösterim kullanan araç çıktılarını doğrularken.

---

### 7) İsteğe bağlı sekizlik tabana giriş: bitleri üçerli gruplamak
![M6-01-7 İsteğe bağlı sekizlik ve dönüşüm hazırlığı](../../../assets/imported/thm-data-representation/M6-01-7.png)

Bu ekran görüntüsü sekizlik sistemi 8 tabanı olarak tanıtıyor ve gruplama mantığını açıklıyor (her sekizlik basamak için 3 bit). Sekizlik, modern web odaklı iş akışlarında hex kadar yaygın olmasa da bu karşılaştırma sayı tabanı sezgisini keskinleştiriyor ve araçlarda ya da eski sistemlerde alternatif gösterimler çıktığında kafa karışıklığını önlüyor.

Bölüm ayrıca dönüştürme disiplinini önceki görevlerle tutarlı tutuyor; bu da tek seferlik formüller yerine aktarılabilir problem çözmeyi pekiştiriyor.

---

### 8) Taban dönüştürücü pratiği: karışık tabanlı sorularda dönüşüm uygulamak
![M6-01-8 Taban dönüştürücü alıştırmaları](../../../assets/imported/thm-data-representation/M6-01-8.png)

Son pratik, önceki tüm kavramları tek bir arayüzde birleştiriyor ve hex, ikilik, onluk ve sekizlik çıktılar arasında dönüşüm soruları soruyor. Bu güçlü bir kapanış formatı, çünkü öğrencinin sadece tek tek desenleri tanıyıp tanımadığını değil, temsiller arasında akıcı şekilde geçiş yapıp yapamadığını ölçüyor.

AppSec açısından odanın ana kazanımı bu: bir değer alışık olmadığın bir tabanda gösterildiğinde bile onu normalize edebilir, üzerinde akıl yürütebilir ve analize güvenle devam edebilirsin.

## Önemli Çıkarımlar
- Bitler genelleştirilmiş durum taşıyıcılarıdır; sayılar ve renkler, bit seviyesindeki temsilin özel durumlarıdır.
- Modern arayüzlerde RGB renk genellikle 24 bittir (`8 bits × 3 channels`) ve yaygın olarak onaltılık biçimde yazılır.
- Hex, kompakt bir ikilik temsil işlevi görür (`1 hex digit = 4 bits`); düşük seviye araçlarda baskın olmasının nedeni budur.
- Taban dönüşümünde akıcılık sadece teori değil, pratik bir güvenlik becerisidir: hata ayıklamada ve incelemede hızı ve doğruluğu artırır.

---

- [TryHackMe odası](https://tryhackme.com/room/datarepresentation)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M6-01-Data_Representation.md)
