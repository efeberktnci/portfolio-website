---
title: "OSI Modeli"
description: "Bu ekran görüntüsü OSI katmanlarını (Katman 7 → Katman 1) tanıtıyor ve ağ dünyasında her yerde karşımıza çıkan temel bir fikri ortaya koyuyor: kapsülleme."
---

## Yönetici Özeti
Bu oda **OSI (Open Systems Interconnection) modelini**, ağlar hakkında düşünmek için pratik bir çerçeve olarak tanıtıyor. Asıl kazanım yedi ismi ezberlemek değil; doğru katmanda doğru soruyu sormayı öğrenmek:

- **Bu noktada veriye ne deniyor?** (bit / frame / paket / segment)
- **Burada ne tür bir adres kullanılıyor?** (MAC, IP ya da port)
- **Güvenlik kontrollerini nerede uyguluyoruz?** (segmentasyon, güvenlik duvarı, TLS, kimlik doğrulama, girdi doğrulama)

Bir belirtiyi bir katmanla eşleştirebiliyorsan daha hızlı hata ayıklar ve daha özgüvenli güvenlik notları yazarsın.

---

## Kanıtlar (1–11) + derinlemesine analiz

### 1) OSI modeline genel bakış + "kapsülleme" neden önemli
![01](../../../assets/imported/thm-osi-model/M2-03-01.png)

Bu ekran görüntüsü OSI katmanlarını (Katman 7 → Katman 1) tanıtıyor ve ağ dünyasında her yerde karşımıza çıkan temel bir fikri ortaya koyuyor: **kapsülleme**.

Pratikte anlamı:
- Bir uygulama veri gönderdiğinde, her alt katman veriyi kendi metadata’sıyla (header/trailer) sarar.
- Bu "sarmalayıcılar" ağın veriyi doğru şekilde teslim etmesini sağlar:
  - **MAC** (Data Link) yerel ağ içinde teslimata yardımcı olur.
  - **IP** (Network) ağlar arasında yönlendirmeye yardımcı olur.
  - **Port’lar** (Transport) veriyi doğru servise/sürece ulaştırır.

AppSec açısı:
- Pek çok güvenlik hatası yanlış sarmalayıcıya güvenmekten doğar. Örnek: istemcinin kontrol ettiği bir header’a (uygulama katmanı) kimliği kanıtlıyormuş gibi (kimlik doğrulama katmanı) güvenmek. OSI zihinsel modeli "adreslemeyi" "kimlik doğrulamadan" ayırmaya yardımcı olur.

---

### 2) Katman 1 — Physical (bir ortam üzerindeki bitler)
![02](../../../assets/imported/thm-osi-model/M2-03-02.png)

Bu ekran **fiziksel katmana** odaklanıyor: kablolar, radyo sinyalleri ve her şeyin nihayetinde **1’lere ve 0’lara** dönüştüğü fikri.

Temel çıkarım:
- Fiziksel katman anlamı çözmekle değil, *bitleri taşımakla* ilgilidir.
- "İkili sayı sistemi" vurgusu, üst seviyedeki verinin sonunda ham elektriksel/optik/radyo sinyallerine dönüştüğünü hatırlatıyor.

Güvenlik açısı:
- Fiziksel erişim bir güven sınırıdır. Biri kablo takabiliyorsa (ya da Wi‑Fi’a katılabiliyorsa), üst katmanlar izolasyon sağlamadığı sürece iç servislere ulaşabilir.
- Pek çok "ağ sorunu" burada başlar: kötü bir kablo ya da zayıf bir sinyal, alt katmanı test edene kadar bir "uygulama sorunu" gibi görünebilir.

---

### 3) Katman 2 — Data Link (frame’ler, MAC ve NIC)
![03](../../../assets/imported/thm-osi-model/M2-03-03.png)

Bu ekran görüntüsü **Data Link** katmanını tanıtıyor ve iki önemli parçanın altını çiziyor:

- **NIC (Network Interface Card)**: bir cihazı ağa bağlayan donanım arayüzü.
- **MAC adresi**: NIC ile ilişkili, yerel teslimat için kullanılan tanımlayıcı.

