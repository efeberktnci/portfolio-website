---
title: "Windows Temelleri 3"
description: "Bu görev, Windows Update’i güvenlik yamaları, özellik güncellemeleri ve Microsoft ürün güncellemeleri için dağıtım kanalı olarak tanıtıyor."
---

## Yönetici Özeti
- Bu room, Windows’un yerleşik güvenlik yüzeylerinde rehberli bir tur; ana arayüz olarak Windows Update + Windows Security kullanılıyor.
- Ekran görüntüleri tanımları ezberlemekten çok neyi *kontrol etmen* gerektiğine (durum, anahtarlar, son tarama/güncelleme zamanı, profiller) odaklanıyor.
- Temel beceri: arayüzü dikkatle okumak ve her kontrolün/durumun gerçekte ne anlama geldiğini anlamak.

## Kanıtlar + Ekran Görüntüsü Tabanlı Analiz

### 1) Windows Update’e genel bakış (Patch Tuesday + nerede bulunur)
![01](../../../assets/imported/thm-windows-fundamentals-3/M3-03-01.png)

Bu görev **Windows Update**’i güvenlik yamaları, özellik güncellemeleri ve Microsoft ürün güncellemeleri için dağıtım kanalı olarak tanıtıyor. Metin “**her ayın 2. salısı**” döngüsüne (Patch Tuesday) dikkat çekiyor ve acil yamaların bu takvim dışında da yayınlanabileceğini netleştiriyor.

Ayrıca ayarın Windows Ayarları’nda nerede bulunduğunu (**Update & Security**) gösteriyor ve pratik bir ipucu veriyor: Windows Update’i `control /name Microsoft.WindowsUpdate` ile açmak.

### 2) Yönetilen güncelleme politikaları + “No updates available”
![02](../../../assets/imported/thm-windows-fundamentals-3/M3-03-02.png)

Burada Windows Update sayfasında iki önemli sinyal görüyoruz:
- **“Some settings are managed by your organization”** → güncelleme davranışı politika ile zorunlu kılınabilir (kurumsal ortamlarda yaygın).
- **“No updates available”** → bu VM şu anda yeni güncelleme çekemiyor (room metni, bağlı VM’in İnternet erişimi olmadığını belirtiyor), bu yüzden kendi kendine güncel kalacağına güvenemezsin.

Temel çıkarım şu: yama durumunu değerlendirirken hem **politikayı** (güncellemeleri kim kontrol ediyor) hem de **bağlantıyı** (cihaz güncelleme sunucularına gerçekten ulaşabiliyor mu) hesaba katmalısın.

### 3) “Restart required” ve yeniden başlatma planlama
![03](../../../assets/imported/thm-windows-fundamentals-3/M3-03-03.png)

Ekran görüntüsünün üstündeki room metni, bir **Restart required** durumunun nasıl göründüğünü ve yeniden başlatmayı yönetmek için hangi seçeneklerin olduğunu gösterdiğini açıkça söylüyor.

Windows Update panelinin kendisinden şunları görebiliyoruz:
- Kümülatif bir Windows 10 güncellemesi için **Restart required**, **Status: Pending restart** ile birlikte
- İki eylem: **Restart now** ve **Schedule the restart**
- Gerçek ortamlarda sıkça görülen ilgili kontroller/bağlantılar: **View optional updates**, **Pause updates for 7 days**, **Change active hours**, **View update history** ve **Advanced options**

Görevin sonunda room, bağlı VM’e yüklenen **tanım güncellemeleri (definition updates)** hakkında bir soru soruyor. Bu pratik bir alışkanlığı pekiştiriyor: güncellemelerden sonra sadece “güncelsiniz” başlığına bakma, gerçekte neyin (ve ne zaman) yüklendiğini **update history** üzerinden doğrula.

### 4) Windows Security giriş noktası (koruma alanları)
![04](../../../assets/imported/thm-windows-fundamentals-3/M3-03-04.png)

Bu görev **Windows Security**’yi cihazını ve verilerini koruyan araçları yönettiğin ana merkez olarak tanıtıyor. Ekran görüntüsü onu Ayarlar içinde gösteriyor ve ana **Protection areas**’ı vurguluyor:
- Virus & threat protection
- Firewall & network protection
- App & browser control
- Device security

