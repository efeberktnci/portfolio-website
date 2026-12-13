---
title: "Windows Güvenlik Duvarı günlükleri ve Wazuh ile bir Nmap keşif taramasını tespit etmek"
description: "Bu vaka çalışması, Kali saldırgan sanal makinesinden Windows 10 kurbanına Nmap ile yapılan kontrollü bir keşif işlemini belgeliyor."
---

## Yönetici Özeti

Bu vaka çalışması, Kali saldırgan sanal makinesinden Windows 10 kurbanına Nmap ile yapılan kontrollü bir keşif işlemini belgeliyor. Asıl hedef basit bir host ve servis keşfiydi; ancak daha değerli sonuç tespit mühendisliği oldu: varsayılan Wazuh ve Sysmon görünürlüğü, gelen tarama etkinliği için saldırgandan savunucuya uzanan temiz bir hikâye sunmadı. Bu yüzden Windows Güvenlik Duvarı günlüğü açıldı ve Wazuh’a entegre edilerek ilişkilendirilmiş bir `PORT SCAN DETECTED` alarmı (`rule.id:100101`) üretildi.

Son senaryo artık portfolyo iş akışının tamamını gösteriyor:

- Kali’den saldırgan tarafı çalıştırma
- Windows Güvenlik Duvarı günlüğünde kurban tarafı kanıt
- Wazuh Threat Hunting’de savunucu tarafı ilişkilendirme ve inceleme

## Teknik Lider Notları

Bu vaka çalışması bilinçli olarak yalnızca bir saldırı anlatımı değil, bir tespit mühendisliği çalışması olarak kurgulandı. Senaryonun değeri, mühendislik döngüsünün tamamını yakalamasında:

- zayıf bir varsayılan görünürlük örüntüsünü tespit etmek,
- daha iyi bir kanıt kaynağı seçmek,
- ayrıştırma ve ilişkilendirme davranışını doğrulamak,
- nihai analist hikâyesi için yalnızca saldırgana atfedilen kanıtı korumak.

Temel bir ev laboratuvarı gösterimiyle profesyonel bir SOC vaka çalışması arasındaki fark budur.

## Senaryo Sonucu

| Alan | Sonuç |
|---|---|
| Saldırının çalıştırılması | Başarılı |
| Kurban tarafı kanıt | `pfirewall.log` içinde doğrulandı |
| Wazuh’a alım | Doğrulandı |
| Özel tespit | Doğrulandı |
| MITRE eşleştirmesi | Doğrulandı |
| Olay raporu kalitesi | Yayına hazır |

## Amaç

Kali’den Windows kurbanına karşı kontrollü bir TCP keşif işlemi yapmak ve etkinliğin şu şekilde ele alınıp alınamayacağını doğrulamak:

1. tekrarlanabilir biçimde çalıştırılması,
2. hedef host üzerinde gözlemlenmesi,
3. savunucunun kullanabileceği bir Wazuh alarmına dönüştürülmesi.

## Laboratuvar Kapsamı

| Rol | Host | Adres |
|---|---|---|
| Saldırgan | Kali Linux | `192.168.56.10` |
| Kurban | Windows 10 | `192.168.56.103` |
| SIEM | Wazuh | `192.168.56.105` |

## Senaryonun Hikâyesi

İlk keşif denemeleri ev laboratuvarlarında sık görülen bir sorunu ortaya koydu: saldırgan etkinliği Kali’de görünüyordu ama savunma hikâyesi zayıftı. Sysmon bu özel kullanım durumu için gelen taramaya dair temiz bir anlatı sunmadı ve varsayılan Wazuh kuralları Nmap sondaları için portfolyo kalitesinde bir tespit üretmedi.

Bu görünürlük açığını kapatmak için Windows Güvenlik Duvarı’nın düşürülen bağlantıları günlüğe yazması sağlandı, güvenlik duvarı günlüğü Wazuh ajanına kaynak olarak eklendi ve aynı kaynak IP’den kısa bir zaman aralığında tekrarlanan düşürülmüş bağlantıları tespit eden yerel bir Wazuh ilişkilendirme kuralı yazıldı.

Bu, senaryoyu "Nmap çalıştı"dan çok daha güçlü bir SOC hikâyesine dönüştürdü:

- Kali, yaygın Windows maruziyet portlarına karşı servis keşfi denedi
- Windows, gelen TCP bağlantı denemelerinin tekrar tekrar düşürüldüğünü kaydetti
- Wazuh, bu düşürülen bağlantıları yüksek güvenilirlikli bir keşif alarmına dönüştürdü

## Saldırının Çalıştırılması

Yayımlanan son keşif komutu şuydu:

```bash
nmap -Pn -sT -p 135,139,445,3389,22 192.168.56.103
```

Bu komutun seçilme nedeni:

- `-Pn` host keşfindeki belirsizliği önler ve hedefi çevrimiçi kabul eder
- `-sT` kurban tarafında net güvenlik duvarı telemetrisi oluşturan bir TCP connect taraması kullanır
- port seti küçük, açıklanabilir ve Windows servis maruziyetiyle ilgilidir

Saldırgan tarafında gözlemlenen sonuç:

