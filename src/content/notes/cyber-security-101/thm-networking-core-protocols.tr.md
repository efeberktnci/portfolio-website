---
title: "Ağların Temel Protokolleri"
description: "Bu ekran görüntüsü DNS’i, kullanıcıların IP adreslerini ezberlemek yerine alan adlarıyla çalışmasını sağlayan isimlendirme katmanı olarak tanıtıyor."
---

## 1) DNS’in günlük ağ kullanımındaki rolü ve kayıt türleri
![01](../../../assets/imported/thm-networking-core-protocols/M5-03-01.png)
Bu ekran görüntüsü DNS’i, kullanıcıların IP adreslerini ezberlemek yerine alan adlarıyla çalışmasını sağlayan isimlendirme katmanı olarak tanıtıyor. Metin, yaygın kayıtları amaçlarıyla net biçimde eşleştiriyor: IPv4 eşlemesi için **A**, IPv6 eşlemesi için **AAAA**, bir ismi başka bir isme takma ad olarak bağlamak için **CNAME** ve e-posta yönlendirmesi için **MX**. Ayrıca taşıma davranışını da açıklıyor (varsayılan olarak UDP/53, gerektiğinde TCP/53) ve ardından `nslookup` ile paket yakalama çıktısı göstererek çözümlemenin hat üzerinde sorgu/yanıt çiftleri olarak gözlemlenebildiğini ortaya koyuyor.

## 2) Kayıt meta verisi ve sahiplik bağlamı olarak WHOIS
![02](../../../assets/imported/thm-networking-core-protocols/M5-03-02.png)
Burada oda “isimler nasıl çözümleniyor” sorusundan “bu isimleri kim kaydettirdi” sorusuna geçiyor. WHOIS bölümü, alan adı kaydının kayıt kuruluşu (registrar), oluşturulma/güncellenme/bitiş tarihleri ve iletişim bilgileri hakkında herkese açık meta veri ürettiğini açıklıyor. Ekran görüntüsündeki terminal çıktısı (gizlilik korumalı kayıtlarla birlikte) önemli bir operasyonel noktaya işaret ediyor: bazı alan adları gerçek iletişim bilgilerini açığa çıkarırken bazıları gizlilik servisleri kullanıyor; dolayısıyla keşfin kalitesi kayıt politikasına göre değişiyor.

## 3) WHOIS ile pratik bilgi çıkarma + soruların doğruladığı şeyler
![03](../../../assets/imported/thm-networking-core-protocols/M5-03-03.png)
Bu pratik görünümde iki ayrı WHOIS sorgusu ve altında bunlara karşılık gelen cevap alanları var. Asıl kavram sadece bir WHOIS çıktısını okumak değil; gürültülü çıktının içinden oluşturulma tarihleri ve registrar bilgisi gibi kesin kanıtları çekip çıkarmak. Soru bloğu, çevredeki metinden tahmin yürütmek yerine tam alanları güvenilir şekilde bulup normalize edebiliyor muyum (özellikle katı formattaki tarihleri) diye test ediyor.

## 4) HTTP/HTTPS istek modeli ve metot anlamları
![04](../../../assets/imported/thm-networking-core-protocols/M5-03-04.png)
Bu bölüm HTTP’yi, web’in TCP üzerinde çalışan uygulama protokolü olarak tanımlıyor ve standart metotları (`GET`, `POST`, `PUT`, `DELETE`) beklenen davranışlarıyla birlikte öne çıkarıyor. Ayrıca varsayılan portları (HTTP için 80, HTTPS için 443) karşılaştırıyor ve kavramı kullanıcı deneyimine bağlamak için canlı bir tarayıcı örneği kullanıyor. Ana çıkarım şu: gezinmek yalnızca sayfa çizdirmek değil, bir protokol konuşması.