Room, sonraki görevlerin bu alanlara kısaca değineceğini açıkça söylüyor; yani room’un geri kalanı esasen “bu panelleri oku, her durumun ne anlama geldiğini anla ve anahtarların nerede olduğunu bil” şeklinde ilerliyor.

### 5) Security at a glance + durum ikonlarının anlamı (yeşil/sarı/kırmızı)
![05](../../../assets/imported/thm-windows-fundamentals-3/M3-03-05.png)

Tek tek kategorilere girmeden önce bu ekran görüntüsü **durum ikonu renklerini** açıklıyor:
- **Yeşil**: yeterince korunuyor, önerilen eylem yok
- **Sarı**: gözden geçirmen gereken bir öneri var
- **Kırmızı**: acil müdahale gerekiyor

“Security at a glance” görünümünde “Virus & threat protection” altında zaten **kırmızı** bir gösterge görülebiliyor ve arayüzde bir **Turn on** butonu var; bu da bu makinede real-time protection’ın şu anda kapalı olduğu anlamına geliyor.

### 6) Koruma alanları listesi + ilk bilgi kontrolü sorusu
![06](../../../assets/imported/thm-windows-fundamentals-3/M3-03-06.png)

Bu ekran görüntüsü Windows Security koruma alanları listesini bu kez koyu arayüzde tekrar gösteriyor. Bu görünümde her öğe **“No actions needed”** gösteriyor ve sayfa ardından şunu söylüyor: sıradaki konu **Virus & threat protection**.

En altta kısa bir soru var: VM’indeki Security bölümünü kontrol ettiğinde hangi alan acil müdahale gerektiriyor? Bu, gözünü **kırmızı/sarı** durumu fark edip hangi kategorinin eylem gerektirdiğini belirlemeye alıştırmak için tasarlanmış.

### 7) Virus & threat protection: “Current threats” görünümü (quick scan, son tarama detayları)
![07](../../../assets/imported/thm-windows-fundamentals-3/M3-03-07.png)

Bu sayfa özellikle Virus & threat protection’ın **Current threats** kısmı. Ekran görüntüsü şunları gösteriyor:
- “No current threats”
- **Son tarama zamanı** (quick scan zaman damgası)
- Kaç tehdit bulunduğu, taramanın ne kadar sürdüğü ve kaç dosyanın tarandığı

Aşağıda room, **Quick scan**, **Full scan** ve **Custom scan** arasındaki farkı açıklıyor ve **Threat history**’yi (karantinaya alınan ve izin verilen tehditler) tanıtıyor. Pratik zihniyet şu: “yeşil”e körü körüne güvenme, *neyin ne zaman tarandığını* doğrula.

### 8) Virus & threat protection ayarları, güncellemeler ve fidye yazılımı koruması (her anahtar ne anlama geliyor)
![08](../../../assets/imported/thm-windows-fundamentals-3/M3-03-08.png)

Bu ekran görüntüsü “Current threats”ten **ayarlar + bakım** kısmına geçiyor:
- **Real-time protection kapalı** (bir “Turn on” butonu ile).
- **Protection updates**, tanımların güncel olduğunu ve **son güncelleme** zamanını gösteriyor.
- **Ransomware protection** “No action needed” olarak görünüyor.

Aşağıdaki metin tanıman gereken belirli kontrolleri listeliyor:
- **Real-time protection** (zararlı yazılımı çalışma anında aktif olarak engeller)
- **Cloud-delivered protection** (istihbarata dayalı daha hızlı tespit)
- **Automatic sample submission**
- **Controlled folder access** (fidye yazılımına karşı sıkılaştırma)
- **Exclusions** (neyin taranmayacağı; güçlü ama kötüye kullanılırsa riskli)
- **Notifications**

En alttaki uyarı asıl güvenlik dersi: istisnalar veya devre dışı bırakılmış real-time protection, arayüzün geri kalanı “genel olarak iyi” görünse bile kör noktalar yaratabilir.

### 9) Sağ tık menüsünden “Scan with Microsoft Defender” + neyin kapalı olduğuna dair soru
![09](../../../assets/imported/thm-windows-fundamentals-3/M3-03-09.png)

Bu görsel operasyonel bir ipucu ekliyor: bir dosyaya/klasöre sağ tıklayıp isteğe bağlı tarama çalıştırabilirsin (“**Scan with Microsoft Defender…**”).

