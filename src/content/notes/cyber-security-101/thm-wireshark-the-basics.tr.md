---
title: "Wireshark: Temeller"
description: "Bu görsel http1.pcap dosyasını açmaya ve paketleri üç bölmeli model üzerinden okumaya odaklanıyor: paket listesi, paket ayrıntıları ve paket baytları. Her bölmenin özetten ham kanıta kadar farklı bir soyutlama seviyesi sunduğunu gösteriyor."
---

## 1) Araca genel bakış ve arayüz haritası
![01](../../../assets/imported/thm-wireshark-the-basics/M5-05-01.png)
Bu ekran görüntüsü Wireshark’ın temel kullanım alanlarını (sorun giderme, anomali tespiti ve protokol incelemesi) açıklıyor ve arayüzün parçalarını net biçimde haritalıyor: araç çubuğu, görüntüleme filtresi çubuğu, son açılan dosyalar, arayüzler/yakalama kontrolleri ve durum çubuğu. Ana mesaj şu: Wireshark aktif bir IDS değil, bir **trafik analizörü**.

## 2) Bir PCAP yüklemek ve 3 analiz bölmesini anlamak
![02](../../../assets/imported/thm-wireshark-the-basics/M5-05-02.png)
Bu görsel `http1.pcap` dosyasını açmaya ve paketleri üç bölmeli model üzerinden okumaya odaklanıyor: paket listesi, paket ayrıntıları ve paket baytları. Her bölmenin özetten ham kanıta kadar farklı bir soyutlama seviyesi sunduğunu gösteriyor.

## 3) Hızlı triyaj için paketleri renklendirme
![03](../../../assets/imported/thm-wireshark-the-basics/M5-05-03.png)
Burada oda varsayılan renklendirme kurallarını ve renklerin derin incelemeden önce trafik triyajını nasıl hızlandırdığını açıklıyor. Geçici/konuşma bazlı renklendirmeyi kalıcı, profile dayalı kurallardan ayırıyor ve bu ayarların nereden yönetildiğini gösteriyor.

## 4) Yakalamayı başlatma/durdurma ve birleştirme iş akışı
![04](../../../assets/imported/thm-wireshark-the-basics/M5-05-04.png)
Bu ekran görüntüsü yakalama kontrollerini (başlat/durdur/yeniden başlat) gösteriyor, ardından File menüsünden **PCAP dosyalarını birleştirmeye** geçiyor. Birden fazla yakalamanın operasyonel olarak nasıl ele alınacağını ve sonraki analiz için birleştirilmiş bir çıktı dosyasının nasıl saklanacağını öğretiyor.

## 5) Yakalama dosyası özellikleri: yorumlar, paket sayısı, hash’ler
![05](../../../assets/imported/thm-wireshark-the-basics/M5-05-05.png)
Bu bölüm, Capture File Properties üzerinden dosya düzeyindeki meta verinin nasıl okunacağını gösteriyor: toplam paket sayısı, zamanlama/istatistikler, yorumlar ve SHA256 hash’i. Bu, kanıt bütünlüğü ve tekrarlanabilir raporlama açısından önemli.

## 6) Paket ayrıştırma kavramı ve katman katman çözümleme
![06](../../../assets/imported/thm-wireshark-the-basics/M5-05-06.png)
Bu ekran görüntüsü protokol ayrıştırmayı (dissection) tanıtıyor: bir paket seçip çözümlenmiş alanları katmanlar boyunca genişletirken eşleşen baytlar vurgulanıyor. Wireshark’ın OSI/TCP-IP çözümlemesini ham paket verisine nasıl eşlediğini pekiştiriyor.

## 7) Paket ayrıntılarında derinlemesine gezinme
![07](../../../assets/imported/thm-wireshark-the-basics/M5-05-07.png)
Burada iş akışı, paket ayrıntıları içinde pratik gezinmeyle devam ediyor; alanları genişletmeyi ve baytlarla ilişkilendirmeyi vurguluyor. Odak noktası, kesin protokol değerlerini çıkarırken doğruluk.