Aslında olan şey:
- Data Link "yerel mahalle içi teslimat"tır. Switch’ler burada çalışır.
- Bu katman Katman 3’ten bir paket alır ve onu yerel ortam üzerinden gönderilecek bir **frame** olarak hazırlar.

Güvenlik açısı:
- MAC adresleri sahte olarak değiştirilebilir (spoofing); bir arayüzü tanımlarlar ama kimliği kanıtlamazlar.
- Bu yüzden ağ erişim kontrolü "bilinen MAC’lere izin ver"den fazlasını gerektirir. Basit kötüye kullanımları azaltabilir ama tek başına güçlü bir güvenlik önlemi değildir.

---

### 4) Katman 4 — Transport (TCP: güvenilirlik ve sıralama)
![04](../../../assets/imported/thm-osi-model/M2-03-04.png)

Bu ekran görüntüsü **TCP**’ye odaklanan **Transport katmanını** gösteriyor.

Tablonun öğrettiği:
- TCP hızdan feragat edip güvenilirlik kazanır:
  - teslimatı kontrol eder,
  - eksik parçaları yeniden gönderebilir,
  - alıcının veriyi doğru şekilde yeniden oluşturabilmesi için sırayı korur.

TCP’nin gerçek sistemlerde neden önemli olduğu:
- Web trafiğinin çoğu TCP’dir (ya da UDP üzerinde QUIC, ama güvenilirlik yine önemlidir).
- TCP kararsızsa, üstündeki her şey (TLS/HTTP/uygulama) bozuk ya da tutarsız hissettirir.

Güvenlik açısı:
- Güvenlik duvarları ve rate limit’ler çoğu zaman Katman 4’te (port’lar/protokoller) yer alır.
- Pek çok temel açığa çıkma sorunu basitçe şudur: "hassas bir servis erişilebilir bir port’ta dinliyor".

---

### 5) Transport (UDP: garantiler yerine hız)
![05](../../../assets/imported/thm-osi-model/M2-03-05.png)

Bu ekran görüntüsü **UDP**’ye geçiyor ve paketlerin yalnızca bir kısmının ulaştığı, bu yüzden son görüntünün eksik kaldığı bir görsel gösteriyor.

Yorum:
- UDP teslimatı, sıralamayı ya da yeniden göndermeyi garanti etmez.
- Daha hızlı olabilir ve ara sıra kaybın kabul edilebilir olduğu yerlerde (streaming, keşif protokolleri vb.) kullanışlıdır.

Güvenlik açısı:
- UDP tabanlı servisler sıklıkla keşif ve altyapı için kullanılır.
- "Hızlı ama kayıplı" olması hata ayıklama şeklini değiştirir: TCP’deki gibi yerleşik bir yeniden deneme davranışı olmadığı için paket yakalama daha önemli hâle gelir.

---

### 6) Pratikte UDP örneği (kayıp parçalar neden beklenen bir durum)
![06](../../../assets/imported/thm-osi-model/M2-03-06.png)

Bu ekran görüntüsü aynı "bir görselin paketleri" fikriyle UDP kavramını sürdürüyor.

Öğrenilecekler:
- Tüketici eksik veriyi tolere edebiliyorsa UDP kabul edilebilir (ör. videoda birkaç eksik piksel).
- Ayrıca temel OSI alışkanlığını pekiştiriyor: **aynı uygulama davranışı, sadece transport protokolünü değiştirerek farklılaşabilir**.

AppSec açısı:
- Bazı savunmalar güvenilir teslimatı varsayar (rate limit’ler, replay tespiti vb.). UDP ile tasarımı kayıp/yeniden sıralanma ihtimalini düşünerek yapmalısın.

---

### 7) Katman 3 — Network (IP adresleme + yönlendirme)
![07](../../../assets/imported/thm-osi-model/M2-03-07.png)

Bu ekran görüntüsü **Network katmanını** tanıtıyor: IP adresleme ve ağlar arası yönlendirme.

"Network katmanının" cevapladığı sorular:
- "Hedef ağ nerede?"
- "Bu paket bir sonraki adımda hangi hop’a/router’a gitmeli?"

