---
title: "Veri Kodlama"
description: "İlk ekran görüntüsü en önemli ayrımı ortaya koyuyor: temsil, verinin bellekte nasıl var olduğudur (bitler/sayılar); kodlama (encoding) ise sayılar ile insanların okuyabildiği semboller arasındaki ortak eşlemedir."
---

## Yönetici Özeti
- Bu oda metnin sayılarla nasıl temsil edildiğini, neden farklı kodlamaların bulunduğunu ve kodlama uyuşmazlığının neden okunamaz “anlamsız karakterlere” yol açtığını anlatıyor.
- İlerleyiş pratik: ASCII temelleri, genişletilmiş bölgesel standartlar, evrensel model olarak Unicode, ardından UTF-8/UTF-16/UTF-32 farkları.
- Güvenlik işleri için bu temel bir konu, çünkü kodlama varsayımları yanlış olduğunda loglar, payload’lar, kaynak dosyalar ve API’ler bozulabilir ya da yanlış yorumlanabilir.

## Adım Adım Çözüm (Kanıt + Analiz)

### 1) Giriş: temsil ve kodlama
![M6-02-1 Giriş ve öğrenme hedefleri](../../../assets/imported/thm-data-encoding/M6-02-1.png)

İlk ekran görüntüsü en önemli ayrımı ortaya koyuyor: **temsil**, verinin bellekte nasıl var olduğudur (bitler/sayılar); **kodlama** ise sayılar ile insanların okuyabildiği semboller arasındaki ortak eşlemedir. İki sistemin byte’ları doğru şekilde saklayıp yine de farklı standartlarla çözdükleri için anlamsız şeyler göstermesinin nedeni tam olarak bu.

Burada gösterilen oda hedefleri iyi yapılandırılmış:
- ASCII’nin kökenleri,
- Unicode’un genişlemesi,
- UTF ailesinin davranışı,
- ve gerçek dünyadaki uyuşmazlık belirtileri.

Bu sıra faydalı, çünkü tarihsel kısıtlamayla başlayıp modern birlikte çalışabilirlikle bitiyor.

---

### 2) ASCII pratiği + Avrupa alfabeleri için genişletilmiş kodlamalar
![M6-02-2 ASCII kodlayıcı pratiği ve ISO-8859 bağlamı](../../../assets/imported/thm-data-encoding/M6-02-2.png)

Bu ekran teori ile lab pratiğini etkili şekilde birleştiriyor. Sol taraf klasik ASCII mekaniğini (karakterden sayıya eşleme) açıklıyor; sağ taraf ise değerleri onluk/hex/sekizlik/ikilik ve sembolik biçimde doğrulamak için bir dönüştürücü sunuyor.

Bu bölümdeki en önemli içgörü, birçok dil için “tek başına ASCII”nin yetmediği. ISO-8859 örnekleri bölgesel uzantıların neden ortaya çıktığını gösteriyor: metin aksanlı karakterler içerdiği anda düz 7-bit varsayımları çöküyor.

Güvenlik açısından önemi:
- girdi doğrulama ve depolama süreçleri çoğu zaman tek bir kodlamayı varsayar,
- ama kullanıcı verisi başka bir kodlamayla gelebilir.
- Bu uyuşmazlık ayrıştırmayı (parsing), filtrelemeyi ve denetim izlerini bozabilir.

---

### 3) Deterministik bir arama modeli olarak ASCII tablosu
![M6-02-3 ASCII tablosunun temelleri](../../../assets/imported/thm-data-encoding/M6-02-3.png)

Bu ekran görüntüsü yapılandırılmış bir arama tablosu (onluk, hex, ikilik, sembol, açıklama) sunuyor ve kodlamanın “tahmin” değil deterministik olduğunu netleştiriyor. Tanımlı bir standart altında tek bir sembol her zaman kesin bir sayısal koda karşılık gelir.

Pratikte bu, şüpheli metin kalıntılarında hata ayıklamaya yardımcı oluyor:
- bir byte dizisi beklenmedik şekilde görüntüleniyorsa,
- önce beklenen standardı doğrula,
- sonra gözlemlenen sayısal eşlemeyi doğrula.

Bu disiplin, tam karakter değerlerinin önemli olduğu olay analizlerinde ve adli zaman çizelgelerinde vazgeçilmezdir.

---

### 4) Unicode + UTF-8/16/32: tek karakter kümesi, birden çok aktarım biçimi
![M6-02-4 Unicode ve UTF ailesi açıklaması](../../../assets/imported/thm-data-encoding/M6-02-4.png)

Bu, odanın kavramsal çekirdeği. Unicode’un neden var olduğunu (tek bir küresel karakter kümesi) ve UTF kodlamalarının bu kod noktalarını nasıl farklı şekillerde sakladığını açıklıyor:
- UTF-8: değişken uzunluk, web’in varsayılanı, ASCII ile geriye dönük uyumlu,
- UTF-16: 2 byte’lık birimler, daha büyük aralıklar için surrogate çiftleri,
- UTF-32: sabit genişlik, daha basit indeksleme ama daha yüksek depolama maliyeti.

Çok dilli örnekler, Unicode’un modern sistemler için neden zorunlu olduğunu pekiştiriyor: tek bir uygulamanın aynı iş akışında Latin, Yunan, Arap, CJK karakterlerine ve emojilere ihtiyacı olabilir.

AppSec açısından bu bölüm, normalizasyon, filtreleme ve görüntüleme mantığındaki uç durum bug’larından kaçınmak için kritik.

---

### 5) Unicode pratiği: kod noktalarını formatlar arasında doğrulamak
![M6-02-5 Unicode karakter kodlayıcı pratiği](../../../assets/imported/thm-data-encoding/M6-02-5.png)

Son ekran görüntüsü, tek bir karakterin aynı anda UTF-8 byte’ları, UTF-16/UTF-32 değerleri, onluk, hex, ikilik ve resmî Unicode adı olarak gösterildiği pratik bir Unicode kodlayıcıyı gösteriyor. Uygulama davranışı ortamlar arasında farklılaştığında kullanılan araç destekli doğrulama tam olarak bu tür bir şey.

Soldaki soru-cevap kısmı formatlar arası çeviriyi güvenle yapabildiğimi gösteriyor:
- kod noktası ↔ sembol,
- UTF temsili ↔ okunabilir karakter.

Odanın son çıkarımı:
- kodlama sorunları nadiren rastgeledir;
- genellikle tam standardı ve byte dizisini kontrol ederek teşhis edilebilen deterministik uyuşmazlıklardır.

## Önemli Çıkarımlar
- Kodlama bir sözleşmedir; gönderen ve alıcı aynı sözleşmede anlaşmalıdır.
- ASCII temeldir ama sınırlıdır; Unicode küresel karakter kapsamı sorununu çözer.
- UTF-8/16/32 aynı Unicode karakter kümesini farklı depolama ödünleşimleriyle kodlar.
- Kodlama farkındalığı; güvenilir loglama, ayrıştırma, girdi işleme ve inceleme kalitesi için pratik bir AppSec becerisidir.

---

- [TryHackMe odası](https://tryhackme.com/room/dataencoding)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M6-02-Data_Encoding.md)