## 8) Protokol konuşmalarını takip etme (stream analizi)
![08](../../../assets/imported/thm-wireshark-the-basics/M5-05-08.png)
Bu aşama, tek tek paketleri okumak yerine istek/yanıt konuşmalarını yeniden oluşturmak için follow-stream tarzı analizin kullanımını gösteriyor. İşlemin bağlamını bütün olarak görmeye yardımcı oluyor.

## 9) Pratikte görüntüleme filtresi temelleri
![09](../../../assets/imported/thm-wireshark-the-basics/M5-05-09.png)
Ekran görüntüsü, ilgili trafik alt kümelerini hızla ayırmak için kullanılan filtreleme mantığını gösteriyor. Çıkarım şu: gerçek yakalamalarda gürültüyü temizlemenin ana yöntemi filtreleme.

## 10) Hedef kanıt için odaklı filtreler kurmak
![10](../../../assets/imported/thm-wireshark-the-basics/M5-05-10.png)
Bu kısım daha hedefli filtreleme uyguluyor; sonuçları daraltmak için muhtemelen protokol/host/port kısıtlarını birleştiriyor. Pratik analist iş akışını yansıtıyor: önce geniş, sonra adım adım daraltma.

## 11) Filtrelenmiş paketlerden protokol bağlamını okumak
![11](../../../assets/imported/thm-wireshark-the-basics/M5-05-11.png)
Filtrelemeden sonra bu ekran görüntüsü, seçilen alt kümeden protokol davranışını ve paket rollerini yorumlamaya odaklanıyor. Tahmin yürütmek yerine kanıta dayalı yorumlamayı vurguluyor.

## 12) Paket listesi ve ayrıntılar bölmelerini ilişkilendirmek
![12](../../../assets/imported/thm-wireshark-the-basics/M5-05-12.png)
Bu adım bölmeler arasındaki ilişkiyi pekiştiriyor: listede seç, ayrıntılarda doğrula, baytlarda teyit et. Oda sorularında kesin cevapları çıkarmak için bu şart.

## 13) Trafiğe genel bakış için istatistik görünümü
![13](../../../assets/imported/thm-wireshark-the-basics/M5-05-13.png)
Ekran görüntüsü, yakalamanın davranışını özetlemek için toplu görünümlere/istatistiklere geçiyor gibi görünüyor. Bu, paket düzeyindeki kanıta geri dönmeden önce makro düzeyde bir içgörü sağlıyor.

## 14) Pratik bilgi çıkarma kontrol noktası
![14](../../../assets/imported/thm-wireshark-the-basics/M5-05-14.png)
Burada oda, mevcut yakalama durumundan kesin değerleri çıkarabiliyor muyum diye test ediyor. Filtreler ve paket incelemesi kullanıldıktan sonra yorumlama doğruluğunu doğruluyor.

## 15) Pratik bilgi çıkarma kontrol noktası (devamı)
![15](../../../assets/imported/thm-wireshark-the-basics/M5-05-15.png)
Bu görsel cevap odaklı bilgi çıkarmaya devam ediyor; genellikle Wireshark çıktısından alanların birebir eşleştirilmesini gerektiriyor. Amaç tekrarlanabilirlik ve kesinlik.

## 16) Pratik bilgi çıkarma kontrol noktası (devamı)
![16](../../../assets/imported/thm-wireshark-the-basics/M5-05-16.png)
Görev kanıta dayalı olmaya devam ediyor: doğru paket kümesini ayır, ardından istenen kesin değerleri ayrıntılardan/baytlardan oku. Bu, gerçek triyaj iş akışlarını yansıtıyor.

## 17) Pratik bilgi çıkarma kontrol noktası (devamı)
![17](../../../assets/imported/thm-wireshark-the-basics/M5-05-17.png)
Bu aşama aynı metodolojiyi ek sorularla genişletiyor. Tekrarlanan ama hafifçe farklılaşan analiz sorularını ele alırken tutarlılığı pekiştiriyor.

