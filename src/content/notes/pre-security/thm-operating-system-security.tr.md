---
title: "İşletim Sistemi Güvenliği"
description: "İlk ekran görüntüsü temel mimariyi ortaya koyuyor: donanım tek başına cansızdır ve uygulamalar, yapıyı ve politikayı zorunlu kılan bir işletim sistemi olmadan donanımı güvenli ya da doğrudan yönetemez."
---

## Yönetici Özeti
- Bu oda işletim sistemi temellerini pratik güvenlik sonuçlarına bağlıyor: host seviyesinde gizlilik, bütünlük ve erişilebilirliğin korunması.
- İlerleyiş net ve gerçekçi: önce güvenlik modelini anla, zayıf kimlik doğrulama/izin/malware risklerini tanı, ardından yönlendirmeli bir Linux senaryosunda kötü operasyonel alışkanlıkları istismar et.
- AppSec öğrenenler için bu modül kritik, çünkü zafiyetli uygulamalar genellikle zafiyetli işletim sistemlerinde çalışır; host hijyeni ve hesap disiplini uygulama riskini doğrudan etkiler.

## Çözüm (Kanıt + Analiz)

### 1) İşletim sistemi güvenliği donanım–OS–yazılım güven zinciriyle başlar
![M5-05-1 İşletim sistemi güvenliğine giriş](../../../assets/imported/thm-operating-system-security/M5-05-1.png)

İlk ekran görüntüsü temel mimariyi ortaya koyuyor: donanım tek başına cansızdır ve uygulamalar, yapıyı ve politikayı zorunlu kılan bir işletim sistemi olmadan donanımı güvenli ya da doğrudan yönetemez. İşletim sistemi, kullanıcı yazılımı ile fiziksel kaynaklar arasında kontrol katmanı görevi görür.

Güvenlik açısından anlamı:
- OS kontrolleri zayıfsa, üstündeki her katman bu zayıflığı devralır,
- OS kontrolleri güçlüyse, uygulamalar daha güvenli bir çalışma sınırı kazanır.

Bu iyi bir açılış, çünkü yaygın bir yanılgının önüne geçiyor: “güvenlik sadece uygulama kodunda başlar.” Gerçekte host seviyesindeki denetim de aynı güvenlik hikâyesinin parçasıdır.

---

### 2) Odanın karar çerçevesi olarak veri hassasiyeti + CIA üçlüsü
![M5-05-2 İşletim sistemi pazar payı ve CIA](../../../assets/imported/thm-operating-system-security/M5-05-2.png)

Bu ekran gerçek kullanıcı verilerini (mesajlar, kimlik bilgileri, dosyalar, bankacılık erişimi) CIA üçlüsüyle ilişkilendiriyor:
- Gizlilik (Confidentiality): özel verileri özel tut,
- Bütünlük (Integrity): yetkisiz değişikliği engelle,
- Erişilebilirlik (Availability): sistemleri/servisleri kullanılabilir tut.

Pazar payı görseli saldırı ekonomisini de pekiştiriyor: yaygın kullanılan OS platformları daha geniş saldırgan ilgisi çeker, çünkü kazancın ölçeği daha büyüktür.

Pratik açıdan bakınca CIA burada teorik dolgu değil. İlerleyen kısımda gösterilen her zayıflığı (parolalar, izinler, malware) değerlendirmek için kullanılan mercek hâline geliyor.

---

### 3) Hızlı doğrulama noktası
![M5-05-3 Bilgi kontrolü](../../../assets/imported/thm-operating-system-security/M5-05-3.png)

Bu kontrol noktası işletim sistemleri ile uygulamalar arasındaki kavramsal ayrımı doğruluyor. Bu ayrım operasyonel olarak önemli, çünkü düzeltme sorumluluğu farklıdır:
- OS sıkılaştırma işleri (yama, hesap politikası, host güvenlik duvarı) uygulama seviyesindeki düzeltmelerle aynı değildir,
- ama ikisinin de uyumlu olması gerekir.

Basit doğrulama ekranları bile writeup’larda faydalıdır, çünkü kavramsal kurulumdan uygulamalı güvenlik örneklerine geçişi işaretler.

---