Güvenlik açısı:
- Güvenliğin büyük bir kısmı hangi ağların hangi diğer ağlara yönlenebileceğine karar vermektir (segmentasyon).
- Hatalı yönlendirme ya da aşırı geniş erişim, yalnızca içeride kalması gereken işlevlerin erişilebilir hâle gelmesinin yoludur.

---

### 8) Katman 5 — Session (birden fazla alışveriş boyunca durum)
![08](../../../assets/imported/thm-osi-model/M2-03-08.png)

Bu ekran görüntüsü **Session katmanını**, uç noktalar arasındaki konuşmayı sürdüren katman olarak açıklıyor.

Nasıl düşünmeli:
- Session katmanı *süreklilikle* ilgilidir (çok adımlı bir etkileşimin takibini yapmak).
- Web uygulamalarında oturumlar genellikle cookie’ler/token’larla temsil edilir, ama OSI’deki session kavramı "cookie = oturum"dan daha geneldir.

AppSec açısı:
- Oturum yönetimi pek çok bug’ın yaşadığı yerdir: zayıf session ID’leri, eksik rotasyon, kötü timeout mantığı ya da kafa karıştırıcı "giriş yapılmış" durumu.

---

### 9) Katman 6 — Presentation (kodlama + şifreleme)
![09](../../../assets/imported/thm-osi-model/M2-03-09.png)

Bu ekran görüntüsü **Presentation katmanını** kapsıyor: verinin temsili ve şifreleme.

Web bağlamında anlamı:
- TLS şifrelemesi, karakter kodlaması (UTF‑8) ve serileştirme formatları (JSON) verinin nasıl temsil edildiğiyle ilgilidir.

Güvenlik açısı:
- Encoding/decoding hataları gerçek dünyada sorunlar yaratır: kodlama hileleriyle doğrulama atlatma, parser farklılıkları ve TLS yanlış yapılandırmaları.

---

### 10) Katman 7 — Application (protokolün anlamı: HTTP, DNS, SMTP, …)
![10](../../../assets/imported/thm-osi-model/M2-03-10.png)

Bu ekran görüntüsü **Application katmanını** "uygulamanın anladığı şey" olarak çerçeveliyor: protokoller ve anlamları.

Neden burası AppSec’in ana üssü:
- Rapor yazdığın zafiyetlerin çoğu Katman 7’dedir: erişim kontrolü, injection, XSS, CSRF, kimlik doğrulama/oturum hataları.

Önemli nüans:
- Alt katman kontrolleri açığa çıkmayı azaltabilir, ama **doğru yetkilendirme ve doğrulama yine de uygulama katmanında yapılmalıdır**.

---

### 11) Bilgi kontrolü (cevaplar bulanıklaştırılmış)
![11](../../../assets/imported/thm-osi-model/M2-03-11.png)

Bu son ekran odanın temel becerisini doğruluyor: kavramları birbirine karıştırmadan katmanlarla eşleştirmek.

Bu odadan sonra yapabiliyor olman gerekenler:
- **MAC, IP ve port**’u ayırt etmek (ve her birinin ne için kullanıldığını bilmek).
- "Port açık" bilgisinin neden transport katmanına ait bir olgu, "403 forbidden"ın ise neden uygulama katmanına ait bir karar olduğunu açıklamak.
- Sorun gidermeye sistematik yaklaşmak: hiçbir şey çalışmıyorsa alttan başla; uygulama yanıt veriyor ama yanlış davranıyorsa üstten başla.

---

## Özet (OSI’yi bundan sonra nasıl kullanmalı)
Bir şey bozulduğunda (ya da tehdit modellemesi yaparken) OSI sana bir kontrol listesi verir:

- **L1/L2:** Cihaz yerel olarak bağlı mı?
- **L3:** Hedef ağa yönlenebiliyor mu?
- **L4:** Servise beklenen port/protokol üzerinden erişilebiliyor mu?
- **L5/L6:** Oturum/şifreleme/kodlama düzgün çalışıyor mu?
- **L7:** Uygulama kimlik doğrulamayı, yetkilendirmeyi ve girdi doğrulamayı doğru yapıyor mu?

---

- [TryHackMe odası](https://tryhackme.com/room/osimodelzi)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M2-03-OSI_Model.md)
