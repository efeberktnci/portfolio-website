---
title: "Ağını Genişletmek"
description: "Ne görüyorsun: - VPN teknolojilerinin karşılaştırma tablosu: - PPP (bir kavram olarak), - PPTP (kolay ama modern standartlara göre zayıf), - IPSec (daha güçlü, kurulumu daha zor, IP tabanlı bir çerçeve)."
---

## Yönetici Özeti
Bu oda “ağ nedir?” sorusundan “ağlar nasıl ölçeklenir ve güvenli şekilde birbirine bağlanır?” sorusuna geçiyor. Gerçek ortamlarda göreceğin yapı taşlarını tanıtıyor:

- **Port yönlendirme** (iç servisleri dışarıya açmak)
- **Güvenlik duvarları** (kural tabanlı filtreleme ve segmentasyon)
- **VPN’ler** (ağlar/kullanıcılar arasında şifreli tüneller)
- **Routing ve Switching** (L3 yol seçimi ve L2 iletim)
- **VLAN’lar** (aynı fiziksel ağ içinde mantıksal segmentasyon)
- Terimleri ezberlemek yerine paket akışı üzerine düşünmeye zorlayan bir **ağ simülatörü**

AppSec/Product Security açısından bu konular doğrudan maruziyetle ilgili: “İnternet bu servise erişebiliyor mu?”, “Ne neye güveniyor?” ve “Bir şeyler ters giderse hasar alanını hangi kontroller daraltır?”

---

## Kanıtlar (1–13) + derinlemesine analiz

### 1) Özel bir ağda port yönlendirme (intranet tarzı erişim)
![01](../../../assets/imported/thm-extending-your-network/M2-05-01.png)

