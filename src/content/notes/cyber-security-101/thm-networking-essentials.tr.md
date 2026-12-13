---
title: "Ağların Temelleri"
description: "Bu bölüm DHCP’nin gerçek ağlarda neden vazgeçilmez olduğunu açıklıyor: kullanıcılar ağlar arasında geçiş yapıyor ve her seferinde IP adresi, alt ağ maskesi, ağ geçidi ve DNS ayarlarını elle atamak hem pratik değil hem de hataya açık."
---

## 1) DHCP’nin amacı ve DORA yaşam döngüsü
![01](../../../assets/imported/thm-networking-essentials/M5-02-01.png)
Bu bölüm DHCP’nin gerçek ağlarda neden vazgeçilmez olduğunu açıklıyor: kullanıcılar ağlar arasında geçiş yapıyor ve her seferinde IP adresi, alt ağ maskesi, ağ geçidi ve DNS ayarlarını elle atamak hem pratik değil hem de hataya açık. Ekran görüntüsü ayrıca DORA iş akışını (Discover, Offer, Request, Acknowledge) öne çıkarıyor ve bir hostun kullanılabilir ağ ayarlarını UDP üzerinden bir DHCP sunucusuyla otomatik olarak nasıl müzakere ettiğini gösteriyor. Ana çıkarım şu: DHCP sadece “IP ataması” değil, hostun temel yapılandırmasının tamamının teslim edilmesi.

## 2) DHCP alışverişinin paket düzeyinde görünümü + soruların amacı
![02](../../../assets/imported/thm-networking-essentials/M5-02-02.png)
Burada oda, tshark/Wireshark çıktısıyla teoriden paket kanıtına geçiyor. Discovery/request aşamalarında istemcinin broadcast davranışını (`0.0.0.0 -> 255.255.255.255`), offer/ack aşamalarında ise sunucunun doğrudan yanıtlarını görebiliyoruz; bu da DORA’nın hat üzerinde tam olarak nasıl göründüğünü kanıtlıyor. Alttaki “Answer the questions” bloğu protokol okuryazarlığını test ediyor: DHCP kaç aşama kullanıyor, discovery’de hangi hedef IP kullanılıyor ve istemci bir lease almadan önce hangi kaynak IP’ye sahip.

## 3) ARP’nin frame bağlamı ve MAC çözümlemesi
![03](../../../assets/imported/thm-networking-essentials/M5-02-03.png)
Bu ekran görüntüsü, IP adreslerini zaten bildiğimiz halde ARP’ye neden ihtiyaç duyduğumuzu açıklıyor: Ethernet teslimatı, katman 2 frame başlığını oluşturmak için yine de hedef MAC adresini gerektiriyor. Odadaki paket dökümü IP-MAC eşlemesini doğrudan frame alanlarına (hedef MAC, kaynak MAC, EtherType) bağlıyor. Aynı alt ağdaki iletişimin, normal veri alışverişi başlamadan önce ARP çözümlemesine bağlı olduğunu vurguluyor.

## 4) ARP request/reply ayrıntıları + soruların amacı
![04](../../../assets/imported/thm-networking-essentials/M5-02-04.png)
Bu devam bölümü, ARP’yi doğrudan Ethernet frame’leri içinde taşınan (TCP/UDP değil) request/reply trafiği olarak ele alıyor. Paket ayrıntıları kimin sorduğunu, kimin yanıt verdiğini ve her iki yönde hangi MAC adreslerinin yer aldığını gösteriyor. Alttaki sorular bu adresleri paket kanıtından tam olarak okuyabiliyor muyum diye kontrol ediyor: ARP request’teki broadcast hedefi ve yakalamada görünen yanıtlayan/soran kimlikleri.

## 5) ICMP ile teşhis: ping temelleri
![05](../../../assets/imported/thm-networking-essentials/M5-02-05.png)
Bu görev ICMP’yi, başta `ping` olmak üzere yaygın teşhis araçlarının arkasındaki protokol ailesi olarak tanıtıyor. Vurgulanan paket ICMP Echo Request (Type 8) ve oda bunun erişilebilirliği doğruladığını ve RTT’yi ölçmeye yardımcı olduğunu açıklıyor. Bu operasyonel bir temel beceri: daha derin sorun gidermeye geçmeden önce hedefin ayakta olduğunu ve ICMP düzeyinde yanıt verdiğini doğrulamak.