## 5) Wireshark’ta HTTP alışverişinin görünürlüğü + elle istek mantığı
![05](../../../assets/imported/thm-networking-core-protocols/M5-03-05.png)
Ekran görüntüsü aynı akışın iki farklı bakış açısını gösteriyor: Wireshark stream görünümü ve elle yapılan HTTP etkileşiminden gelen ham terminal yanıtı. Oda metni, sayfanın görsel olarak gösterdiğinden çok daha fazla verinin (başlıklar, meta veri, zamanlama) değiş tokuş edildiğini vurguluyor. Ayrıca telnet tarzı elle istekleri (`GET` + `Host`) yeniden ele alarak analistlerin web davranışını test ederken dosyaları doğrudan nasıl isteyebildiğini ve gizli içerik yollarını nasıl inceleyebildiğini gösteriyor.

## 6) FTP’nin amacı, komut seti ve kontrol/veri davranışı
![06](../../../assets/imported/thm-networking-core-protocols/M5-03-06.png)
Bu kısım FTP’yi dosya aktarımına özelleşmiş bir protokol olarak tanıtıyor ve onu HTTP’nin sayfa getirme işinden ayırıyor. Ekran görüntüsü gerçek komut kullanımını (`USER`, `PASS`, `LIST`, `TYPE`, `GET`) adım adım gösteriyor ve kontrol bağlantısı için varsayılan port 21’i vurguluyor. Buradaki kritik protokol içgörüsü, dizin listeleme ve dosya aktarımının ayrı akışlar içerebilmesi; bu da güvenlik duvarı/NAT sorunlarını ayıklarken önem taşıyor.

## 7) FTP stream analizi + soruların amacı
![07](../../../assets/imported/thm-networking-core-protocols/M5-03-07.png)
Wireshark ve terminal eşleşmesi, bir FTP oturumu sırasındaki tam komut/yanıt sırasını doğruluyor: giriş, listeleme, aktarım modunun değiştirilmesi, dosyanın alınması ve çıkış. Alttaki sorular operasyonel bilgi çıkarma becerisini doğruluyor: komut satırı FTP istemcisini kullanarak belirli bir dosyayı alıp bayrağı elde etmek. Yani bu, yalnızca komut ezberini değil, protokolü pratikte uygulayabilmeyi test ediyor.

## 8) SMTP akışının temelleri ve e-posta gönderim yaşam döngüsü
![08](../../../assets/imported/thm-networking-core-protocols/M5-03-08.png)
Bu ekran görüntüsü SMTP’yi e-postanın “gönderme tarafı” protokolü olarak açıklıyor ve temel komutlarını eşleştiriyor: `HELO/EHLO`, `MAIL FROM`, `RCPT TO`, `DATA` ve sonlandırıcı `.` satırı. Örnek telnet etkileşimi, mesajın baştan sona oluşturulmasını (başlıklar + gövde) ve sunucunun kabul yanıtlarını gösteriyor. Odak noktası durum bilgili sıralamayı anlamak: SMTP ancak komutlar geçerli sırayla verildiğinde çalışıyor.

## 9) SMTP yakalamasını yorumlama + soruların doğruladığı şeyler
![09](../../../assets/imported/thm-networking-core-protocols/M5-03-09.png)
Stream yakalaması istemci/sunucu rollerini renk ve sırayla pekiştiriyor, altında da protokole özgü sorular soruyor. Bu sorular SMTP’nin kontrol noktalarını anlayıp anlamadığımı kontrol ediyor: mesaj içeriği aktarımını hangi komut başlatıyor ve mesajın sonunu hangi işaret belirtiyor. Ölçülen şey içerik okumak değil, protokolün gramerini anlamak.

## 10) POP3’ün rolü ve posta kutusundan mesaj alma için komut modeli
![10](../../../assets/imported/thm-networking-core-protocols/M5-03-10.png)
Bu bölüm POP3’ü SMTP’nin alma tarafındaki karşılığı olarak tanıtıyor. Ekran görüntüsü pratik komutları (`USER`, `PASS`, `STAT`, `LIST`, `RETR`, `DELE`, `QUIT`) listeliyor ve POP3’ün indirme odaklı modelini açıklıyor. Kavramsal fark önemli: SMTP mesajları sunucu altyapısına gönderirken POP3, istemcilerin kimlik doğrulayıp gelen kutusu deposundan mesajları çekmesi için kullanılıyor.

