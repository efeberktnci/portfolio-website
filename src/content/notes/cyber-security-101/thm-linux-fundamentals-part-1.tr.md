---
title: "Linux Temelleri Bölüm 1"
description: "Bu son pratik görünüm, operatörlerin davranışını uygulamalı sorularla doğruluyor: arka planda çalıştırma sembolü, dosyaya üzerine yazma ile ekleme farkı ve mevcut içeriği koruma."
---

## Yönetici Özeti
- Bu room Linux’u sıfırdan tanıtıyor: Linux nedir, nerelerde kullanılır ve komut satırı kullanımı neden önemlidir.
- Ardından temel terminal komutlarını (`echo`, `whoami`, `ls`, `cd`, `cat`, `pwd`) ve `find` ile `grep` kullanarak pratik dosya keşfini adım adım anlatıyor.
- Son bölüm, komut zincirleme, arka plan işleri ve çıktı yönlendirme için shell operatörlerini (`&`, `&&`, `>`, `>>`) tanıtıyor.

## Kanıtlar + Ekran Görüntüsü Tabanlı Analiz

### 1) Room tanıtımı ve öğrenme hedefleri
![01](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-01.png)
Bu ekran görüntüsü room’un kapsamını net bir şekilde çiziyor: tarayıcı içi bir makine üzerinden yeni başlayanlar için Linux temelleri. Görünen maddeler öğrenme çıktılarını tam olarak tanımlıyor: ilk komutları çalıştırmak, temel dosya sistemi etkileşimini anlamak ve shell operatörleriyle tanışmak. Bu önemli, çünkü akışı sadece sözdizimi ezberlemek olarak değil, kavram -> komut kullanımı -> pratik yorumlama şeklinde kuruyor.

### 2) Linux’un kullanıldığı yerler + dağıtım kavramı
![02](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-02.png)
Ekran görüntüsü iki temel fikri açıklıyor: Linux zaten her yerde (web siteleri, kontrol sistemleri, POS cihazları, altyapı) ve “Linux” aslında birçok dağıtımı kapsayan bir şemsiye aile. Ubuntu/Debian’dan bahsedilmesi ve sunucu ile masaüstü ayrımı, Linux’un neden bu kadar farklı operasyonel rolde karşımıza çıktığını gösteriyor. Buradaki pratik değer şu: paket araçları veya varsayılanlar değişse bile komut satırı alışkanlıkları dağıtımlar arasında taşınabiliyor.

### 3) Tarayıcı içi Linux makinesini başlatma ve erişme
![03](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-03.png)
Bu görsel ortam kurulumuna odaklanıyor: makineyi başlatmak, aktif makine bilgilerini (IP ve bitiş süresi dahil) okumak ve web terminalini açmak. Ekran görüntüsünde süreyi uzatma ve instance’ı sonlandırma gibi yaşam döngüsü kontrolleri de görünüyor. Operasyonel açıdan önemli bir iş akışı kalıbı öğretiyor: herhangi bir komut çalıştırmadan önce oturum durumunu ve hedef bağlamını doğrula.

### 4) İlk komutlar: `echo` ve `whoami`
![04](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-04.png)
Burada room iki temel komutu tanıtıyor: değer yazdırmak için `echo` ve mevcut kullanıcı bağlamını doğrulamak için `whoami`. Tırnaklı/tırnaksız çıktı örnekleri temel string işleme mantığını öğretirken, `whoami` yetkili işlemler yapmadan önce kimlik farkındalığının önemini vurguluyor. Kavramsal olarak küçük ama güvenlik açısından anlamlı bir ekran: kullanıcı bağlamı izinleri belirler ve hangi komutların başarılı olacağını doğrudan etkiler.

### 5) Dosya sistemi etkileşiminin temelleri: `ls`, `cd`, `cat`, `pwd`
![05](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-05.png)
Bu ekran görüntüsü komut sözdiziminden dosya sisteminde gezinme mantığına geçiyor. Her komutun rolünü tanımlıyor, ardından dosya listeleme ve dosya içeriği okumayı gösteriyor. Anlatım keşfi (`ls`), hareketi (`cd`) ve içerik okumayı (`cat`) birbirine bağlıyor; bu, neredeyse her Linux triyajında veya CTF görevinde kullandığım iş akışının ta kendisi. Ayrıca hızlı keşif sırasında dosya ve klasör adlarının güçlü ipuçları verdiğini de pekiştiriyor.