- hedef ayaktaydı
- seçilen tüm portlar filtrelenmişti
- saldırgana hiçbir servis maruziyeti dönmedi

Bu sonuç operasyonel olarak gerçekçi: keşif, saldırgan açısından başarısız olurken bile güçlü savunma kanıtları üretebilir.

## Tespit Mühendisliği Özeti

### Görünürlük Açığı

Varsayılan uç nokta ve SIEM telemetrisi, vaka çalışmasına uygun, doğrudan atfedilebilir temiz bir gelen tarama alarmı üretmedi. Bu bir başarısızlık değil, önemli bir bulgu: pek çok SOC laboratuvarı, erken aşama ağ keşfi için tek başına host telemetrisinin yeterli olmadığını fark eder.

### Uygulanan İyileştirme

Şu değişiklikler yapıldı:

- düşürülen ve izin verilen bağlantılar için Windows Güvenlik Duvarı günlüğü açıldı
- `C:\Windows\System32\LogFiles\Firewall\pfirewall.log` Windows Wazuh ajanının yapılandırmasına eklendi
- Windows Güvenlik Duvarı günlük satırları için yerel bir decoder oluşturuldu
- tekrarlanan güvenlik duvarı düşürme olaylarını bir keşif alarmına yükselten yerel bir ilişkilendirme kuralı oluşturuldu

### Son Tespit Mantığı

İlgilenilen son Wazuh alarmı:

- `rule.id:100101`
- açıklama: `PORT SCAN DETECTED: Multiple dropped firewall connections from <srcip> - Possible Nmap scan`

Bu kural, yerleşik güvenlik duvarı düşürme kuralı `4101`’in kısa bir zaman diliminde kaynak IP’ye göre gruplanan tekrarlı eşleşmeleri üzerine kuruludur.

## Tespit Akışı

```text
Kali Nmap keşfi
  -> Windows Güvenlik Duvarı gelen sondaları engeller
  -> pfirewall.log tekrarlanan DROP kayıtları tutar
  -> Wazuh ajanı güvenlik duvarı günlüğünü toplar
  -> yerel decoder güvenlik duvarı alanlarını ayrıştırır
  -> yerleşik 4101 kuralı düşürme olaylarıyla eşleşir
  -> yerel 100101 kuralı tekrarlanan düşürmeleri kaynak IP’ye göre ilişkilendirir
  -> analist saldırgana atfedilen Wazuh olayını doğrular
```

## Tespit Mantığının Özeti

| Katman | Uygulama | Amaç |
|---|---|---|
| Telemetri kaynağı | `C:\Windows\System32\LogFiles\Firewall\pfirewall.log` | Engellenen gelen sondaların host tarafı kanıtını korur |
| Decoder | `windows-firewall` | Kaynak IP, hedef IP, port, protokol ve işlemi çıkarır |
| Temel kural | `4101` | Tekil Windows Güvenlik Duvarı düşürme olaylarını tanımlar |
| İlişkilendirme kuralı | `100101` | Tekrarlanan düşürmeleri keşif tespitine yükseltir |
| İlişkilendirme eşiği | `5 olay / 30 saniye / aynı kaynak IP` | Tekrarlanan sondaları analist için anlamlı bir alarma dönüştürür |

## Kanıt Galerisi

### 01 - Saldırı komutu

![Saldırı komutu](../../assets/imported/kill-chain-phase-1-recon-detection/01-attack-command-nmap-recon.png)

Kali’den Windows kurbanına karşı çalıştırılan Nmap komutunu birebir gösteriyor.

### 02 - Saldırı sonucu

![Saldırı sonucu](../../assets/imported/kill-chain-phase-1-recon-detection/02-attack-result-nmap-recon.png)

Windows kurbanının çevrimiçi yanıt verdiğini, seçilen portların ise filtreli kaldığını gösteriyor.

### 03 - Uç nokta günlüğü açıldı

![Güvenlik duvarı günlüğü açıldı](../../assets/imported/kill-chain-phase-1-recon-detection/03-endpoint-firewall-logging-enabled.png)

Son çalıştırmadan önce düşürülen bağlantılar için Windows Güvenlik Duvarı günlüğünün tüm profillerde açıldığını doğruluyor.

### 04 - Uç nokta kanıtı

![Güvenlik duvarı düşürme kanıtı](../../assets/imported/kill-chain-phase-1-recon-detection/04-endpoint-firewall-drop-evidence.png)

Taranan portlar için kurbanın güvenlik duvarı günlüğündeki tekrarlanan `DROP TCP 192.168.56.10 192.168.56.103` kayıtlarını gösteriyor.

### 05 - Wazuh alarm listesi

![Wazuh alarm listesi](../../assets/imported/kill-chain-phase-1-recon-detection/05-wazuh-alert-list-port-scan-detected.png)

`rule.id:100101` tarafından döndürülen ilişkilendirilmiş `PORT SCAN DETECTED` olaylarını gösteriyor.

### 06 - Wazuh olay ayrıntıları

![Wazuh olay ayrıntıları](../../assets/imported/kill-chain-phase-1-recon-detection/06-wazuh-event-details-port-scan-detected.png)

