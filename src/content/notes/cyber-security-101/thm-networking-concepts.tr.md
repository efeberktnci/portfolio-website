---
title: "Ağ Kavramları"
description: "Bu bölüm, uygulamadaki TCP/IP yığınının OSI katmanlarını nasıl grupladığını gösteriyor: Uygulama (OSI 5–7), Taşıma (OSI 4), İnternet (OSI 3) ve Bağlantı (OSI 1–2)."
---

## 1) OSI modelinin temeli (7 katman)
![01](../../../assets/imported/thm-networking-concepts/M5-01-01.png)
Bu ekran görüntüsü ISO OSI modelini tanıtıyor ve Fiziksel (1) katmandan Uygulama (7) katmanına kadar yedi katmanın hepsini listeliyor. Metnin vurguladığı ana nokta şu: bu, ağlarda iletişimin nasıl gerçekleştiğini anlamak için kullanılan kavramsal bir çerçeve; “layer 3 switch” ya da “layer 7 firewall” gibi terimler de ancak katman sıralaması net olduğunda anlam kazanıyor.

## 2) Katman 1 ve Katman 2, MAC yapısıyla birlikte
![02](../../../assets/imported/thm-networking-concepts/M5-01-02.png)
Panel, Fiziksel Katman’ı sinyal/ortam taşıma (kablolu, optik, kablosuz), Veri Bağlantı Katmanı’nı ise yerel segment içindeki iletişim kuralları olarak açıklıyor. MAC diyagramı, bir MAC adresini açıkça üretici/OUI kısmı ve arayüze özgü benzersiz kısım olarak ikiye ayırıyor; bu da Ethernet/Wi‑Fi adreslerinin altı bayt olduğunu ve onaltılık (hexadecimal) gösterildiğini söyleyen metinle örtüşüyor.

## 3) Katman 3’ten Katman 6’ya sorumluluklar
![03](../../../assets/imported/thm-networking-concepts/M5-01-03.png)
Bu ekran görüntüsü sırasıyla Ağ, Taşıma, Oturum ve Sunum katmanlarını ele alıyor. Yönlendirme diyagramı katman 3 açıklamasını (ağlar arası yol seçimi) destekliyor; alttaki metin ise taşıma katmanını TCP/UDP ile, oturum katmanını iletişim senkronizasyonuyla, sunum katmanını da kodlama/sıkıştırma/şifreleme işleriyle eşleştiriyor.

## 4) Katman 7 + OSI’nin tam özet tablosu
![04](../../../assets/imported/thm-networking-concepts/M5-01-04.png)
Görsel, Uygulama Katmanı protokollerine (HTTP, FTP, DNS, POP3, SMTP, IMAP) odaklanıyor ve ardından tüm OSI katmanlarını işlevleri ve protokol örnekleriyle tek bir özet tabloda topluyor. Alttaki sorular; yönlendirmeyi, uçtan uca uygulama iletişimini, kodlamayı ve aynı segment içindeki aktarımı hangi katmanın üstlendiğini sorarak konuyu anlayıp anlamadığımı doğruluyor.

## 5) OSI’den TCP/IP modeline eşleme
![05](../../../assets/imported/thm-networking-concepts/M5-01-05.png)
Bu bölüm, uygulamadaki TCP/IP yığınının OSI katmanlarını nasıl grupladığını gösteriyor: Uygulama (OSI 5–7), Taşıma (OSI 4), İnternet (OSI 3) ve Bağlantı (OSI 1–2). Tablo ve notlar, Fiziksel katmanı ayrıca ekleyen beş katmanlı öğretim varyantından da bahsediyor; yani bu ekran görüntüsü teori ile pratik arasındaki model çevirisiyle ilgili.

## 6) IP adreslemenin temelleri ve host yapılandırma çıktısı
![06](../../../assets/imported/thm-networking-concepts/M5-01-06.png)
Ekran görüntüsü IPv4’ü dört oktet (32 bit) olarak açıklıyor, ağ/broadcast kavramlarını öne çıkarıyor ve `ifconfig` çıktısının (host IP’si, alt ağ maskesi, broadcast) nasıl yorumlanacağını gösteriyor. Adresleme teorisini doğrudan gerçek terminal kanıtına bağlıyor.

## 7) CIDR gösterimi ve özel adres aralıkları
![07](../../../assets/imported/thm-networking-concepts/M5-01-07.png)
Bu panel `ip a` ile devam ediyor, CIDR formatını (`/24`) gösteriyor ve bunun alt ağ maskesiyle (255.255.255.0) eşdeğerliğini açıklıyor. Ayrıca RFC1918 özel aralıklarını (10/8, 172.16/12, 192.168/16) listeliyor ve özel adresli hostların genel internete çıkmak için NAT’a ihtiyaç duyduğunu netleştiriyor.