### 6) `pwd` ile çalışma dizini farkındalığı
![06](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-06.png)
Bu bölüm yön bulmayı vurguluyor: bir işlem yapmadan önce dosya sisteminde *nerede* olduğunu bilmek. Ekran görüntüsü `pwd` çıktısını gösteriyor ve bunu açık mutlak yollarla eşleştiriyor, ardından yol farkındalığını sonraki `cd` işlemlerine bağlıyor. Bu, özellikle benzer adlı birden fazla dizin olduğunda veya script’ler belirli bir çalışma yolunu varsaydığında komut hatalarını önlemek için kritik.

### 7) Linux challenge kontrol noktaları (komut uygulaması)
![07](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-07.png)
Buradaki quiz bloğu sadece teoriyi değil uygulamalı komut kullanımını ölçüyor: klasör sayısını bulmak, bir dosyayı konumlandırmak, dosya içeriğini okumak ve hedef bir yola gitmek. Görünen soru sırası gerçek bir terminal sorun giderme akışını yansıtıyor: keşfet -> incele -> aç -> geç. Room’daki komut setinin tek tek değil, birlikte kullanıldığını doğruluyor.

### 8) `find` ile dosya keşfi
![08](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-08.png)
Bu ekran görüntüsü `find` ile ölçeklenebilir arama davranışını tanıtıyor; tam dosya adıyla arama ve joker karakterli uzantı aramaları dahil. Örnekler, dizin ağacı derinleştikçe manuel gezinmenin neden verimsizleştiğini gösteriyor. Pratik kazanım hız ve tekrarlanabilirlik: doğru arama kalıplarıyla tanımadığın sistemlerde bile ilgili dosyaları hızlıca ortaya çıkarabiliyorsun.

### 9) `grep` ile içerik araması ve özyinelemeli tarama
![09](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-09.png)
Görsel `grep`’i içerik seviyesinde bir filtreleme aracı olarak açıklıyor, ardından log dosyaları içinde belirli değerleri eşleştirmeyi ve `-R` ile özyinelemeli taramayı gösteriyor. Dosya aramasını (`find`) metin aramasından (`grep`) ayırıyor; bu çok önemli bir zihinsel model. Güvenlik iş akışlarında analistler IOC string’lerini, şüpheli istekleri veya yapılandırma anahtarlarını birçok dosyada tam olarak bu şekilde avlar.

### 10) Room sorularında `grep` kullanımı
![10](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-10.png)
Bu ekran görüntüsü aynı `grep` görevini challenge cevaplarına taşıyor. Sol panel `access.log` içinde `THM` önekli bir değer soruyor, sağ panel ise terminal kullanımını bağlamı içinde gösteriyor. Komut satırında filtrelemenin soyut bir bilgi olmadığını, doğrudan loglardan kanıt çıkarmaya bağlı olduğunu gösteriyor.

### 11) Shell operatörlerine genel bakış (`&`, `&&`, `>`, `>>`)
![11](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-11.png)
Bu bölüm çalışma akışı ve yönlendirme operatörlerini, davranışlarını ayırt eden örneklerle tanıtıyor: arka planda çalıştırma, koşullu zincirleme, üzerine yazarak yönlendirme ve ekleyerek yönlendirme. Ekran görüntüsünün operatör tablosundan örneklere ilerlemesi faydalı, çünkü operatörleri yanlış kullanmak yeni başlayanların sık yaptığı bir hata. Bu operatörleri anlamak, tekil komutları pratik görev otomasyonuna dönüştüren şey.

### 12) Operatör pratiği ve çıktı davranışının doğrulanması
![12](../../../assets/imported/thm-linux-fundamentals-part-1/M2-01-12.png)
Bu son pratik görünüm, operatörlerin davranışını uygulamalı sorularla doğruluyor: arka planda çalıştırma sembolü, dosyaya üzerine yazma ile ekleme farkı ve mevcut içeriği koruma. Komut/çıktı parçaları her adımdan sonra dosyanın durumunu göstererek `>` ile `>>` arasındaki farkı gözle görülür hale getiriyor. Bu, terminal çalışmasında temel bir alışkanlık: sadece komut sözdizimini değil, her zaman çıktının etkisini doğrula.

## Önemli Çıkarımlar
- Linux komut satırındaki verimlilik, basit komutları sırayla birleştirmekten gelir.
- `find` ve `grep` farklı problemleri çözer (dosya konumu ve içerik eşleştirme) ve birlikte kullanıldıklarında en güçlü hallerindedir.
- Yol farkındalığı (`pwd`) ve kullanıcı farkındalığı (`whoami`) operasyonel hataları azaltır.
- Shell operatörleri, otomasyon ve güvenli çıktı yönetimi için temel yapı taşlarıdır.

---

- [TryHackMe room’u](https://tryhackme.com/room/linuxfundamentalspart1)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M2-01-Linux_Fundamentals_Part_1.md)