Ayrıca lab VM’inde real-time protection’ın neden kapalı olabileceğini (performans + İnternet olmadığı için sınırlı maruziyet) belirtirken, kişisel bir makinede korumayı açık ve güncel tutman gerektiğini hatırlatıyor.

En alttaki soru (tam olarak neyin kapalı olduğu), sadece “Defender” demek yerine devre dışı bırakılmış kontrolü tam olarak belirlemen gerektiğini pekiştirmek için var.

### 10) Firewall & network protection: domain/private/public profilleri
![10](../../../assets/imported/thm-windows-fundamentals-3/M3-03-10.png)

Bu görev Windows güvenlik duvarı profillerini tanıtıyor:
- **Domain network**
- **Private network (active)**
- **Public network**

Metin, aynı host’un hangi profilin aktif olduğuna göre neden farklı davranabileceğini açıklıyor (ör. halka açık Wi‑Fi ile bilinen özel bir ağ). Bu, sonraki sıkılaştırma kararlarının temeli: halka açık bağlamlarda daha katı gelen trafik kuralları uygularsın.

### 11) Private network güvenlik duvarı anahtarı + “Allowed apps” listesi (profil bazlı maruziyet)
![11](../../../assets/imported/thm-windows-fundamentals-3/M3-03-11.png)

Bu ekran görüntüsü, güvenlik duvarının **On** olduğu ve **tüm gelen bağlantıları engelleme** (izin verilen uygulamalar dahil) seçeneğinin bulunduğu bir **Private network** güvenlik duvarı sayfasını gösteriyor.

Altındaki “Allowed apps” Denetim Masası görünümü uygulamaları ve bunların **Private** ve/veya **Public** ağlarda izinli olup olmadığını listeliyor. Bu önemli, çünkü “bir uygulama çalışıyor” çoğu zaman “güvenlik duvarı ona bir yerde izin veriyor” demek ve bunun *nerede* olduğunu doğrulaman gerekir.

### 12) Gelişmiş güvenlik duvarı konsolu (`WF.msc`) + halka açık Wi‑Fi’de doğru profili seçme
![12](../../../assets/imported/thm-windows-fundamentals-3/M3-03-12.png)

Burada room, daha detaylı yönetim konsolu olan **Windows Defender Firewall with Advanced Security**’ye geçiyor (gelen kurallar, giden kurallar, bağlantı güvenliği kuralları, izleme).

Havalimanı Wi‑Fi’si hakkındaki alt soru gerçek dünyadan bir alışkanlığı eğitiyor: güvenilmeyen bir ağa bağlandığında Windows onu **Public profile** olarak ele almalı ve güvenlik duvarı davranışın bu risk seviyesine uymalı.

### 13) App & browser control: SmartScreen (block/warn/off) + “Windows protected your PC”
![13](../../../assets/imported/thm-windows-fundamentals-3/M3-03-13.png)

Bu bölüm Microsoft Defender **SmartScreen** ve tarayıcı/uygulama itibar kontrolleriyle ilgili:
- Arayüz üç mod gösteriyor: **Block**, **Warn** veya **Off**.
- “Windows protected your PC” iletişim kutusu tanıdık bir SmartScreen deneyimi: Windows tanınmayan bir uygulamanın başlamasını engelliyor ve kullanıcıyı bilinçli bir karar vermeye zorluyor.

Pratik çıkarım: antivirüs bir şeyi kaçırsa bile SmartScreen riskli indirmelere ve bilinmeyen çalıştırılabilir dosyalara ek bir sürtünme katmanı ekleyebilir.

### 14) Exploit protection (CFG, DEP, ASLR) ve varsayılanların neden önemli olduğu
![14](../../../assets/imported/thm-windows-fundamentals-3/M3-03-14.png)

Bu ekran görüntüsü **Exploit protection** ayarlar sayfası ve sistem seviyesindeki şu önlemleri listeliyor:
- **Control flow guard (CFG)**
- **Data Execution Prevention (DEP)**
- **Mandatory ASLR** ve **Bottom‑up ASLR**

Room, emin değilsen bunları değiştirmemen konusunda uyarıyor; çünkü bunlar temel önlemler ve yanlış yapılandırma uyumluluk sorunlarına yol açabilir.

### 15) Device security: Core isolation, Memory integrity ve Security processor
![15](../../../assets/imported/thm-windows-fundamentals-3/M3-03-15.png)

