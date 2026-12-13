---
title: "Ağ Nedir?"
description: "Gördüklerin: - Oda ağı “birbirine bağlı şeyler” olarak açıklıyor, ardından bilişime geçiyor: veri paylaşmak için birbirine bağlanmış cihazlar. - Basit bir diyagram (Alice/Bob/Jim) katılımcılar arasındaki iletişim hatlarını gösteriyor."
---

## Yönetici Özeti
- Bu oda bilişimde “ağ”ın ne anlama geldiğini ortaya koyuyor: veri alışverişi yapabilmeleri için kurallar/protokollerle birbirine bağlanmış birden fazla cihaz.
- İnternet’i “ağların ağı” olarak tanıtıyor ve **özel ve genel (public)** ağları üst seviyede netleştiriyor.
- Ardından kimliğe odaklanıyor: **IP adresleri** (mantıksal tanımlayıcılar) ve **MAC adresleri** (donanım/arayüz tanımlayıcıları) ve ikisinin neden var olduğu.
- Pratik kısım, **ICMP**’yi temel bir bağlantı kontrolü ve yaygın bir sorun giderme aracı olarak göstermek için `ping` kullanıyor.
- AppSec çıkarımı: adreslemeyi + erişilebilirliği anlamak; tehdit modellemesi, loglama ve aslında ağ sınırlarından kaynaklanan “benim makinemde çalışıyor” sorunlarını ayıklamak için temel.

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 2 (Network Fundamentals)
- Zorluk: Info
- Konular: İnternet temelleri, genel/özel ağlar, IP/MAC kimliği, ICMP/ping

> Not: quiz cevapları yayından önce bulanıklaştırıldı. Aşağıdaki odak noktası gizlenmiş cevap metni değil, her ekran görüntüsünde gösterilen kavram.

---

## Kanıtlar (1–8) + detaylı analiz

### 1) “Ağ”ı tanımlamak (bağlantı + kurallar)
![01](../../../assets/imported/thm-what-is-networking/M2-01-01.png)

Gördüklerin:
- Oda ağı “birbirine bağlı şeyler” olarak açıklıyor, ardından bilişime geçiyor: veri paylaşmak için birbirine bağlanmış cihazlar.
- Basit bir diyagram (Alice/Bob/Jim) katılımcılar arasındaki iletişim hatlarını gösteriyor.

Aslında öğrettiği:
- “Ağ” sadece İnternet değildir. **Bağlantı + iletişim kuralları**nın genel kavramıdır.
- Diyagram kasıtlı olarak basit: router’lar, adresleme ve protokoller gibi karmaşıklıklar eklenmeden önce “node” ve “bağlantı” sezgisini oluşturuyor.

Neden önemli (pratik + güvenlik):
- AppSec’te sürekli bağlantıyı varsayıyoruz: tarayıcı ↔ API ↔ veritabanı. Neyin neye ve nasıl bağlı olduğunu muhakeme edemezsen hata ayıklama ve tehdit modellemesi bulanıklaşır.
- “Kurallar” kısmı protokollerin tohumu: cihazların veriyi güvenli ve öngörülebilir şekilde değiş tokuş edebilmesi için üzerinde anlaşılmış formatlara ihtiyacı var.

---

### 2) İnternet = birbirine bağlanmış birçok ağ
![02](../../../assets/imported/thm-what-is-networking/M2-01-02.png)

