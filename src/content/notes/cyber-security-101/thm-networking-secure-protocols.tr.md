---
title: "Ağların Güvenli Protokolleri"
description: "Bu ilk ekran görüntüsü temel güvenlik sorununu çok net açıklıyor: eski düz metin protokoller, yol üzerindeki (ya da promiscuous moddaki) herkesin kimlik bilgilerini ve mesaj içeriğini okumasına izin veriyordu."
---

## 1) TLS’in çıkış noktası: düz metin dinlemeden korumalı oturumlara
![01](../../../assets/imported/thm-networking-secure-protocols/M5-04-01.png)
Bu ilk ekran görüntüsü temel güvenlik sorununu çok net açıklıyor: eski düz metin protokoller, yol üzerindeki (ya da promiscuous moddaki) herkesin kimlik bilgilerini ve mesaj içeriğini okumasına izin veriyordu. Oda ardından TLS’i tarihsel bağlamına oturtuyor (önce SSL soyu, sonra modern TLS sürümleri) ve pratik güvenlik hedeflerini vurguluyor: **gizlilik** (trafik dışarıdakiler tarafından okunamaz) ve **bütünlük** (trafik fark edilmeden değiştirilemez). Bunu “güvenli varyantların” (HTTPS, SMTPS, POP3S, IMAPS) nasıl oluştuğunu göstererek gerçek protokollere de bağlıyor; böylece TLS’in yalnızca web’e özgü bir özellik değil, yeniden kullanılabilir bir güvenlik katmanı olduğu anlaşılıyor.

## 2) Sertifika güven modeli ve CA destekli kimlik doğrulama
![02](../../../assets/imported/thm-networking-secure-protocols/M5-04-02.png)
Bu ekran görüntüsü güvenin nasıl başlatıldığına odaklanıyor: sunucu operatörleri bir CSR oluşturuyor, bir CA bunu doğrulayıp imzalıyor ve istemciler bu imzayı sertifika depolarındaki güvenilir kök otoritelere karşı doğruluyor. Görseldeki sertifika yöneticisi, güven çapalarının uç noktalarda nerede durduğunu göstererek bu kavramı destekliyor. Metin önemli bir operasyonel ayrımı da yakalıyor: CA imzalı sertifikalar kimliği üçüncü taraf onayıyla kanıtlarken, kendinden imzalı sertifikalar herkese açık servisler için eşdeğer bir doğruluk sağlamıyor.

## 3) Paket yakalamalarında HTTP’nin görünürlüğü (şifreleme neden önemli)
![03](../../../assets/imported/thm-networking-secure-protocols/M5-04-03.png)
Burada oda TCP/80 üzerindeki normal HTTP davranışına geri dönüyor ve istek/yanıt içeriğinin paket araçlarında tamamen görünür olduğunu gösteriyor. Ekran görüntüsündeki okunabilir başlıklar ve sayfa içeriği, taşıma şifrelemesi olmadan hem meta verinin hem de payload’ın pasif izlemeye açık olduğunu kanıtlıyor. Bu aşama öğretici açıdan önemli, çünkü sonraki ekran görüntülerinde HTTPS davranışına geçmeden önce bir referans noktası oluşturuyor.

## 4) Paket zaman çizelgesinin dökümü: el sıkışma, uygulama verisi, kapanış
![04](../../../assets/imported/thm-networking-secure-protocols/M5-04-04.png)
Bu yakalama üç aşamaya ayrılarak işaretlenmiş: TCP el sıkışma paketleri, HTTP alışveriş paketleri ve bağlantı sonlandırma paketleri. Bu sıra, uygulama protokollerinin taşıma oturumlarının üzerinde taşındığını pekiştiriyor ve taşıma olaylarını uygulama olaylarından görsel olarak ayırmaya yardımcı oluyor. Bir hatanın nerede oluştuğunu ayıklaması gereken analistler için harika bir “zihinsel model” ekran görüntüsü: uygulama trafiği başlamadan önce mi, istek/yanıt sırasında mı, yoksa kapanış sırasında mı.

