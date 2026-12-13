---
title: "Nmap: Temeller"
description: "Giriş bölümü iki soruyu birbirinden ayırıyor: hangi hostlar çevrim içi ve bu hostlar hangi servisleri dışarı açıyor. Nmap, host keşfini ve port taramasını tek bir iş akışında topluyor; ardından servis tespiti, zamanlama kontrolleri ve rapor çıktısı geliyor."
---

## 1) Giriş ve öğrenme hedefleri
![01](../../../assets/imported/thm-nmap-the-basics/M5-07-01.png)

Giriş bölümü iki soruyu birbirinden ayırıyor: hangi hostlar çevrim içi ve bu hostlar hangi servisleri dışarı açıyor. Nmap, host keşfini ve port taramasını tek bir iş akışında topluyor; ardından servis tespiti, zamanlama kontrolleri ve rapor çıktısı geliyor. Elle yapılan ping ve telnet kontrollerinin sınırları, çok sayıda adres veya port üzerinde çalışırken neden özel bir tarayıcıya ihtiyaç duyulduğunu açıklıyor.

## 2) Hedef seçimi ve yerel host keşfi
![02](../../../assets/imported/thm-nmap-the-basics/M5-07-02.png)

Hedefler bir adres aralığı, bir CIDR alt ağı ya da bir hostname olarak verilebiliyor. Örnekte, port taraması yapmadan hostları keşfetmek için `-sn` kullanılıyor. Burada gösterilen doğrudan bağlı Ethernet/WiFi ağında canlı cihazları ARP yanıtları belirliyor; çıktıda MAC adresleri ve üretici bilgileri de yer alıyor. Bir hostu keşfetmek, henüz onun hangi servisleri çalıştırdığını söylemiyor.

## 3) Yönlendirilmiş bir ağ üzerinden host keşfi
![03](../../../assets/imported/thm-nmap-the-basics/M5-07-03.png)

Uzak bir ağda ARP, router’ların ötesindeki hedefe ulaşamıyor. Dersteki yakalama bunun yerine ICMP ve TCP keşif probe’larını gösteriyor. Bir hedef ICMP echo request’e yanıt verirken, diğerine gönderilen probe’lar bir router’dan host-unreachable mesajları alıyor. Bunlar farklı gözlemler: bir yanıt hostun cevap verdiğini doğrular, ama tek başına başarısız bir keşif makinenin kapalı olduğunu kanıtlamaz.

## 4) Taramadan önce hedefleri listeleme
![04](../../../assets/imported/thm-nmap-the-basics/M5-07-04.png)

`-sL` seçeneği, host keşfi veya port taraması yapmadan hedef tanımına dahil olan adresleri listeliyor. Terminaldeki liste, aralıktaki son adresle ilgili alıştırmayı destekliyor. Bu, taramadan önce kapsamı kontrol etmek için faydalı; ancak listenin kendisi bu hostların çevrim içi olduğuna dair bir kanıt değil.

## 5) Port seçimi ve web sunucusu alıştırması
![05](../../../assets/imported/thm-nmap-the-basics/M5-07-05.png)

Tablo TCP connect (`-sT`), TCP SYN (`-sS`) ve UDP (`-sU`) taramalarını karşılaştırıyor. Connect taraması TCP el sıkışmasını tamamlarken, SYN taraması bu bağlantıyı tamamlamadan gelen yanıtı kontrol ediyor. Port seçimi kapsamı belirliyor: varsayılan, seçilen protokol için en yaygın 1.000 port; `-F` bunu 100’e indiriyor, `-p` ise bir aralık ya da belirli portlar seçiyor; `-p-` 1’den 65535’e kadar tüm portları kapsıyor.

Pratik ekranında açık TCP port sayısı ve web sayfasındaki bayrak için kabul edilmiş cevaplar görülüyor; keşfedilen web sitesi de tarayıcıda açık. Hedef, port değerleri ve bayrak gizlenmiş; yani ekran görüntüsü bu kesin değerleri ifşa etmeden iş akışını destekliyor.

## 6) İşletim sistemi tespiti ve servis sürümleri
![06](../../../assets/imported/thm-nmap-the-basics/M5-07-06.png)

Ders örnekleri, ağ yanıtlarından işletim sistemini tahmin eden `-O` ile servisleri ürün ve sürüm bilgisi için yoklayan `-sV`’yi birbirinden ayırıyor. OS sonucu bir Linux kernel aralığı veriyor, servis sonucu ise port 22’deki OpenSSH sürümünü tespit ediyor. OS parmak izi kesin, garantili bir sürüm değil, bir tahmin. Birleşik `-A` seçeneği ise OS tespiti, sürüm tespiti, script taraması ve traceroute dahil ek kontrolleri etkinleştiriyor.

