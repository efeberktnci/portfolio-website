---
title: "tcpdump"
description: "Bu bölüm host, src host ve dst host ifadelerini tanıtıyor ve paket avında yönün neden önemli olduğunu gösteriyor."
---

## 1) Odanın kapsamı, tcpdump’ın amacı ve temel iş akışı
![01](../../../assets/imported/thm-tcpdump/M5-06-01.png)
Bu açılış ekran görüntüsü tcpdump’ı, grafik analizden çok görünürlük ve sorun gidermeye odaklanan, terminal öncelikli bir paket dinleyici (sniffer) olarak konumlandırıyor. İçerik pratik temel komutları öne çıkarıyor: `-i` ile ağ arayüzü seçmek, `-w` ile yakalamaları dosyaya kaydetmek, `-r` ile kaydedilmiş bir dosyayı okumak, `-c` ile paket sayısını sınırlamak, `-n` ile isim çözümlemeyi kapatmak ve `-v` / `-vv` ile ayrıntı seviyesini artırmak. Ana çıkarım operasyonel disiplin: önce basit yakalama kontrolleriyle başla, paket verisini güvenilir biçimde toplayabildikten sonra filtrelemeye ve yorumlamaya geç.

## 2) Seçenek özeti ve ilk soru kontrol noktası
![02](../../../assets/imported/thm-tcpdump/M5-06-02.png)
Bu görsel en çok kullanılan tcpdump argümanlarını hızlı bir referans tablosunda topluyor ve kısa pratik sorularla komutların akılda kalmasını pekiştiriyor. Ekran görüntüsünün yapısı, oda boyunca kullanılan eğitim kalıbını gösteriyor: sözdizimini açıkla, gerçekçi komut biçimlerini göster, sonra anlayışı hemen cevap alanlarıyla doğrula. İş akışı açısından bu adım, daha gelişmiş filtre mantığına geçmeden önce “komutun amacını” (her bayrağın çıktıda neyi değiştirdiğini) oturtuyor.

## 3) Filtreleme İfadeleri: host düzeyinde filtreleme mantığı
![03](../../../assets/imported/thm-tcpdump/M5-06-03.png)
Bu bölüm `host`, `src host` ve `dst host` ifadelerini tanıtıyor ve paket avında yönün neden önemli olduğunu gösteriyor. Ekran görüntüsü, geniş host filtrelemenin gürültülü olabileceğini vurguluyor; trafiği yalnızca kaynak ya da yalnızca hedef sorgularına bölmek inceleme için daha temiz bir bağlam sağlıyor. Yandaki pratik panel ve soru bloğu, odanın sözel gereksinimleri (“X’ten gelen paketler” ile “Y’ye giden paketler”) tam BPF ifadelerine çevirmeyi öğrettiğini gösteriyor; bu da olay müdahalesinde hızlı triyaj için kritik.

## 4) Port/protokol filtreleme ve mantıksal birleştirme
![04](../../../assets/imported/thm-tcpdump/M5-06-04.png)
Burada oda, host tabanlı filtrelerden port ve protokole göre paket kapsamlamaya ilerliyor (sayfada DNS, ICMP ve TCP örnekleri gösteriliyor). Ekran görüntüsü ayrıca koşulları `and`, `or` ve `not` ile birleştirmeyi gösteriyor ve birbirinden kopuk birçok komut çalıştırmak yerine katmanlı filtreler kurmayı öğretiyor. Bu aşamadaki analiz odağı kesinlik: eklenen her koşul gürültüyü azaltıyor ve dönen paketlerin kanıt değerini artırıyor.

## 5) pcap tabanlı sayımla pratik filtre doğrulaması
![05](../../../assets/imported/thm-tcpdump/M5-06-05.png)
Bu ekran görüntüsü komut referansını, çevrim dışı bir yakalama (`-r traffic.pcap`) ve shell sayım pipeline’ları (`wc`) kullanılarak yapılan uygulamalı doğrulamayla birleştiriyor. Gösterilen soru akışı, odanın tahmine değil, gerçek paket verisinden sayıları ve eşleşme kriterlerini çıkararak elde edilen tekrarlanabilir, ölçülebilir cevaplar beklediğini gösteriyor. Operasyonel olarak bu, “sözdizimini bilmekten” “sonuçları kanıtlamaya” geçişte önemli bir adım; analistlerin bulgularını ticket’larda ve raporlarda gerekçelendirme biçimini yansıtıyor.

