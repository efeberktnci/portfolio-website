---
title: "Basit Python Demosu"
description: "İlk ekran görüntüsü Python’u sadece akademik bir konu olarak değil, \"bir şeyi hızlıca hallet\" dili olarak çerçeveliyor."
---

## Yönetici Özeti
- Bu oda basit ve görünür örneklerle Python sözdizimine ve çalışma akışına ilk pratik bakışı sunuyor.
- Yeni başlayanlar için temel kavramlara odaklanıyor: çıktı, değişkenler, girdi işleme, aritmetik/mantık ve temel kontrol akışı.
- Güvenlik öğrenenler için değerli, çünkü hızlı otomasyon, parsing ve tekrarlanabilir testler için script yazmak şart.

## Çözüm (Kanıt + Analiz)

### 1) Giriş ve Python’un pratik güvenlik öğrenimindeki rolü
![M6-03-1 odaya giriş](../../../assets/imported/thm-python-simple-demo/M6-03-1.png)

İlk ekran görüntüsü Python’u sadece akademik bir konu olarak değil, "bir şeyi hızlıca hallet" dili olarak çerçeveliyor. Bu çerçeve AppSec için önemli: küçük script’ler istek formatlama, payload üretme ve çıktı parsing gibi tekrarlayan işlerde ciddi zaman kazandırır.

Bu bölüm ayrıca iş akışı beklentisini de belirliyor: kısa kod yaz, çalıştır, sonucu hemen gözlemle, sonra tekrarla.

---

### 2) İlk kod çalıştırma: print çıktısı ve sözdizimi disiplini
![M6-03-2 ilk print örnekleri](../../../assets/imported/thm-python-simple-demo/M6-03-2.png)

Bu ekran her öğrencinin ihtiyaç duyduğu ilk kontrol noktasını gösteriyor: bir script’i çalıştırıp deterministik bir çıktı alabiliyor musun? Basit `print()` kullanımı bile sözdizimi hassasiyetini (parantezler, tırnaklar, birebir yazım) öğretir ve erkenden hata ayıklama alışkanlıkları kazandırır.

Asıl nokta karmaşıklık değil; doğruluk ve tekrarlanabilirlik.

---

### 3) Değişkenler ve veri ataması
![M6-03-3 değişkenler ve değerler](../../../assets/imported/thm-python-simple-demo/M6-03-3.png)

Burada oda statik metinden durum tutan koda geçiyor. Değişkenler yeniden kullanılabilen ve dönüştürülebilen değerleri tutar; bu da her türlü pratik otomasyonun temelidir.

Güvenlik iş akışlarında bu örüntü her yerde karşına çıkar:
- hedefleri/yolları saklamak,
- decode edilmiş değerleri saklamak,
- testler sırasında sayaçları/koşulları takip etmek.

Atamayı net bir şekilde anlamak, ileride daha büyük script’lerde mantık hatalarını azaltır.

---

### 4) Girdi işleme ve kullanıcıya bağlı davranış
![M6-03-4 girdi işlemenin temelleri](../../../assets/imported/thm-python-simple-demo/M6-03-4.png)

Bu ekran görüntüsü girdi akışını tanıtıyor; program davranışı kullanıcının verdiği değerlere göre değişiyor. Kavramsal olarak bu kritik, çünkü gerçek sistemlerin çoğu girdi odaklıdır.

Güvenlikle ilgisi doğrudan:
- dışarıdan gelen her girdiye dikkatle yaklaşılmalı,
- parsing ve doğrulama birinci sınıf sorumluluklar hâline gelir.

Basit bir demoda bile girdinin mantığa nasıl girdiğini öğrenmek, güvenli kodlama alışkanlıklarının zeminini hazırlar.

---

### 5) Operatörler ve ifade mantığı
![M6-03-5 operatörler ve ifadeler](../../../assets/imported/thm-python-simple-demo/M6-03-5.png)

Bu bölüm değerlerin nasıl birleştirildiğini ve karşılaştırıldığını gösteriyor. Aritmetik ve mantıksal ifadeler script’lerin karar motorudur ve koşulların nasıl yorumlanacağını belirler.

Pratikte bu beceri şunlar için kullanılır:
- anlamlı sonuçları filtrelemek,
- eşikleri/örüntüleri tespit etmek,
- script’lerin gözlemlenen veriye göre güvenli şekilde dallanmasını sağlamak.

Operatörleri net anlamak, otomasyondaki ince bug’ların önüne geçer.

---

### 6) Kontrol akışı: koşullu dallanma
![M6-03-6 koşullu akış](../../../assets/imported/thm-python-simple-demo/M6-03-6.png)

Koşullu bloklar (`if/else` tarzı mantık), script’lerin sonuçlar hakkında "akıl yürütmeye" başladığı yerdir. Bu ekran görüntüsü genellikle doğrusal script’lerden karar tabanlı davranışa geçişi işaret eder.

AppSec kullanım senaryolarında bu şunları mümkün kılar:
- yanıtları sınıflandırmak,
- bir sonraki test adımını otomatik seçmek,
- kanıta göre çalışmayı durdurmak/sürdürmek.

Bu, güvenilir araçların temel yapı taşlarından biri.

---

### 7) Son pratik kontrol noktası ve kavramların pekiştirilmesi
![M6-03-7 son uygulama](../../../assets/imported/thm-python-simple-demo/M6-03-7.png)

Son ekran görüntüsü, temel Python yapı taşlarının eksiksiz bir mini pipeline olarak anlaşıldığını doğruluyor: girdi -> işleme -> çıktı. Bu noktada öğrenci, rutin teknik işlerde manuel eforu azaltan basit script’ler yazabilir hâle geliyor.

Ağ/web güvenliği bağlamlarında daha büyük otomasyon işlerine geçmeden önce tam olarak istediğimiz sonuç bu.

## Temel Çıkarımlar
- Python küçük, tekrarlanabilir güvenlik işleri için hemen işe yarar.
- Sözdizimi disiplini + hızlı geri bildirim döngüleri güçlü hata ayıklama alışkanlıkları oluşturur.
- Değişkenler, girdi, operatörler ve koşullar minimum pratik script araç setini oluşturur.
- Temel script yazma becerileri bile analiz hızını ve tutarlılığını ciddi şekilde artırır.

---

- [TryHackMe odası](https://tryhackme.com/room/pythonsimpledemo)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M6-03-Python_Simple_Demo.md)