### 4) Yaygın OS güvenlik zayıflıkları: kimlik doğrulama, izinler, zararlı kod
![M5-05-4 OS güvenliğinin yaygın örnekleri](../../../assets/imported/thm-operating-system-security/M5-05-4.png)

Bu ekran görüntüsü odanın yapısal çekirdeği. Saldırı yüzeyi tartışmasını yüksek etkili üç vektöre daraltıyor:
1. zayıf kimlik doğrulama/parola alışkanlıkları,
2. zayıf dosya izinleri,
3. zararlı programlar.

Parola listesi öngörülebilir insan davranış örüntülerini (diziler, klavye yürüyüşleri, sözlük kelimeleri) gösteriyor. Bu kritik, çünkü saldırganlar rastgeleliği değil olasılığı istismar eder.

Operasyonel çıkarım:
- zayıf kimlik bilgileri gizliliği hızla çökertir,
- özellikle de sistemler arasında yeniden kullanıldığında.

---

### 5) Örüntü tabanlı parolalar: “rastgele görünen” neden yine de tahmin edilebilir
![M5-05-5 Yaygın parola örüntüleri](../../../assets/imported/thm-operating-system-security/M5-05-5.png)

Sıralanmış parola listesinin devamı değerli, çünkü sezgi yerine frekansın belirleyici olduğunu gösteriyor. Girdilerin çoğu kısa, örüntülü ya da kültürel olarak yaygın.

Güvenlik açısından önemi:
- saldırı araçları (wordlist’ler + kurallar) tam olarak bu örüntüler için optimize edilmiştir,
- “biraz değiştirilmiş zayıf parola” çoğu zaman fiilen zayıf kalır.

Bu kanıt; minimum uzunluk, (sadece kozmetik semboller değil) entropi odaklı karmaşıklık ve yeniden kullanımı önleyen kontroller gibi politika kararlarını destekliyor.

---

### 6) Günlük dilde zayıf izinler ve en az yetki ilkesi
![M5-05-6 Zayıf izinler ve klavye örüntüsü](../../../assets/imported/thm-operating-system-security/M5-05-6.png)

Bu ekran görüntüsü iki temel noktayı birleştiriyor:
- klavye örüntülü parolalar tahmin edilebilir,
- aşırı serbest dosya erişimi en az yetki ilkesini bozar.

En az yetki ilkesi pratik bir şekilde açıklanıyor: bir varlığa yalnızca ona ihtiyacı olan kullanıcılar/süreçler erişmeli. Hassas dosyaları herkes okuyup değiştirebiliyorsa hem gizlilik hem bütünlük çöker.

AppSec bağlamında bu, uygulama servis hesaplarına “kolaylık olsun diye” geniş dosya/sistem izinleri verilen ve yanal risk fırsatları yaratan deployment hatalarına doğrudan karşılık gelir.

---

### 7) CIA’ya saldıran malware: trojanlar (gizlilik/bütünlük) + ransomware (erişilebilirlik)
![M5-05-7 Zararlı programlara erişim](../../../assets/imported/thm-operating-system-security/M5-05-7.png)

Oda malware’i etki türüne göre doğru şekilde çerçeveliyor:
- trojan tarzı erişim gizliliği ve bütünlüğü tehlikeye atar,
- ransomware erişimi şifreleyerek doğrudan erişilebilirliği hedef alır.

Bu çerçeve faydalı, çünkü triage ekiplerinin etkiyi ortak bir dille hızlıca ifade etmesine yardımcı oluyor. Ayrıca önleme mantığını da pekiştiriyor:
- endpoint kontrolleri,
- güvenli kullanıcı davranışı,
- ve izolasyon mekanizmaları tek bir sütunu değil, CIA’nın tamamını korur.

---

### 8) Saldırı senaryosunun kurulumu: kimlik bilgisi kötüye kullanımı ve yetki yükseltme yolu
![M5-05-8 Saldırı senaryosu kurulumu](../../../assets/imported/thm-operating-system-security/M5-05-8.png)

Burada oda teoriden ofansif simülasyona geçiyor. Senaryo yaygın bir zinciri açıkça modelliyor:
1. kullanıcı kimlik bilgilerini elde et/tahmin et,
2. uzaktan giriş yap,
3. yetkileri admin/root bağlamına doğru yükselt.