## 6) ICMP echo reply metrikleri ve güvenilirlik yorumu
![06](../../../assets/imported/thm-networking-essentials/M5-02-06.png)
Ekran görüntüsü eşleşen ICMP Echo Reply’ı (Type 0) ve ardından komut satırındaki `ping -c 4` istatistiklerini gösteriyor. Bu bölüm başarıyı “yanıt verdi”nin ötesinde yorumlamayı öğretiyor: paket kaybı yüzdesi, min/ort/maks gecikme ve standart sapma bağlantının kalitesini ve kararlılığını ortaya koyuyor. Oda sadece protokol isimlerini değil, pratik sorun giderme muhakemesini de çalıştırıyor.

## 7) Traceroute’un işleyişi + soruların amacı
![07](../../../assets/imported/thm-networking-essentials/M5-02-07.png)
Bu kısım traceroute’u, TTL’in dolması ve aradaki router’lardan gelen ICMP Time Exceeded yanıtları üzerinden açıklıyor. Terminal çıktısı atlama atlama yol keşfini ve çalıştırmalar arasında değişebilen yönlendirme davranışını gösteriyor. Alttaki sorular, örneklerden somut değerleri çıkarabiliyor muyum diye doğruluyor; örneğin echo request’teki payload bayt sayısı ve traceroute’un oynadığı başlık alanı (TTL).

## 8) Birbirine bağlı ağlar arasında yönlendirme kavramı
![08](../../../assets/imported/thm-networking-essentials/M5-02-08.png)
Yönlendirme diyagramı internet ölçeğindeki mantığı basitleştirilmiş bir biçimde modelliyor: farklı ağlar birbirine bağlı ve router’lar her paketin bir sonraki adımda nereye gideceğine karar vermek zorunda. Ana fikir, uç noktaların birbirini doğrudan görmesi değil, yol kararlarıyla iletim. Bu, çok ağlı iletişimde yönlendirme protokollerinin ve topoloji bilgisinin neden gerekli olduğunu anlamanın temelini atıyor.

## 9) Yönlendirme protokollerinin karşılaştırması + soruların amacı
![09](../../../assets/imported/thm-networking-essentials/M5-02-09.png)
Bu ekran görüntüsü isimli yönlendirme protokollerini ve çalışma tarzlarını tanıtıyor: OSPF (link-state), EIGRP (Cisco’ya özel hibrit), BGP (domain’ler arası internet yönlendirmesi) ve RIP (hop sayısına dayalı). Amaç derin protokol ayarı değil, kavramsal düzeyde aşinalık. Soru bloğu protokol özelliklerini doğru eşleştirebiliyor muyum diye kontrol ediyor; özellikle EIGRP gibi üreticiye özel protokolleri tanıyabilmek.

## 10) NAT çeviri davranışı + soruların amacı
![10](../../../assets/imported/thm-networking-essentials/M5-02-10.png)
NAT bölümü, birçok özel iç tuple’ı (IP:port) dış genel tuple’lara eşleyerek adres tasarrufunu ve bağlantı takibini açıklıyor. Örnek çeviri tablosu, eşzamanlı oturumların port çevirisi sayesinde nasıl benzersiz kaldığını gösteriyor. Alttaki sorular pratik NAT muhakemesini test ediyor: bir iç host dışarıya hangi genel kimlikle görünüyor ve mevcut port alanına göre yaklaşık bağlantı kapasitesi ne.

## 11) Kapanış görevinin sentezi ve protokol özeti
![11](../../../assets/imported/thm-networking-essentials/M5-02-11.png)
Son ekran görüntüsü odanın bütünleşik görevinin tamamlandığını doğruluyor ve işlenen temel protokolleri (DHCP, ARP, ICMP, yönlendirme, NAT) özetliyor. Sağdaki görev paneli ve tamamlama penceresi, uçtan uca anlayışın sadece ezberlenmediğini, pratikte uygulandığını gösteriyor. Bu noktada modülün çıktısı net: paket düzeyindeki protokol davranışını gerçek sorun giderme ve ağ işletimi kararlarına bağlayabiliyorum.

---

- [TryHackMe odası](https://tryhackme.com/room/networkingessentials)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M5-02-Networking_Essentials.md)