Ne görüyorsun:
- `192.168.1.10` adresindeki bir sunucunun **Port 80** üzerinde web servisi çalıştırdığı basit bir iç ağ diyagramı (“Network #1”).
- Bu servise yalnızca aynı özel ağdaki host’lar erişebiliyor.

Ne öğretiyor:
- Özel RFC1918 IP aralıkları (`192.168.x.x` gibi) genel internette doğrudan yönlendirilemez.
- “Servisin açıkta olması” yalnızca “sunucu var” demek değil; aynı zamanda “ağın dışından erişilebilir mi?” demek.

Güvenlik açısı:
- Bir şeyi varsayılan olarak özel tutmak maruziyeti azaltır ama tek başına bir güvenlik kontrolü değildir. İç tehditler ve lateral movement hâlâ mevcuttur.

---

### 2) İnternet erişimi için port yönlendirme (bir servisi yayınlamak)
![02](../../../assets/imported/thm-extending-your-network/M2-05-02.png)

Ne görüyorsun:
- Aynı iç sunucu (`192.168.1.10:80`) bu kez uç cihazdaki (router) bir **public IP** kullanılarak başka bir ağdan “internet üzerinden” erişilebilir şekilde gösteriliyor.
- Ana fikir: trafik router’ın public IP’sindeki bir porta geliyor, ardından iç host’a yönlendiriliyor.

Ne öğretiyor:
- Port yönlendirme **router/NAT gateway** üzerinde (ağın ucunda) yapılandırılır.
- Şuna benzer bir eşleme yapar: `public_ip:80 -> 192.168.1.10:80`.

Güvenlik açısı (önemli):
- Port yönlendirme, insanların admin panellerini, veritabanlarını veya geliştirme servislerini yanlışlıkla dışarı açmasının en yaygın yollarından biridir.
- “NAT’ın arkasında” olmak bir garanti değildir. Port yönlendirme bilerek bir delik açar.

---

### 3) Güvenlik duvarları ve port yönlendirme (aynı şey değiller)
![03](../../../assets/imported/thm-extending-your-network/M2-05-03.png)

Ne görüyorsun:
- Port yönlendirmeyi güvenlik duvarı davranışıyla açıkça karşılaştıran bir metin:
  - Port yönlendirme **bir yol açar**.
  - Güvenlik duvarı ise trafiğin o yoldan geçmesine izin verilip verilmeyeceğine **karar verir**.

Ne öğretiyor:
- Bunlar ayrı kontrollerdir:
  - Bir portu yönlendirip yine de güvenlik duvarı kurallarıyla trafiği engelleyebilirsin.
  - Güvenlik duvarında bir porta izin verip hiçbir yönlendirme yapılandırmamış olabilirsin (bu durumda iç host’a hiçbir şey ulaşmaz).

Güvenlik açısı:
- Gerçek dünyadaki maruziyet hataları çoğu zaman uyumsuz yapılandırmalardan doğar: biri bir portu “geçici olarak” yönlendirip unutur ya da güvenlik duvarı kuralları fazla geniş tutulur.

---

### 4) Güvenlik duvarlarına giriş (bir güvenlik duvarı hangi soruları yanıtlar)
![04](../../../assets/imported/thm-extending-your-network/M2-05-03.png)

Aynı ekran, güvenlik duvarlarının neleri değerlendirdiğini de tanıtıyor:
- **Trafik nereden geliyor?**
- **Trafik nereye gidiyor?**
- **Hangi port/protokol kullanılıyor?** (TCP/UDP)

Bu neden önemli:
- Bu, “bir ağ var”dan “ağ bir politika sınırıdır” düşüncesine geçiştir.

AppSec eşlemesi:
- Bir tehdit modelinde güven sınırlarını tam olarak böyle tanımlarsın: “tarayıcıdan API’ye”, “internetten admin’e”, “ofis ağından prod’a” vb.

---

### 5) Pratik güvenlik duvarı görevi: zararlı trafiği engelle (port 80)
![05](../../../assets/imported/thm-extending-your-network/M2-05-04.png)

Ne görüyorsun:
- Kırmızı/zararlı paketlerin bir web sunucusuna ulaşmasını engellemek için güvenlik duvarını yapılandırmanı, özellikle de **port 80**’i engellemeni isteyen bir görev.

Ne öğretiyor:
- Riski çok basit kurallarla azaltabilirsin: “güvenilmeyen kaynaklardan gelen TCP/80 trafiğini reddet.”
- Şunu pekiştiriyor: *port numarası + protokol* somut bir karar noktasıdır.

Güvenlik açısı:
- Servis yalnızca HTTPS ile çalışacaksa port 80’i engellemek anlamlıdır. Ama gerçek kurulumlarda genellikle 80’e yalnızca yönlendirme/ACME için izin verilir ve TLS 443 üzerinde zorunlu tutulur.

---

### 6) Güvenlik duvarı bilgi kontrolü (OSI katmanı düşüncesi)
![06](../../../assets/imported/thm-extending-your-network/M2-05-05.png)

Ne görüyorsun:
- Güvenlik duvarlarını OSI katmanlarına ve güvenlik duvarı türlerine (stateful ve stateless) bağlayan sorular.

Ne öğretiyor:
- **Stateless** filtreleme: paket paket kurallar (daha ucuz ama daha “aptal”).
- **Stateful** filtreleme: bağlantı durumunu takip eder (daha fazla bağlam, daha fazla kaynak kullanımı).

Güvenlik açısı:
- Stateful inceleme TCP için önemlidir çünkü güvenlik duvarı “bu kurulmuş bir bağlantı” ile “bu istenmeden gelen içeri yönlü trafik” arasındaki farkı anlayabilir.
- Stateless kurallar yüksek trafikli kurulumlarda yaygındır ama dikkatli tasarım gerektirir.

---

### 7) VPN temelleri (internet üzerinden bir tünel)
![07](../../../assets/imported/thm-extending-your-network/M2-05-06.png)

Ne görüyorsun:
- İnternet üzerinden bağlanan birden fazla ağ ve etiketlenmiş bir **VPN** ağ segmenti içeren bir diyagram.

Ne öğretiyor:
- VPN, coğrafi olarak ayrı olsalar bile cihazların güvenilir/özel bir ağdaymış gibi iletişim kurabilmesi için **özel bir tünel** oluşturur.

Güvenlik açısı:
- VPN, güvenilmeyen ağlarda (ör. halka açık Wi‑Fi) dinlenme riskini azaltır ama güven sınırını da değiştirir: uzaktaki bir laptop artık iç ağa erişebilir hale gelebilir.
- “VPN erişimi” ayrıcalıklı bir erişim olarak görülmeli; cihaz durumu ve kimlik hâlâ önemlidir.

---

### 8) VPN’in faydaları (gizlilik ile anonimlik arasındaki ince fark)
![08](../../../assets/imported/thm-extending-your-network/M2-05-07.png)

Ne görüyorsun:
- VPN faydalarını (lokasyonları bağlama, trafiği şifreleme, gizlilik, “anonimlik” iddiaları) listeleyen bir tablo ve TryHackMe’nin lab’lara güvenli erişim için VPN kullandığına dair bir not.

Önemli ayrıntı:
- Şifreleme **aktarım sırasında gizlilik** sağlar ama otomatik olarak anonimlik sağlamaz:
  - VPN sağlayıcın trafiği hâlâ görebilir,
  - loglar/politikalar önemlidir,
  - uç noktalar ve hesaplar seni hâlâ tanımlayabilir.

Güvenlik açısı:
- Profesyonel ortamların VPN’i sihirli bir gizlilik pelerini değil, bir taşıma güvenliği olarak görmesinin nedeni budur.

---

### 9) VPN teknolojilerine genel bakış (PPP, PPTP, IPSec)
![09](../../../assets/imported/thm-extending-your-network/M2-05-08.png)

Ne görüyorsun:
- VPN teknolojilerinin karşılaştırma tablosu:
  - PPP (bir kavram olarak),
  - PPTP (kolay ama modern standartlara göre zayıf),
  - IPSec (daha güçlü, kurulumu daha zor, IP tabanlı bir çerçeve).

Bu neden önemli:
- “Güvenlik ödünleşimlerini” görmeye başlıyorsun:
  - basitlik ve güç,
  - eski sistem uyumluluğu ve modern kriptografi.

AppSec eşlemesi:
- Gerçek kurumlarda eski protokollerin hâlâ kullanıldığını göreceksin. “Bu eskimiş/zayıf” diyebilmek risk değerlendirmesinde değerlidir.

---

### 10) Router nedir? (yönlendirme kararları ve yollar)
![10](../../../assets/imported/thm-extending-your-network/M2-05-09.png)

Ne görüyorsun:
- Computer A’yı Computer B’ye birden fazla olası yol üzerinden bağlayan bir router diyagramı.
- Metin, router’ların **Katman 3 (Network)** seviyesinde çalıştığını ve yol seçtiğini açıklıyor.

Ne öğretiyor:
- Routing; mesafe/maliyet/güvenilirlik/ortam gibi faktörlere göre “en iyi yol” seçimiyle ilgilidir.
- Router’lar ağları birbirine bağlar; asıl işleri yerel cihazdan cihaza iletim değildir.

Güvenlik açısı:
- Routing erişilebilirliği tanımlar. Routing izin veriyorsa bir saldırgan oraya ulaşabilir.
- Pek çok güvenlik tasarımı “bu ağ şu ağa yönlenemez” varsayımına dayanır.

---

### 11) Switch nedir? (MAC kullanarak L2 iletim)
![11](../../../assets/imported/thm-extending-your-network/M2-05-10.png)

Ne görüyorsun:
- Birçok cihazı birbirine bağlayan, üst tarafında bir router bulunan katman 2 bir switch.

Ne öğretiyor:
- Switch’ler **Katman 2**’de çalışır ve **MAC adreslerini** kullanarak **frame**’leri iletir.
- Aynı LAN segmentindeki birçok cihazı birbirine bağlarlar.

Güvenlik açısı:
- Yerel saldırılar (ARP spoofing, MAC spoofing) L2’nin “ortak bir mahalle” olmasından kaynaklanır.
- Segmentasyonun (VLAN’lar) aynı bina içinde bile önemli olmasının nedeni budur.

---

### 12) Katman 3 switch’ler + VLAN segmentasyonu (mantıksal ayrım)
![12](../../../assets/imported/thm-extending-your-network/M2-05-11.png)

Ne görüyorsun:
- İki IP ağını (`192.168.1.1` ve `192.168.2.1`) ve VLAN’lara ayrılmış iki grubu (“Sales” ve “Accounting”) gösteren bir diyagram.

Ne öğretiyor:
- VLAN’lar fiziksel bir ağı birden fazla mantıksal ağa böler.
- Cihazlar aynı fiziksel switch’i paylaşabilir ama (yapılandırmaya bağlı olarak) birbirleriyle doğrudan konuşmaları engellenebilir.

Güvenlik açısı:
- VLAN’lar yaygın bir hasar alanı kontrolüdür: VLAN A’daki bir ele geçirme otomatik olarak VLAN B’ye ulaşmamalıdır.
- Ama VLAN’lar uygulama katmanındaki yetkilendirmenin yerine geçmez. Erişilebilirliği azaltırlar; kimliği doğrulamazlar.

---

### 13) Ağ simülatörü (uçtan uca paket akışı + loglar)
![13](../../../assets/imported/thm-extending-your-network/M2-05-13.png)

Ne görüyorsun:
- Tamamlanmış oda görünümü ve bir ağ simülatörü arayüzü:
  - birden fazla bilgisayar, switch’ler, bir router,
  - seçilebilir paket türleri (TCP, handshake, UDP, ARP, ping),
  - adımları gösteren bir **ağ logu** (ör. ARP isteği/yanıtı, yönlendirme kararı vb.).

Bunun öğrettiği (asıl beceri):
- Tahmin etmeyi bırakıp akıl yürütmeye başlıyorsun:
  - Bir host’tan diğerine TCP verisi göndermek istiyorsak:
    1) gateway ile konuşmak için yerel L2 çözümlemesine (ARP) ihtiyacımız var,
    2) L3’te routing nereye iletileceğine karar verir,
    3) taşıma katmanı davranışı (handshake ya da UDP) olayların sırasını değiştirir.