## 7) -Pn ile host keşfini atlamak
![07](../../../assets/imported/thm-nmap-the-basics/M5-07-07.png)

Bir host keşif probe’larına yanıt vermezse Nmap onun port taramasını atlayabiliyor. `-Pn`, Nmap’e hedefleri çevrim içi kabul edip istenen taramaya devam etmesini söylüyor. Bu, filtrelenmiş bir portu erişilebilir yapmıyor; sadece keşif kararını değiştiriyor. Eşlik eden alıştırma web sunucusunun adını ve tespit edilen sürümünü soruyor ve cevap doğru olarak işaretlenmiş.

## 8) Zamanlama şablonları ve tarama süresi
![08](../../../assets/imported/thm-nmap-the-basics/M5-07-08.png)

Zamanlama şablonları `-T0` (paranoid) ile `-T5` (insane) arasında değişiyor; `-T3` normal varsayılan. Tablo, dersin laboratuvarında 100 portluk bir SYN taramasının birkaç şablon altındaki süresini karşılaştırıyor. Bu süreler o kuruluma ait: başka bir taramanın ne kadar hızlı biteceğini gecikme, paket kaybı ve hedefin yanıtları etkiliyor.

## 9) Paket yakalamalarında T0, T1 ve T2’yi karşılaştırma
![09](../../../assets/imported/thm-nmap-the-basics/M5-07-09.png)

Wireshark zaman damgaları zamanlama farklarını görünür kılıyor. Bu örneklerde ardışık port probe’ları arasında T0’da yaklaşık beş dakika, T1’de 15 saniye ve T2’de 0,4 saniye var. Paket zamanlarını okumak, komut satırındaki ayarı üretilen gerçek trafiğe bağlıyor.

## 10) Varsayılan zamanlama, paralel probe’lar ve hız sınırları
![10](../../../assets/imported/thm-nmap-the-basics/M5-07-10.png)

T3 yakalaması, dersin hızlı ve güvenilir bağlantısında birbirine yakın aralıklı probe’ları gösteriyor. Altında, `--min-parallelism` ve `--max-parallelism` aynı anda bekleyen probe sayısını kontrol ederken, `--min-rate` ve `--max-rate` tarama için paket hızı sınırlarını belirliyor. `--host-timeout` ise bir hedefe harcanan süreyi sınırlıyor. Bu seçenekler taramanın farklı yönlerini kontrol ediyor; dolayısıyla probe eşzamanlılığı, saniyedeki paket sayısı ve toplam bekleme süresi birbirinin yerine geçen şeyler olarak düşünülmemeli.

## 11) Ayrıntılı çıktı ve hata ayıklama
![11](../../../assets/imported/thm-nmap-the-basics/M5-07-11.png)

İlk terminal örneği normal sonuçları gösteriyor; ikincisi `-v` ekleyerek keşif, DNS çözümlemesi ve SYN taraması boyunca ilerlemeyi ortaya koyuyor. Daha yüksek ayrıntı seviyesi Nmap’in ne yaptığına dair detay eklerken, `-d` hata ayıklama çıktısını etkinleştiriyor. Bu seçenekler, seçilen taramanın amacını değiştirmeden taramanın ilerleyişini anlamaya yardımcı oluyor.

## 12) Tarama raporlarını kaydetme
![12](../../../assets/imported/thm-nmap-the-basics/M5-07-12.png)

Nmap normal çıktıyı `-oN`, XML’i `-oX` ve grep’lenebilir çıktıyı `-oG` ile kaydedebiliyor. Örnek `-oA gateway` kullanıyor ve ardından `gateway.nmap`, `gateway.xml` ve `gateway.gnmap` dosyalarını listeliyor. Sonuçları kaydetmek, tarama kanıtını sonradan incelemek için saklıyor ve elle okuma ya da işleme için uygun formatı seçmeye imkân tanıyor.

## 13) Sonuç ve seçenek referansı
![13](../../../assets/imported/thm-nmap-the-basics/M5-07-13.png)

## 14) Seçenek referansı (devamı) ve son soru
![14](../../../assets/imported/thm-nmap-the-basics/M5-07-14.png)

---

- [TryHackMe odası](https://tryhackme.com/room/nmap)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-07-Nmap_The_Basics.md)