Gördüklerin:
- “The Internet” üzerinden birbirine bağlanmış birden fazla ayrı ağ (Network #1/#2/#3).
- Metin İnternet’i birbirine bağlı daha küçük ağlar olarak açıklıyor ve özel/genel ağ fikrini tanıtıyor.

Temel fikir:
- İnternet devasa tek bir LAN değildir; yönlendirme ile birbirine bağlanmış ağların bir federasyonudur.
- “Güven sınırları” burada ortaya çıkmaya başlar: özel ağlar genellikle genel ağlara göre daha fazla güven varsayımı içerir.

Neden önemli:
- Bir uygulama “sadece dahili” dediğinde genellikle “sadece özel bir ağ segmentinden erişilebilir” demek ister — ve bu, yönlendirme/güvenlik duvarı yapılandırmasına bağlı olarak doğru da olabilir yanlış da.
- Pek çok zafiyet temelde “sınır hatasıdır” (ör. genel İnternet’e açılmış dahili admin panelleri).

---

### 3) MAC adresleri: arayüz kimliği (Katman 2)
![03](../../../assets/imported/thm-what-is-networking/M2-01-03.png)

Gördüklerin:
- İki kavramsal parçaya ayrılmış bir MAC adresi örneği:
  - üretici/vendor öneki
  - benzersiz arayüz tanımlayıcısı
- Oda spoofing’den bahsediyor ve pratik bir senaryo kuruyor.

Anlamı:
- MAC adresi yerel bir ağ segmentindeki bir **ağ arayüzünü** tanımlar.
- Yerel teslimat (frame’ler) için kullanılır ve IP’den (paketler) farklıdır.

Güvenlik açısı:
- Oda önemli bir gerçeğe işaret ediyor: MAC adresleri **spoof edilebilir**. Bir ağın erişim kontrolü MAC’e fazla güveniyorsa (ör. “Alice’in MAC’ine izin ver”), bu zayıftır.
- Bu, “kimlik ve kimlik doğrulama” ayrımına erken bir giriş: tek başına bir tanımlayıcı kanıt değildir.

---

### 4) Genel ve özel IP + IPv4 ve IPv6 (adres alanı baskısı)
![04](../../../assets/imported/thm-what-is-networking/M2-01-04.png)

Gördüklerin:
- Özel IP’lere sahip bir özel ağ içindeki cihazlar ve bir “My Public IPv4 is …” kutusu.
- IPv4 ve IPv6 adreslerini karşılaştıran bir bölüm.

Aslında öğrettiği:
- Ev/ofis LAN’ındaki cihazlar **özel IP adresleri** kullanır.
- Dışarıya giden İnternet trafiği genellikle tek bir **genel IP** olarak görünür (ISP’ye bakan kimliğin).
- IPv6 büyük ölçüde IPv4’ün ölçek ve adresleme kısıtlarını çözmek için var.

Neden önemli:
- “Kullanıcı nereden geliyor?” sorusu nereden gözlemlediğine bağlıdır: dahili loglar özel IP’leri gösterebilir; edge servisleri genel IP’leri görebilir.
- Olay müdahalesinde ve kötüye kullanım tespitinde bu bağlamları karıştırmak yanlış sonuçlara götürür.

---

### 5) Ping (ICMP) temelleri: erişilebilirlik için temel bir araç
![05](../../../assets/imported/thm-what-is-networking/M2-01-05.png)

Gördüklerin:
- Oda ping’i tanıtıyor ve örnek bir komut çıktısı gösteriyor.
- Sağda, ping’ler çalıştıran (genel bir hedef dahil) ve paket sayılarını/gecikmeyi gösteren bir terminal var.

Yorum:
- `ping` ICMP Echo Request’ler gönderir ve Echo Reply’lar bekler.
- Tam bir uygulama sağlık kontrolü değil, bir **erişilebilirlik** testidir: başarı “bir yol var ve yanıtlar dönüyor” demektir, “HTTP çalışıyor” demek değildir.

Neden önemli:
- Sorun gidermede ping çoğu zaman 0. adımdır: “Host’a ulaşabiliyor muyuz bile?”
- Güvenlikte ICMP görünürlüğü ağ haritasını ortaya çıkarabilir ve ICMP’yi engellemek/izin vermek bir politika tercihidir (teşhisi etkiler).

---

### 6) Bilgi kontrolü: terminolojinin pekiştirilmesi (bulanıklaştırılmış)
![06](../../../assets/imported/thm-what-is-networking/M2-01-06.png)

Gördüklerin:
- IP ve MAC gibi terimler ve bazı temeller hakkında soru soran bir quiz bloğu.

Doğruladığı:
- Temel yapı taşlarını (IP, oktetler, MAC) adlandırabildiğini, çünkü sonraki odalar bunları biliyor olduğunu varsayıyor.

Nasıl düşünmeli:
- Bu terimler ezber bilgisi değil; sorunları kesin bir şekilde tarif etmek için ihtiyaç duyduğun kelimeler (ör. “yanlış oktet”, “MAC spoofing”, “özel ve genel IP”).

---

### 7) Mantıksal tanımlayıcılar olarak IP adresleri (yapı + oktetler)
![07](../../../assets/imported/thm-what-is-networking/M2-01-07.png)

Gördüklerin:
- “Identifying Devices on a Network” başlıklı bir bölüm.
- Oktetlere (her biri 0–255) ayrılmış bir IPv4 örneği ve cihazları ile IP adresi türlerini gösteren bir tablo.

Yorum:
- IP adresleri bir host’u **mantıksal olarak** (Katman 3’te) tanımlar ve bir cihaz ağ değiştirdiğinde değişebilir.
- Oktetler, alttaki 32 bitlik IPv4 değerinin insan dostu bir gösteriminden ibarettir.

Neden önemli:
- Erişim kontrol kuralları, loglar ve ağ politikaları genellikle IP seviyesinde çalışır.
- Subnetting, gateway’ler, yönlendirme ve segmentasyonu öğrenmeden önce bu zihinsel modele ihtiyacın var.

---

### 8) Bir iletişim problemi olarak İnternet hikâyesi (kavramsal model)
![08](../../../assets/imported/thm-what-is-networking/M2-01-08.png)

Gördüklerin:
- İnsanları (Alice/Zayn/Toby/Bob/Jim) ve mesaj iletimini temsil eden okları kullanan hikâye tarzı bir anlatım.
- İnternet’i, ortak kurallara/dillere sahip “bağlantılı grupların” daha büyük bir versiyonu olarak çerçeveliyor.

Aslında öğrettiği:
- Küresel iletişimin zor kısmı birlikte çalışabilirliktir: ortak gelenekler/protokoller ve aktarıcılar (router’lar) “farklı grupların” iletişim kurmasını sağlar.

Neden önemli:
- Bu doğrudan protokol yığınlarına karşılık gelir: modelleyemediğin şeyi güvenli hâle getiremezsin.
- Tehdit modellemesinde işe kimin kiminle, hangi kanallar üzerinden konuştuğunu ve her sınırda hangi varsayımların bulunduğunu haritalayarak başlarız.

---

## Özet
Bu oda bir temel katman: ağın ne olduğunu, İnternet’in ne olduğunu ve cihaz kimliğinin nasıl çalıştığını (IP ve MAC) ortaya koyuyor. Ayrıca ICMP/ping’i temel bir bağlantı aracı olarak tanıtıyor. Bu kavramlar, ağ ve web güvenliğinde bundan sonra gelen her şeyin (yönlendirme, subnetting, DNS, HTTP, loglama, segmentasyon) ön koşulu hâline geliyor.

---

- [TryHackMe odası](https://tryhackme.com/room/whatisnetworking)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M2-01-What_is_Networking.md)