Bu görev **Device security** özelliklerine odaklanıyor:
- **Core isolation** (sanallaştırma tabanlı güvenlik)
- **Memory integrity** (örnekte Off olarak görünüyor)

Ayrıca ek güvenlik garantilerini (ör. güvenli anahtar saklama ve attestation) destekleyen donanım tabanlı bir bileşen olarak **Security processor (TPM)**’i tanıtıyor.

### 16) TPM detayları: özellikler, durum ve TPM’in ne için kullanıldığı
![16](../../../assets/imported/thm-windows-fundamentals-3/M3-03-16.png)

“Security processor details” paneli somut TPM meta verilerini (üretici, spesifikasyon sürümü vb.) ve **Attestation: Ready** ile **Storage: Ready** gibi durum göstergelerini gösteriyor.

Aşağıdaki metin TPM’i kriptografik işlemleri gerçekleştirmek ve kurcalamaya direnmek için tasarlanmış **donanım tabanlı bir güvenlik modülü** olarak açıklıyor; BitLocker gibi özellikler ve modern platform güveni için önemli olmasının nedeni de bu.

### 17) BitLocker’a genel bakış ve “TPM yok” durumunda çıkarılabilir sürücü gereksinimi
![17](../../../assets/imported/thm-windows-fundamentals-3/M3-03-17.png)

Bu görev **BitLocker Drive Encryption**’ı açıklıyor ve onu açıkça şunlara bağlıyor:
- Cihaz kaybolduğunda/çalındığında ya da usulüne uygun şekilde hizmet dışı bırakılmadığında verileri korumak
- Daha güçlü koruma için en iyi şekilde bir **TPM (v1.2 veya üstü)** ile çalışmak

Ayrıca lab VM’inde BitLocker bulunmadığını belirtiyor. **TPM olmayan** sistemler için çıkarılabilir sürücü hakkındaki soru, donanım tabanlı güven mevcut olmadığında başlangıç anahtarını / kurtarma materyalini harici olarak saklama kavramına işaret ediyor.

### 18) Volume Shadow Copy Service (VSS): nedir ve nereden yönetilir
![18](../../../assets/imported/thm-windows-fundamentals-3/M3-03-18.png)

Bu ekran görüntüsü **Volume Shadow Copy Service (VSS)**’i tanıtıyor; yedeklemeler ve geri yükleme noktaları için kullanılan Windows anlık görüntü/geri yükleme mekanizması. Metin VSS’in neleri mümkün kıldığını listeliyor:
- Geri yükleme noktası oluşturmak
- Sistem geri yüklemesi yapmak
- Geri yükleme ayarlarını yapılandırmak
- Geri yükleme noktalarını silmek

Arayüz, sürücünün sağ tık menüsündeki “**Configure Shadow Copies…**” seçeneğini gösteriyor; belirli bir birimin yapılandırmasına bu şekilde erişiliyor.

### 19) Shadow Copies yapılandırma penceresi + VSS özet sorusu
![19](../../../assets/imported/thm-windows-fundamentals-3/M3-03-19.png)

Shadow Copies penceresi birimleri (`C:` dahil) ve shadow copy’leri **Enable/Disable** etme imkânını, ayrıca **Create Now** / **Delete Now** gibi eylemleri (kullanılabilirlik duruma bağlı) gösteriyor.

Son soru (“What is VSS?”) kısa bir özet: VSS, verilerin yedeklenebilmesi veya geri yüklenebilmesi için tutarlı anlık görüntüleri koordine eden Windows servisi.

## Önemli Çıkarımlar
- Windows Fundamentals 3, *Windows’un yerleşik güvenlik arayüzünü dikkatle okumakla* ilgili (güncellemeler, koruma durumu, profiller, anahtarlar ve zaman damgaları).
- Room “varsayma” mesajını sürekli pekiştiriyor; durumu ilgili panelden doğrula (Update history, Current threats, güvenlik duvarı profili vb.).
- Gösterilen kontrollerin çoğu varsayılan Windows özellikleri; nerede olduklarını ve durumlarının ne anlama geldiğini bilmek asıl kazanım.

---

- [TryHackMe room’u](https://tryhackme.com/room/windowsfundamentals3xzx)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M3-03-Windows_Fundamentals_3.md)