## 8) Çok atlamalı yol seçimiyle yönlendirme kavramı
![08](../../../assets/imported/thm-networking-concepts/M5-01-08.png)
Diyagram, ofis/mobil kullanıcıları bir web sunucusuna bağlayan birkaç router’ı gösteriyor. Yanındaki metin, router’ın Katman 3’teki davranışını vurguluyor: hedef IP’yi incele ve paketi hedefine ulaşana kadar en iyi sonraki ağ yoluna ilet.

## 9) Adres geçerliliği ve özel/genel kontrolleri
![09](../../../assets/imported/thm-networking-concepts/M5-01-09.png)
Bu ekran görüntüsü tamamen bir doğrulama bloğu: verilen adaylar arasından özel olmayan bir IP’yi ve geçersiz bir IP’yi bulmak gerekiyor. Yeni bir teori yerine önceki aralık ve oktet kurallarının pratikte uygulanmasını test ediyor.

## 10) UDP ve TCP, üçlü el sıkışma
![10](../../../assets/imported/thm-networking-concepts/M5-01-10.png)
Bölüm UDP’yi (bağlantısız, daha az ek yük) TCP ile (bağlantı odaklı, güvenilir) karşılaştırıyor. Diyagramdaki SYN → SYN-ACK → ACK akışı ana nokta; alttaki sorular da el sıkışma bilgisini ve yaklaşık port numarası aralığını kontrol ediyor.

## 11) Kapsülleme yaşam döngüsü
![11](../../../assets/imported/thm-networking-concepts/M5-01-11.png)
Bu panel kapsüllemeyi görselleştiriyor: uygulama verisi önce taşıma başlıklarıyla, sonra IP başlıklarıyla, en son da bağlantı katmanı başlık/sonlandırıcısıyla sarılarak bir frame oluşturuluyor. “Bir paketin yaşamı” listesi, bir HTTP isteğinin gönderilmesini ve router’dan router’a iletilmesini adım adım anlatarak katmanlı teoriyi gerçek bir isteğin hareketine bağlıyor.

## 12) Telnet temelleri ve servislerle etkileşim kurulumu
![12](../../../assets/imported/thm-networking-concepts/M5-01-12.png)
Ekran görüntüsü Telnet’i ham bir uzak terminal protokolü olarak tanıtıyor ve echo (port 7), daytime (13) ve HTTP (80) servislerine karşı pratik laboratuvarlar kuruyor. Echo servisine canlı bir bağlantıyı gösteriyor ve çıkış kontrolünü (`CTRL + ]`) açıklıyor; böylece doğrudan TCP servisiyle etkileşimi gösteriyor.

## 13) Daytime’a Telnet ve elle HTTP isteği
![13](../../../assets/imported/thm-networking-concepts/M5-01-13.png)
Bu devam bölümünde port 13’e bağlantı (saati döndürüp bağlantıyı kapatıyor) ve port 80 üzerinden Telnet ile elle yapılan HTTP isteği (`GET / HTTP/1.1` + `Host:` + boş satır) görülüyor. Dönen `HTTP/1.1 200 OK`, tarayıcı olmadan protokol seviyesinde iletişim kurulabildiğini kanıtlıyor.

## 14) Servis keşfinden gelen son görev cevapları
![14](../../../assets/imported/thm-networking-concepts/M5-01-14.png)
Sorular, hedef servise Telnet ile bağlandıktan sonra HTTP sunucusunun adını/sürümünü ve bayrağı istiyor. Sağdaki terminal, ardından yaptığım çıkarım çalışmasını doğruluyor; yani bu ekran görüntüsü odanın pratik kanıt toplama aşamasını temsil ediyor.

## 15) Odanın tamamlanma noktası
![15](../../../assets/imported/thm-networking-concepts/M5-01-15.png)
Bu son görünüm, görev bloğundaki cevapların tamamlandığını doğruluyor. Bu aşamada OSI/TCP-IP teorisinden adreslemeye, yönlendirmeye, taşıma davranışına, kapsüllemeye ve Telnet tabanlı servis testine uzanan akış uçtan uca tamamlanmış ve doğrulanmış oluyor.

---

- [TryHackMe odası](https://tryhackme.com/room/networkingconcepts)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-01-Networking_Concepts.md)