Bu gerçekçi ve pedagojik olarak güçlü, çünkü host ele geçirmelerinin çoğu tek tıklık olaylar değil, adım adım ilerleyen zincirlerdir. Ekran ayrıca öğrenciyi SSH tabanlı etkileşime ve hesap bağlamı geçişlerine hazırlıyor.

---

### 9) İlk erişim ve yerel doğrulama için operasyonel komut seti
![M5-05-9 Komutlar ve SSH iş akışı](../../../assets/imported/thm-operating-system-security/M5-05-9.png)

Ekran görüntüsü görevde kullanılan pratik araç setini belgeliyor:
- uzaktan erişim için `ssh`,
- kimliği doğrulamak için `whoami`,
- yerel artefaktları incelemek için `ls` ve `cat`,
- davranış izleri için `history`.

SSH sırasında parolanın görünmeden yazıldığına dair not, yeni başlayanlar için operasyonel olarak önemli ve gereksiz sorun gidermeyi (“hiçbir şey yazılmıyor”) azaltıyor.

Güvenlik süreci açısından bu ekran, erişim sonrası güvenilir bir sıra öğretiyor: kimliği doğrula, artefaktları listele, sonra anlamlı dosyaları incele.

---

### 10) Ele geçirme zincirinin kanıtı: başarılı giriş + veri erişim örüntüleri
![M5-05-10 AttackBox terminal etkileşimi](../../../assets/imported/thm-operating-system-security/M5-05-10.png)

Bu kanıt başarılı uzaktan girişi ve hemen ardından yapılan giriş sonrası doğrulamayı gösteriyor. Terminal çıktısında görünen komut zinciri, kötü yönetilen kimlik bilgilerinin ne kadar hızlı pratik erişime dönüşebileceğini ortaya koyuyor.

Önemli öğrenme noktaları:
- başarılı kimlik doğrulama, güven sınırının aşılması demektir,
- düşük zahmetli keşif (`ls`, `cat`) hassas artefaktları hızla açığa çıkarabilir,
- basit hatalar (zayıf parolalar, düz metin ipuçları) birleşerek daha büyük ele geçirme yollarına dönüşür.

Bu tam olarak gerçek olaylarda görülen “küçük yanlış yapılandırma, büyük sonuç” örüntüsü.

---

### 11) Yetki yükseltme odaklı son soru-cevap + komut geçmişinden istihbarat
![M5-05-11 Son uygulama ve history üzerinden pivot](../../../assets/imported/thm-operating-system-security/M5-05-11.png)

Son ekran görüntüsü her şeyi üç pratik teknikle birbirine bağlıyor:
1. başka bir hesaba karşı parola tahmini (`su - <user>`),
2. yanlışlıkla ifşa edilmiş sırlar için komut geçmişini kazımak,
3. yetkili hesaba pivot yapıp korumalı dosya içeriğini çıkarmak.

Sağ taraftaki terminal geçmişi, ince ama gerçek dünyada sık görülen bir sorunu vurguluyor: kullanıcılar operasyonel sırları shell geçmişine (ya da notlara/script’lere) sızdırıyor ve bu, hesapta tutunma noktası olan herkese yetki yükseltme fırsatı yaratıyor.

Odanın son güvenlik mesajı:
- zayıf parola alışkanlıkları + kimlik bilgisi yeniden kullanımı + kötü operasyonel hijyen, host güvenlik katmanlarını hızla çökertebilir,
- ve yetki yükseltme başarılı olduğunda gizlilik/bütünlük/erişilebilirlik riski tüm sisteme yayılır.

## Temel Çıkarımlar
- OS güvenliği katmanlı bir disiplindir: kimlik doğrulama gücü, izin sınırları ve malware’e karşı direnç hep birlikte önemlidir.
- CIA üçlüsü pratiktir: bu odadaki her zayıflık somut bir CIA hata moduna karşılık gelir.
- Komut geçmişi, düz metin artefaktlar ve hesap kötüye kullanımı gerçek dünyadaki başlıca yetki yükseltme vektörleridir.
- Host seviyesinde sıkılaştırma AppSec’ten ayrılamaz, çünkü uygulamalar platformun güvenini de zayıflıklarını da devralır.

---

- [TryHackMe odası](https://tryhackme.com/room/operatingsystemsecurity)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M5-05-Operating_System_Security.md)