## 18) Pratik bilgi çıkarma kontrol noktası (devamı)
![18](../../../assets/imported/thm-wireshark-the-basics/M5-05-18.png)
Ekran görüntüsü muhtemelen başka bir soru bloğunu ya da daraltılmış bir paket bağlamını yakalıyor. Paketleri yöntemli bir şekilde doğrulamayı sürdürmem bekleniyor.

## 19) Pratik bilgi çıkarma kontrol noktası (devamı)
![19](../../../assets/imported/thm-wireshark-the-basics/M5-05-19.png)
Burada oda odağı Wireshark görünümlerinden doğrudan kanıt çıkarmada tutuyor. Paket artefact’larını kesin cevaplara dönüştürme konusunda özgüven kazandırıyor.

## 20) Pratik bilgi çıkarma kontrol noktası (devamı)
![20](../../../assets/imported/thm-wireshark-the-basics/M5-05-20.png)
Bu adım, kısıtlı sorular altında analist tarzı yorumlamayla devam ediyor ve aynı sırayı koruyor: filtrele → incele → doğrula → cevapla.

## 21) Pratik bilgi çıkarma kontrol noktası (devamı)
![21](../../../assets/imported/thm-wireshark-the-basics/M5-05-21.png)
Ekran görüntüsü muhtemelen doğrulama odaklı bir soru setini daha içeriyor. İş akışını varsayımlara kaymadan tekrarlayabilmemi sağlıyor.

## 22) Pratik bilgi çıkarma kontrol noktası (devamı)
![22](../../../assets/imported/thm-wireshark-the-basics/M5-05-22.png)
Bu bölüm, paket kanıtı okumada operasyonel akıcılığı geliştirmeye devam ediyor. Birden fazla soru boyunca kesin alan çıkarmayı ve tutarlılığı vurguluyor.

## 23) Pratik bilgi çıkarma kontrol noktası (devamı)
![23](../../../assets/imported/thm-wireshark-the-basics/M5-05-23.png)
Görsel, odanın değerlendirme kalıbını sürdürüyor ve quiz kısıtları altında paket/stream verisinin doğru yorumlanmasını gerektiriyor.

## 24) Pratik bilgi çıkarma kontrol noktası (devamı)
![24](../../../assets/imported/thm-wireshark-the-basics/M5-05-24.png)
Bu ekran görüntüsü muhtemelen önceki filtreleme ve paket seçimi tercihlerine bağlı ek cevapları yakalıyor. Disiplinli bir iş akışını ödüllendiriyor.

## 25) Pratik bilgi çıkarma kontrol noktası (devamı)
![25](../../../assets/imported/thm-wireshark-the-basics/M5-05-25.png)
Görev temel prensiplerle uyumlu kalıyor: doğru paketi oku, doğru alanı incele ve kesin değerleri raporla. Bu, ileride gelecek gelişmiş laboratuvarların temelini oluşturuyor.

## 26) Pratik bilgi çıkarma kontrol noktası (devamı)
![26](../../../assets/imported/thm-wireshark-the-basics/M5-05-26.png)
Sona yakın bu adım, pratik cevap zincirini tamamlıyor ve Wireshark’ın temel iş akışının bütünüyle doğru uygulandığını teyit ediyor gibi görünüyor.

## 27) Final ve kazanılan beceriler
![27](../../../assets/imported/thm-wireshark-the-basics/M5-05-27.png)
Son ekran görüntüsü odayı kapatarak şunları yapabildiğimi teyit ediyor: Wireshark’ta gezinmek, PCAP’leri yüklemek/birleştirmek, filtre kullanmak, paket katmanlarını incelemek, meta veriyi yorumlamak ve yakalamalardan kesin kanıt çıkarmak.

---

- [TryHackMe odası](https://tryhackme.com/room/wiresharkthebasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-05-Wireshark_The_Basics.md)