## 6) Gelişmiş filtreleme: paket uzunluğu ve bit düzeyinde bayrak bağlamı
![06](../../../assets/imported/thm-tcpdump/M5-06-06.png)
Bu adım boyuta dayalı filtreleme (`greater` / `less`) gibi gelişmiş BPF yeteneklerini tanıtıyor ve protokol başlığı incelemesi için bit düzeyinde muhakemenin zeminini hazırlıyor. Ekran görüntüsündeki örnekler, ham başlık bitlerini eşleştirerek çok belirli trafik davranışlarının ayıklanabildiği bayrak düzeyinde paket seçimine hazırlık yapıyor. Ana kavram şu: tcpdump filtreleri insan tarafından okunabilir alanlarla sınırlı değil; standart seçiciler yetmediğinde doğrudan düşük seviyeli paket özelliklerine göre filtreleme yapabiliyoruz.

## 7) Başlık baytı sözdizimi ve TCP bayrağı odaklı filtreleme
![07](../../../assets/imported/thm-tcpdump/M5-06-07.png)
Bu görsel başlık baytı erişim sözdizimine (`proto[expr:size]`) daha derinlemesine giriyor ve bunu doğrudan TCP bayrak analizine (SYN, ACK, FIN, RST, PSH kalıpları) bağlıyor. Metin ve pratik sorular, soyut bayrak kavramlarını tam yakalama komutlarına dönüştürmeye odaklanıyor; el sıkışma durumlarını veya reset davranışını tespit eden kombinasyonlar da buna dahil. Bu güçlü bir olay müdahalesi becerisi, çünkü pek çok ağ olayı (başarısız oturumlar, taramalar, ani kopmalar) uygulama payload’ları daha incelenmeden bayrak kalıplarından tanınabiliyor.

## 8) Görüntü ayarı: hızlı mod ve bağlantı katmanı ayrıntısı
![08](../../../assets/imported/thm-tcpdump/M5-06-08.png)
Bu ekran görüntüsü yakalama/filtrelemeden çıktının okunabilirliğine geçiyor. Kısa paket özetleri için `-q`’yu ve bağlantı katmanı başlığını (özellikle MAC adresi bilgisini) görmek için `-e`’yi gösteriyor. Bölüm, görüntüleme seçeneklerinin stratejik tercihler olduğunu öğretiyor: kısa çıktı hızlı taramaya yardım ederken, bağlantı katmanı ayrıntısı ARP/DHCP/L2 kaynaklı sorunları ayıklarken işe yarıyor. Pratikte analistler cevaplamaya çalıştıkları soruya göre bu modlar arasında geçiş yapıyor.

## 9) Payload görünümleri: ASCII ve onaltılık inceleme
![09](../../../assets/imported/thm-tcpdump/M5-06-09.png)
Oda şimdi `-A` (ASCII gösterimi) ile `-xx` (hex çıktı) arasındaki farkı ortaya koyuyor ve her gösterimin nerede faydalı olduğunu gösteriyor. Ekran görüntüsü, payload okunabilir metin içerdiğinde ASCII’nin işe yaradığını, hex görünümün ise ikili/yazdırılamayan veriler ve protokol düzeyinde inceleme için güvenilir kaldığını açıklıyor. Bu ayrım adli inceleme iş akışlarında önemli: okunabilir string’ler bağlamı hızlı anlamayı sağlıyor, ama hex düzeyinde inceleme veri kodlanmış, sıkıştırılmış ya da yapılandırılmış olduğunda ayrıntı kaybını önlüyor.

## 10) Birleşik çıktı modu ve son komut özeti
![10](../../../assets/imported/thm-tcpdump/M5-06-10.png)
Son ekran görüntüsü hex ve ASCII’yi birlikte gösteren `-X`’i tanıtıyor, ardından kompakt bir seçenek özet tablosu ve soru kontrol noktasıyla kapanıyor. Sayfa modülü etkili biçimde toparlıyor: yakalama kontrolleri, filtreleme ifadeleri, gelişmiş başlık mantığı ve çıktı biçimlendirme birlikte eksiksiz bir tcpdump temeli oluşturuyor. Operasyonel açıdan bu kapanış aşaması, inceleme hedefine uygun görüntüleme modunu seçebildiğimi ve paket izlerinden somut kanıt çıkarabildiğimi doğruluyor.

---

- [TryHackMe odası](https://tryhackme.com/room/tcpdump)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-06-tcpdump.md)