## 5) TLS üzerinden HTTP iş akışı (ne değişiyor, ne aynı kalıyor)
![05](../../../assets/imported/thm-networking-secure-protocols/M5-04-05.png)
Bu bölüm HTTP’den HTTPS’e katmanlı geçişi açıklıyor: önce yine TCP başlıyor, ardından TLS müzakeresi gerçekleşiyor, sonra HTTP anlamları şifreli kanalın içinde çalışıyor. Yakalamadaki etiketler bunun paket düzeyindeki sonucunu gösteriyor: kurulumdan sonra payload, port 443 üzerinde korumalı uygulama verisi olarak görünüyor. Ana kavram uyumluluk: uygulama protokolünün davranışı tanıdık kalıyor, ama taşıma güvenliği onu sararak dinlemeyi ve kurcalamayı engelliyor.

## 6) Şifreli stream görünümü ve “anlamsız karakter” etkisi
![06](../../../assets/imported/thm-networking-secure-protocols/M5-04-06.png)
Bu ekran görüntüsü, stream takip görünümlerinde şifrelemenin pratik sonucunu gösteriyor: baytlar orada, ama oturum anahtarları olmadan okunamıyor. İstemci/sunucu yönleri hâlâ gözlemlenebiliyor, ancak anlamlı içerik gizli. **Trafik görünürlüğü** ile **içerik görünürlüğü** arasındaki farkı temiz biçimde öğretiyor: analistler akış meta verisini hâlâ görebiliyor, ama hassas payload’ı düz metin olarak göremiyor.

## 7) Laboratuvar koşullarında anahtar materyaliyle TLS şifresini çözme
![07](../../../assets/imported/thm-networking-secure-protocols/M5-04-07.png)
Bu görsel kontrollü bir laboratuvar istisnasını tanıtıyor: oturum sırları analistin elindeyse, paket araçları HTTPS’in şifresini çözüp üst katman ayrıntılarını (örneğin `GET /login` gibi istek satırlarını) geri kazanabiliyor. Oda bunu TLS’in iddialarını zayıflatmak için değil, inceleme metodolojisini göstermek için kullanıyor. Kavram şu: şifreleme gerçek saldırgan ortamlarında güçlü, ama yetkili adli inceleme/test iş akışlarında key logging derinlemesine trafik incelemesini mümkün kılabiliyor.

## 8) Şifresi çözülmüş HTTP/2 stream’i ve doğrulanmış protokol sürekliliği
![08](../../../assets/imported/thm-networking-secure-protocols/M5-04-08.png)
Şifre çözme yapılandırıldıktan sonra ekran görüntüsü tam HTTP/2 başlıklarını ve cookie’leri yeniden gösteriyor; bu da uygulama anlamlarının TLS altında bozulmadan kaldığını kanıtlıyor. Eşlik eden sorular paket sayısı ve paket numarası ayrıntılarını soruyor; bu da genel kavramsal hatırlamadan çok yakalamaları kesin okuyabilmeyi test ediyor. Bu, operasyonel paket analizi disiplinini çalıştırıyor: iz verisindeki kanıt noktalarını tam olarak doğrulamak.

## 9) Güvenli posta protokollerinin eşlemesi ve varsayılan portlar
![09](../../../assets/imported/thm-networking-secure-protocols/M5-04-09.png)
Bu bölüm HTTPS derslerini e-posta protokollerine genelliyor; güvensiz varsayılanları (HTTP/SMTP/POP3/IMAP) TLS etkin güvenli varyantlarıyla (HTTPS/SMTPS/POP3S/IMAPS) ve portlarıyla karşılaştırıyor. İki tablolu format güçlü, çünkü güvenlik duvarı ve servis doğrulaması sırasında sık yaşanan karışıklıklardan kaçınmaya yardım ediyor. Ayrıca taşıma güvenliği kalıplarının servisler arasında tekrar ettiğini pekiştiriyor.

## 10) Güvenli uzaktan yönetim olarak SSH’ın temelleri
![10](../../../assets/imported/thm-networking-secure-protocols/M5-04-10.png)
SSH görevi, Telnet’in neden güvensiz olduğunu ve SSH’ın düz metin yönetim oturumlarını şifreli kanallar ve daha güçlü kimlik doğrulama seçenekleriyle nasıl değiştirdiğini açıklıyor. Ekran görüntüsü özellikle OpenSSH’a atıfta bulunuyor, pratik sözdizimini (`ssh user@host`) ekliyor ve X11 forwarding ile tünelleme yeteneklerinden bahsediyor. Bu “güvenli giriş yap”tan fazlası; SSH’ı uzaktan yönetim ve protokol yönlendirme için daha geniş bir güvenli operasyon araç seti olarak tanıtıyor.