## 11) POP3 telnet oturumu: kimlik doğrulama, listeleme, mesaj alma
![11](../../../assets/imported/thm-networking-core-protocols/M5-03-11.png)
Terminal görüntüsü port 110 üzerinden eksiksiz bir POP3 iş akışını gösteriyor: kimlik doğrula, posta kutusu durumunu incele, mesaj boyutlarını listele, ardından `RETR` ile belirli bir mesajı getir. Bu, mesaj alma sözdizimine ve sunucu yanıtlarına (`+OK` kalıpları) somut kanıt sağlıyor. Ayrıca düz metin protokollere aşina olmanın sorun giderme ve olay analizinde neden işe yaradığını da gösteriyor.

## 12) POP3 trafiğinin görünürlüğü ve kimlik bilgisi ifşa riski
![12](../../../assets/imported/thm-networking-core-protocols/M5-03-12.png)
Bu ekran görüntüsü güvenlik açısından özellikle değerli: taşıma şifrelenmemişse protokol komutlarının ve hassas değerlerin yakalanan trafikte görünebildiğini gösteriyor. Oda, stream kanıtını pratik görev sorularıyla (sunucuyu tanımlama ve mesaj alma) birleştirerek eski/düz metin iş akışlarında hem analistin neler yapabildiğini hem de gizlilik riskini öne çıkarıyor.

## 13) IMAP senkronizasyon modeli ve komut karmaşıklığı
![13](../../../assets/imported/thm-networking-core-protocols/M5-03-13.png)
Bu bölüm IMAP’in POP3’ün yanında neden var olduğunu açıklıyor: basit “indir ve sil” davranışı yerine birden fazla istemci/cihaz arasında senkronizasyon. Listelenen komutlar (`LOGIN`, `SELECT`, `FETCH`, `MOVE`, `COPY`, `LOGOUT`) daha zengin posta kutusu işlemlerini gösteriyor. Ana mesaj şu: IMAP posta kutusu durumunu sunucu tarafında koruyor ve daha karmaşık bir protokol modeli pahasına çoklu cihaz tutarlılığını destekliyor.

## 14) Telnet üzerinden pratik IMAP fetch iş akışı
![14](../../../assets/imported/thm-networking-core-protocols/M5-03-14.png)
Terminal çıktısı gerçekçi bir IMAP akışını gösteriyor: port 143’e bağlan, kimlik doğrula, posta kutusunu seç ve komut etiketleri ile `FETCH ... BODY[]` kullanarak mesaj içeriğini getir. Daha basit istek modellerinin aksine IMAP’in etiketli komutları ve çok satırlı yanıtları dikkatli ayrıştırma gerektiriyor; bu ekran görüntüsü bunu net biçimde yakalıyor.

## 15) IMAP stream kanıtı + son protokol çıkarım kontrolü
![15](../../../assets/imported/thm-networking-core-protocols/M5-03-15.png)
Son kanıt ekran görüntüsü aynı IMAP etkileşimini stream biçiminde gösteriyor ve belirli bir mesajı almak için kullanılan tam komutu soruyor. Oda, DNS/WHOIS/HTTP/FTP/SMTP/POP3/IMAP ilerleyişi boyunca komut düzeyinde kesinliği doğrulayarak kapanıyor. Pratik sonuç güçlü bir protokol okuryazarlığı: temel servislerde gerçek ağ konuşmalarını okuyabilmek, üretebilmek ve doğrulayabilmek.

---

- [TryHackMe odası](https://tryhackme.com/room/networkingcoreprotocols)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-03-Networking_Core_Protocols.md)