Güvenlik açısı:
- Bu zihinsel model, engellenen trafiği tam olarak nasıl troubleshoot ettiğini anlatır:
  - Sorun ARP’de mi (L2), routing’de mi (L3), güvenlik duvarı/port’ta mı (L4), yoksa uygulama seviyesindeki politikada mı (L7)?
- Aynı zamanda segmentasyonun ve güvenlik duvarı kurallarının bir tehdit modelindeki etkisini de böyle anlarsın.

---

## Özet (yanımda götürdüklerim)
- **Port yönlendirme** maruziyeti artırır; bunu bilinçli bir risk kararı olarak ele alıyorum.
- **Güvenlik duvarları** politikayı uygular; kuralların stateless mi stateful mı olduğunu anlamak gerekir.
- **VPN’ler** aktarım sırasındaki trafiği korur ama güven sınırlarını da genişletir.
- **Router’lar** yönlendirir (L3), **switch’ler** iletir (L2), **VLAN’lar** mantıksal olarak bölümlere ayırır.
- Simülatör, gerçek ağ iletişiminin tek bir sihirli sıçrama değil, birbirine bağlı adımlardan oluşan bir zincir olduğunu pekiştiriyor.

---

- [TryHackMe odası](https://tryhackme.com/room/extendingyournetwork)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M2-05-Extending_Your_Network.md)