## 11) SFTP ve FTPS karşılaştırması: iki güvenli dosya aktarım yolu
![11](../../../assets/imported/thm-networking-secure-protocols/M5-04-11.png)
Bu ekran görüntüsü güvenli dosya aktarım seçeneklerini net biçimde ayırıyor. **SFTP** SSH ekosisteminin bir parçası (genellikle port 22) ve SSH’ın güvenlik özelliklerini taşıyor; **FTPS** ise FTP + TLS (genellikle 990 ya da explicit TLS modlarıyla ilişkilendiriliyor) ve FTP’nin çift kanallı davranışını koruyor. Oda pratik kurulum sonuçlarını vurguluyor: protokol seçimi dağıtım karmaşıklığını, uyumluluğu ve güvenlik duvarı davranışını etkiliyor.

## 12) Şubeler arası güvenli taşıma için VPN mimarisi
![12](../../../assets/imported/thm-networking-secure-protocols/M5-04-12.png)
Diyagram, şube istemcilerinin VPN tünelleri üzerinden ana şubedeki sunucuya bağlandığı klasik bir hub-and-spoke modelini tanıtıyor. Aynı anda geçerli iki gerçeği vurguluyor: trafik genel internet yollarından geçebilir, ama tünelin içindeki kapsülleme ve şifreleme sayesinde gizlilik/bütünlük korunur. Bu, protokol güvenliğini coğrafi olarak dağınık işletmelerin bağlantı ihtiyaçlarına doğrudan bağlıyor.

## 13) İstemci düzeyinde VPN davranışı, yönlendirmeye etkisi ve konum etkileri
![13](../../../assets/imported/thm-networking-secure-protocols/M5-04-13.png)
Bu ekran görüntüsü VPN anlayışını topolojiden kullanıcı üzerindeki etkiye genişletiyor. Tünel yönlendirmesi aktif olduğunda internet isteklerinin VPN sunucusunun bulunduğu konumdan çıkabileceğini (örneğin bölgeye özgü içerik/dil değişiklikleri) açıklıyor ve her VPN kurulumunun varsayılan olarak full-tunnel olmadığı konusunda uyarıyor. Yerel yasalarla ilgili not da gerçek dağıtımlar ve test hijyeni açısından operasyonel olarak önemli.

## 14) VPN kontrol sorusu ve senaryo doğrulaması
![14](../../../assets/imported/thm-networking-secure-protocols/M5-04-14.png)
Buradaki soru bloğu, bir iş gereksinimini (“uzak ofis kullanıcıları ana şubenin kaynaklarına erişsin”) doğru güvenlik kontrolüyle (VPN) eşleştirebiliyor muyum diye doğruluyor. Yüzeyde basit görünse de komut ezberinden çok mimari muhakemeyi test ediyor: ağ segmentasyonu ve güvenli uzaktan erişilebilirlik için doğru teknolojiyi seçmek.

## 15) Wireshark’ta TLS şifre çözme laboratuvarının kurulumu (key-log iş akışı)
![15](../../../assets/imported/thm-networking-secure-protocols/M5-04-15.png)
Bu görev ekran görüntüsü somut bir analist iş akışı veriyor: şifreli trafiği yakala, oturum anahtar materyalini (`ssl-key.log`) Wireshark’ın protokol tercihlerine yükle, ardından inceleme için TLS’in şifresini çöz. Talimatlar tarayıcı key logging’ini, paket yakalama dosyalarını ve Wireshark yapılandırmasını tekrarlanabilir tek bir olay analizi yolunda birleştiriyor. Protokol teorisi ile uygulamalı ağ adli bilişimi arasında güçlü ve pratik bir köprü.

## 16) Şifresi çözülmüş trafikten son kimlik bilgisi kurtarma alıştırması
![16](../../../assets/imported/thm-networking-secure-protocols/M5-04-16.png)
Son ekran görüntüsü, şifresi çözülmüş uygulama içeriğini göstererek ve paketlerde bulunan gönderilmiş kimlik bilgilerini sorarak iş akışını tamamlıyor. Öğrenme çıktısı net: şifre çözme anahtarlarına yetkili erişim varsa, savunma tarafı sorun giderme veya olay müdahalesi için şifreli oturumlardan kritik kanıtları kurtarabiliyor. Oda gerçekçi bir analist becerisiyle kapanıyor: güvenli protokol farkındalığı artı kontrollü adli bilgi çıkarma.

---

- [TryHackMe odası](https://tryhackme.com/room/networkingsecureprotocols)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-04-Networking_Secure_Protocols.md)