Saldırgan IP’sini (`192.168.56.10`), kurban IP’sini (`192.168.56.103`), hedef portu (`135`), kanıtın kaynağını (`pfirewall.log`) ve önceki düşürülmüş olaylardan gelen ilişkilendirme bağlamını gösteriyor.

### 07 - Analist sorgu bağlamı

![Analist sorgu bağlamı](../../assets/imported/kill-chain-phase-1-recon-detection/07-analyst-query-port-scan-rule-100101.png)

Threat Hunting’deki `rule.id:100101` sorgusunu gösteriyor ve analistin ilgisiz arka plan gürültüsü yerine saldırgana atfedilen olay örneğini seçmesi gerektiğini vurguluyor.

## İnceleme Bulguları

### Saldırgan Bakış Açısı

- Keşif hedefe başarıyla ulaştı.
- Kurban seçilen portları açığa çıkarmadı.
- Tarama yine de incelenip tespit edilecek kadar sinyal üretti.

### Saldırganın Öğrendikleri

- hedef host ayaktaydı,
- hedeflenen servisler açıkça maruz kalmak yerine filtrelenmişti,
- bir ağ kontrolü sondaları aktif olarak engelliyordu,
- daha derin servis keşfi farklı bir yaklaşım veya sonraki aşama teknikler gerektirecekti.

### Kurban Bakış Açısı

- Windows Güvenlik Duvarı, `192.168.56.10` adresinden gelen tekrarlı TCP düşürmelerini kaydetti.
- Düşürülen bağlantı örüntüsü, saldırganın yokladığı portların tamamını kapsıyordu.
- Host, maruziyeti önlerken kanıtı da korudu.

### Savunucu Bakış Açısı

- Wazuh, kurbanın güvenlik duvarı günlüğünü başarıyla aldı.
- Yerel decoder kaynak IP, hedef IP, portlar, işlem ve protokolü ayrıştırdı.
- İlişkilendirme kuralı tekrarlanan güvenlik duvarı düşürmelerini seviye 10 bir alarma yükseltti.
- Ortamda `192.168.56.1` kaynaklı arka plan gürültüsü vardı; bu nedenle analistin saldırgan IP’sini doğrulaması gerekiyordu.

## MITRE ATT&CK Eşleştirmesi

| Taktik | Teknik | ID | Gerekçe |
|---|---|---|---|
| Discovery | Network Service Discovery | T1046 | Saldırgan, hedefin maruziyetini belirlemek için yaygın Windows servis portlarını yokladı. |

## Cyber Kill Chain Eşleştirmesi

| Aşama | Gerekçe |
|---|---|
| Keşif (Reconnaissance) | Saldırgan, açık servislere erişilip erişilemediğini öğrenmek için istismar öncesi hedef keşfi yaptı. |

## Tespit Değerlendirmesi

| Soru | Değerlendirme |
|---|---|
| Saldırı çalıştı mı? | Evet |
| Kurban bunu kaydetti mi? | Evet |
| Wazuh varsayılan olarak alarm üretti mi? | Hayır |
| Görünürlük açığı kapatıldı mı? | Evet; Windows Güvenlik Duvarı günlüğünün alınması ve yerel kural ilişkilendirmesiyle |
| Sonuç portfolyo kalitesinde mi? | Evet |

## Çıkarılan Dersler

1. Telemetri zinciri güçlüyse, saldırgan açısından başarısız bir sonuç bile başarılı bir SOC vaka çalışması olabilir.
2. Keşif çoğu zaman ağa yakın kanıt kaynakları gerektirir; varsayılan uç nokta telemetrisi yetersiz kalabilir.
3. Laboratuvardaki arka plan gürültüsü aynı ilişkilendirme kuralını tetikleyebilir; bu yüzden inceleme sırasında kaynak IP doğrulaması önemlidir.
4. Tespit mühendisliği hikâyenin bir parçasıdır, utanılacak bir geçici çözüm değil; görünürlük açığını belgelemek projeyi güçlendirir.

## Bu Senaryo Portfolyoyu Neden Güçlendiriyor

Bu senaryo artık araç kullanımından fazlasını gösteriyor:

- kontrollü saldırgan emülasyonu,
- kurban tarafında kanıtın korunması,
- SIEM’e alımın doğrulanması,
- özel tespit mühendisliği,
- gürültülü arka plan koşullarında analist incelemesi,
- standartlara dayalı ATT&CK ve Kill Chain eşleştirmesi.

Bu kombinasyon, basit bir "Nmap çalıştırdım, alarm geldi" anlatımından çok daha gerçek SOC mühendisliği işine yakın.

## Sonraki Senaryoya Hazırlık

Bu senaryo, sonraki aşamalar için tekrarlanabilir yapıyı kuruyor:

- kontrollü saldırı çalıştırma
- kurban tarafında kanıt toplama
- SIEM tarafında tespit doğrulaması
- analist incelemesi ve yazılı değerlendirme

3. aşama artık, kanıtlanmış çok daha güçlü bir kanıt standardıyla kontrollü çalıştırma (execution) etkinliğine geçebilir.
