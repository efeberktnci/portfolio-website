---
title: "JavaScript Basit Demo"
description: "Bu ilk ekran, \"sadece görüntüleyen\" sayfalardan davranış odaklı sayfalara olan temel geçişi tanıtıyor. Önemli kavram şu: JavaScript, sayfa yüklendikten sonra front-end’in nasıl tepki vereceğini kontrol eder."
---

## Yönetici Özeti
- Bu oda statik markup’tan istemci tarafı mantığa ve etkileşime geçiyor.
- Ana odak, JavaScript’in sayfa elementlerini nasıl okuduğunu, kullanıcı eylemlerine nasıl tepki verdiğini ve görünen çıktıyı nasıl güncellediğini anlamak.
- AppSec temelleri açısından bu kritik, çünkü birçok istemci tarafı sorun (DOM injection, güvensiz mantık, ifşa olan veri yolları) tam olarak burada başlıyor.

## Walkthrough (Kanıt + Analiz)

### 1) Oda kapsamı ve JS bakış açısındaki değişim
![M6-04-1 oda girişi](../../../assets/imported/thm-javascript-simple-demo/M6-04-1.png)
Bu ilk ekran, "sadece görüntüleyen" sayfalardan davranış odaklı sayfalara olan temel geçişi tanıtıyor. Önemli kavram şu: JavaScript, sayfa yüklendikten sonra front-end’in nasıl tepki vereceğini kontrol eder.

### 2) Tarayıcı bağlamında JavaScript’in çalışması
![M6-04-2 tarayıcıda çalışma](../../../assets/imported/thm-javascript-simple-demo/M6-04-2.png)
Burada JS’in tarayıcının çalışma ortamı tarafından yürütüldüğünü görüyoruz. Bu güvenlik açısından önemli, çünkü kod kullanıcının kontrolündeki istemcilerde çalışıyor; dolayısıyla güvene dair varsayımlar sunucu tarafında kalmalı.

### 3) Değişkenler ve dinamik değerler
![M6-04-3 değişken temelleri](../../../assets/imported/thm-javascript-simple-demo/M6-04-3.png)
Bu bölüm değişken atamayı ve yeniden kullanımı gösteriyor. Pratikte kullanıcı verisi saklanır, dönüştürülür ve sayfa mantığında tekrar kullanılır; doğrulama hatalarının hızla yayılabildiği yer de burasıdır.

### 4) Fonksiyonlar ve yeniden kullanılabilir davranış
![M6-04-4 fonksiyonlar](../../../assets/imported/thm-javascript-simple-demo/M6-04-4.png)
Fonksiyonlar tekrarlanan mantığı yeniden kullanılabilir bloklar halinde paketler. Ekran görüntüsü, frontend iş akışlarının genellikle fonksiyon odaklı olduğunu vurguluyor (girdiyi oku -> işle -> render et); birçok injection açığının kötüye kullandığı akış da tam olarak budur.

### 5) DOM elementlerinden girdi okumak
![M6-04-5 DOM’dan girdi](../../../assets/imported/thm-javascript-simple-demo/M6-04-5.png)
Bu kritik bir adım: form alanlarından ham kullanıcı girdisini çekmek. AppSec merceğinden bakınca, saldırgan kontrolündeki verinin uygulama mantığına girdiği an budur.

### 6) Çıktıyı sayfaya geri yazmak
![M6-04-6 çıktının render edilmesi](../../../assets/imported/thm-javascript-simple-demo/M6-04-6.png)
Şimdi script işlenmiş veriyi görünür HTML’e yazıyor. Output encoding/temizleme eksikse, tam bu aşama DOM tabanlı injection alanına dönüşebilir.

### 7) Olay odaklı davranış (tıklama/eylem akışı)
![M6-04-7 olay yönetimi](../../../assets/imported/thm-javascript-simple-demo/M6-04-7.png)
Ekran görüntüsü olay tabanlı çalışmayı (`onclick`/buton tetikleyicisi) gösteriyor. Bu, iş eylemlerinin çoğunlukla DOM olaylarıyla başlatıldığı gerçek web uygulamalarını modelliyor.

### 8) Mantık zinciri: girdi -> fonksiyon -> sonuç
![M6-04-8 mantık hattı](../../../assets/imported/thm-javascript-simple-demo/M6-04-8.png)
Bu kısım önceki parçaları eksiksiz bir mini akışta birleştiriyor. Front-end’in sadece stil olmadığını, güvenli şekilde ele alınması gereken bir veri hattı olduğunu pekiştiriyor.

### 9) Pratik interaktif mini lab
![M6-04-9 pratik görev](../../../assets/imported/thm-javascript-simple-demo/M6-04-9.png)
Pratik bölüm, kodun yalnızca sözdizimsel olarak değil, çalışma zamanında da gerçekten beklendiği gibi davranıp davranmadığını doğruluyor. Önce çalıştırıp görme alışkanlığı hem debug hem de güvenlik testi için şart.

### 10) Soru kontrolleri ve kavram doğrulama
![M6-04-10 cevap kontrolleri](../../../assets/imported/thm-javascript-simple-demo/M6-04-10.png)
Bu kontrol noktası JS temellerinin (mantık, sözdizimi, çalışma sırası) anlaşıldığını teyit ediyor. Portfolyo ilerleyişi açısından bu, daha derin web güvenliği modüllerinden önceki temel seviye.

### 11) Final tamamlanma ve pekiştirme
![M6-04-11 tamamlanma](../../../assets/imported/thm-javascript-simple-demo/M6-04-11.png)
Son ekran başarılı tamamlanmayı ve kavramların pekiştirilmesini gösteriyor. Bu aşamada kullanıcı girdisinin nasıl DOM çıktısına dönüştüğünü kavrayabiliyorsun; bu da ileride XSS/DOM güvenliği odalarını anlamanın doğrudan ön koşulu.

## Temel Çıkarımlar
- JavaScript tarayıcıya durum, davranış ve olay odaklı arayüz güncellemeleri getirir.
- Her istemci girdi yolu render edilmeden önce güvenilmez kabul edilmelidir.
- DOM okuma/yazma akışları, ileride göreceğim AppSec konularının, özellikle XSS ve istemci tarafı mantık hatalarının temelidir.
- Küçük interaktif script’ler yazıp test etmek hem kodlama özgüvenini hem de zafiyet sezgisini geliştirir.

---

- [TryHackMe odası](https://tryhackme.com/room/javascriptsimpledemo)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M6-04-JavaScript_Simple_Demo.md)
