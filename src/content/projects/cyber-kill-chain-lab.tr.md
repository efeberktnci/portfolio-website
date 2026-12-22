---
title: "Cyber Kill Chain SOC laboratuvarı"
description: "Cyber Kill Chain’i aşama aşama izleyen yalıtılmış bir SOC laboratuvarı: Kali’den kontrollü saldırı, Sysmon ve Windows telemetrisi, Wazuh ile tespit, analist incelemesi ve resmî bir olay raporu."
coverAlt: "Özel 100101 kuralının port taramasını bildirdiği Wazuh olay listesi"
screenshots:
  - alt: "Wazuh panelinde aktif görünen Windows ajanı"
    caption: "E-001 · Windows ajanı Wazuh’a kayıtlı ve aktif"
  - alt: "Wazuh sunucusunun ağ arayüzleri ve yönlendirmesi"
    caption: "E-002 · Wazuh sunucusunun iki ağ arayüzü"
  - alt: "Wazuh sunucusunun sürümü ve saat ayarı"
    caption: "E-003 · Wazuh sunucusunun sürümü ve saat eşitlemesi"
  - alt: "Wazuh içinde aranabilen Sysmon Event ID 1 kaydı"
    caption: "E-004 · Sysmon Event ID 1 Wazuh’a ulaşıyor"
  - alt: "Windows makinesinin ağ yapılandırması"
    caption: "E-005 · Windows makinesinin ağ ayarları"
  - alt: "Windows sürümü ve saat ayarı"
    caption: "E-006 · Windows sürümü ve saat dilimi"
  - alt: "Çalışan Sysmon64 servisi"
    caption: "E-007 · Sysmon servisi çalışıyor ve otomatik başlıyor"
  - alt: "Olay Görüntüleyicisi’nde Sysmon Event ID 1"
    caption: "E-008 · Sysmon olayı Windows tarafında"
  - alt: "Kali’den Windows’a ve Wazuh’a başarılı ping"
    caption: "E-009 · Kali diğer iki makineye ulaşıyor"
  - alt: "Kali sürümü ve saat ayarı"
    caption: "E-010 · Kali sürümü ve saat eşitlemesi"
---

## Nedir

Evde kurduğum, iki tarafı da oynadığım bir SOC laboratuvarı. Kontrollü bir saldırı adımı çalıştırıyorum, Wazuh’ta tespit ediyorum, inceliyorum ve olay raporunu yazıyorum. Her senaryo saldırıyı; kurbandaki izlere, SIEM alarmına, analist incelemesine ve MITRE ATT&CK eşlemesine bağlıyor.

| Alan | Durum | Not |
|---|---|---|
| Proje temeli | Bitti | Standartlar, şablonlar ve belge düzeni hazır |
| Laboratuvar kurulumu | Bitti | Ajan, ağ yolları, Sysmon ve Wazuh doğrulandı |
| Saldırı senaryoları | 9 aşamadan 1’i bitti | 1. aşama yayında, 2–9 planlandı |
| Kanıt yönetimi | Bitti | Ekran görüntüleri adlandırma kuralı ve SHA-256 envanteriyle saklanıyor |

## Amaçlar

- Tekrarlanabilir bir SOC inceleme akışı kurmak.
- Windows, Sysmon ve Wazuh verisiyle tespit geliştirmek ve doğrulamak.
- Kanıtı savunulabilir şekilde saklamak, analistin nasıl düşündüğünü yazmak.
- Görünmeyen noktaları bulup bunları yeni tespitlere çevirmek.

## Laboratuvar

| Rol | Sistem | Laboratuvar adresi | Görevi |
|---|---|---|---|
| Saldırgan | Kali Linux 2026.2 | `192.168.56.10` | Kontrollü saldırı |
| Kurban | Windows 10 Pro, Sysmon ve Wazuh ajanı | `192.168.56.103` | Saldırıya uğrar ve kaydeder |
| SIEM | Ubuntu 24.04, Wazuh | `192.168.56.105` | Toplama, alarm ve inceleme |

Makineler VirtualBox’ta çalışıyor ve her birinin iki ağı var:

- **NAT:** yalnızca internet, güncelleme ve paket kurulumu için.
- **Host-only:** saldırı ve izleme trafiği için. Laboratuvar bu sayede dışarıya kapalı kalıyor.

### Verinin yolu

```text
Kali Linux
    | izinli saldırı
    v
Windows 10 (Windows olay günlüğü + Sysmon)
    | Wazuh ajanı, şifreli bağlantı
    v
Wazuh Manager -> Wazuh Indexer -> Wazuh Dashboard
                                        |
                                        v
                                 Analist incelemesi
```

## Saldırıdan önce: temel kurulum

Çalışmayan bir laboratuvarda alarm çıkmaması hiçbir şey kanıtlamaz. Bu yüzden önce bütün zinciri doğruladım:

- Windows makinesi Wazuh’a kayıtlı ve ajanı aktif (`v4.14.6`).
- Sysmon64 kurulu, otomatik başlıyor ve çalışıyor.
- Sysmon’un ürettiği olaylar Windows’ta görüldü: işlem başlatma (1), dosya oluşturma (11) ve DNS sorgusu (22).
- Event ID 1, Wazuh’ta aranabiliyor.
- Kali, host-only ağdan hem Windows’a hem Wazuh’a ulaşıyor.
- Üç makinenin saati aynı. Zaman çizelgesi çıkarmak için bu şart.

Bu kontrollerin on ekran görüntüsü sayfanın sonunda; SHA-256 özetleri [depoda](https://github.com/efeberktnci/cyber-kill-chain-lab/blob/main/docs/lab-baseline-evidence.md).

## 1. aşama: Keşif

**Soru:** Kali’den yapılan bir Nmap taraması Windows’ta iz bırakıyor mu ve Wazuh bunu alarma çevirebiliyor mu?

### Saldırı

```bash
nmap -Pn -sT -p 135,139,445,3389,22 192.168.56.103
```

- `-Pn`, hedefi açık kabul edip doğrudan taramaya geçiyor.
- `-sT`, güvenlik duvarında net iz bırakan tam TCP bağlantısı deniyor.
- Portlar az ve Windows’ta anlamlı: RPC, NetBIOS, SMB, Uzak Masaüstü ve SSH.

![Kali terminalinde çalıştırılan Nmap komutu](../../assets/imported/kill-chain-phase-1-recon-detection/01-attack-command-nmap-recon.png)

Nmap hedefi açık gördü ama beş portun hepsi filtreliydi. Saldırgan bir servis bulamadı.

![Nmap sonucu: beş port da filtreli](../../assets/imported/kill-chain-phase-1-recon-detection/02-attack-result-nmap-recon.png)

### Sorun: alarm yok

Sysmon ve Wazuh’un varsayılan kuralları, dışarıdan gelen taramayı açıkça göstermedi. Saldırı olmuştu ama savunma tarafında anlatılacak bir şey yoktu.

### Çözüm: yeni bir veri kaynağı ve kural

1. Windows Güvenlik Duvarı günlüğünü açtım.
2. `pfirewall.log` dosyasını Wazuh ajanına ekledim.
3. Satırları okuyan bir decoder yazdım.
4. Tekrarlayan engellemeleri birleştiren bir kural yazdım.

![Windows Güvenlik Duvarı günlüğünün açık olduğunu gösteren ayar](../../assets/imported/kill-chain-phase-1-recon-detection/03-endpoint-firewall-logging-enabled.png)

| Katman | Kullanılan | Ne işe yarıyor |
|---|---|---|
| Veri kaynağı | `pfirewall.log` | Engellenen bağlantıları kurbanın üzerinde kaydeder |
| Decoder | `windows-firewall` | Kaynak ve hedef adresi, portu, protokolü ve işlemi ayırır |
| Temel kural | `4101` | Tek bir engellemeyi tanır |
| Birleştirme kuralı | `100101` | Tekrarlayan engellemeleri 10. seviye alarma çevirir |
| Eşik | 5 olay, 30 saniye, aynı kaynak adres | Tek tük engellemelerin alarm olmasını önler |

Kuralı canlıda denemeden önce `wazuh-analysisd -t` ile yüklendiğini, `wazuh-logtest` ile de örnek satırları doğru okuduğunu kontrol ettim.

### Kurbandaki kanıt

![Saldırganın adresinden tekrarlayan DROP satırları](../../assets/imported/kill-chain-phase-1-recon-detection/04-endpoint-firewall-drop-evidence.png)

### Wazuh alarmı

`PORT SCAN DETECTED: Multiple dropped firewall connections from 192.168.56.10 - Possible Nmap scan`

![Wazuh’ta 100101 kuralının ürettiği alarmlar](../../assets/imported/kill-chain-phase-1-recon-detection/05-wazuh-alert-list-port-scan-detected.png)

![Alarmın ayrıntıları: saldırgan, kurban, port ve günlük dosyası](../../assets/imported/kill-chain-phase-1-recon-detection/06-wazuh-event-details-port-scan-detected.png)

### Zaman çizelgesi

| Saat (UTC+3) | Kaynak | Ne oldu |
|---|---|---|
| 16:59:56 | Güvenlik duvarı | 135 ve 445 numaralı portlara ilk denemeler engellendi |
| 16:59:57 | Güvenlik duvarı | Aynı adresten tekrar denemeler |
| 16:59:58 | Güvenlik duvarı | 135 ve 139 denemeleri sürüyor |
| 17:00:35 – 17:03:30 | Wazuh | `100101` kuralı art arda tetiklendi |
| 17:19 | Analist | Saldırgana ait alarm seçilip doğrulandı |

### İnceleme

- **Saldırgan ne öğrendi?** Makinenin açık olduğunu ve bir güvenlik duvarının denemeleri engellediğini. Hiçbir servise ulaşamadı.
- **Kurban ne kaydetti?** Saldırganın adresini, denediği portları ve her engellemeyi.
- **Alarmların hepsi saldırı mıydı?** Hayır. Kural, `192.168.56.1` adresinin arka plan trafiğinde de tetiklendi. Kaynak adrese bakıp saldırgana ait olanı ayırmam gerekti.

![Wazuh’ta 100101 sorgusu ve ayıklanması gereken alarmlar](../../assets/imported/kill-chain-phase-1-recon-detection/07-analyst-query-port-scan-rule-100101.png)

### Sonuç

| Soru | Yanıt |
|---|---|
| Saldırı çalıştı mı? | Evet |
| Kurban kaydetti mi? | Evet |
| Wazuh varsayılan hâliyle alarm verdi mi? | Hayır |
| Eksik kapandı mı? | Evet, günlük kaynağı ve özel kural ile |
| Önem derecesi | Düşük: kod çalışmadı, parola ele geçirilmedi, sistem korundu |
| MITRE ATT&CK | T1046, Network Service Discovery |
| Kill Chain | Reconnaissance (keşif) |

**Çıkardığım dersler:**

1. Başarısız bir saldırı da iyi bir SOC vakası olabilir; yeter ki iz bıraksın.
2. Keşfi yakalamak için uç noktanın varsayılan günlükleri yetmeyebilir.
3. Kural yazmak yetmiyor, gürültüyle de denemek gerekiyor.

**Sıradaki iyileştirme:** kuralı laboratuvar ağına veya hedef makineye daraltıp arka plan alarmlarını azaltmak.

Belgelerin tamamı: [vaka çalışması](/research/kill-chain-phase-1-recon-detection/) · [olay raporu](https://github.com/efeberktnci/cyber-kill-chain-lab/blob/main/scenarios/01-reconnaissance/01-windows-firewall-wazuh/incident-report.md) · [kullanılan komutlar](https://github.com/efeberktnci/cyber-kill-chain-lab/blob/main/scenarios/01-reconnaissance/01-windows-firewall-wazuh/commands.md)

## Dokuz aşamanın tamamı

Her aşamada önce tek bir ana senaryo tamamlanacak. Karşılaştırma için planlanan diğer senaryolar bütün aşamalar bitince gelecek.

| Aşama | Planlanan senaryolar | Durum |
|---|---|---|
| 1. Keşif | Windows Güvenlik Duvarı; Suricata; EDR | **Ana senaryo bitti** |
| 2. Çalıştırma | Sysmon; PowerShell günlükleri; EDR | Sırada |
| 3. Kimlik bilgisi erişimi | Windows oturum açma kayıtları; Sysmon | Planlandı |
| 4. Kalıcılık | Kayıt defteri; zamanlanmış görev | Planlandı |
| 5. Yetki yükseltme | Tek ve ayrıntılı bir yerel yetki yükseltme vakası | Planlandı |
| 6. Savunmadan kaçınma | Gizlenmiş PowerShell; Defender’a müdahale | Planlandı |
| 7. Keşif ve yanal hareket | Makine içi keşif; uzaktan erişim; ağda hareket | Planlandı |
| 8. Veri toplama | Dosya hazırlama; arşivleme | Planlandı |
| 9. Veri sızdırma | DNS ve HTTP çıkışı; ağ IDS’i; EDR | Planlandı |

Planlanan aşamaların klasörlerinde şimdilik yalnızca planlar var.

## Her aşama nasıl ilerliyor

Planla → saldırıyı çalıştır → kanıtı topla → tespit et → incele → ATT&CK ile eşle → raporla → iyileştir → gözden geçir → yayımla.

Yalnızca doğrulanmış tespitler ve temizlenmiş kanıtlar yayımlanıyor. Gözlenen olgular ile analist yorumu ayrı yazılıyor.

## Sonrasında ne var

- **Final SOC raporu:** bütün aşamaların ortak zaman çizelgesi, tespit kapsamı ve sonuçları.
- **Dersler:** görünmeyen noktalar, yanlış alarmlar ve iyileştirme listesi.
- **Yeni depolar:** Active Directory saldırıları, Suricata, Sigma, SOAR ve tehdit istihbaratı gibi ayrı konular.

## Depoda ne nerede

| Klasör | İçerik |
|---|---|
| [`docs/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/docs) | Mimari, ağ, kurulum ve yol haritası |
| [`scenarios/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/scenarios) | Saldırıdan rapora vaka çalışmaları |
| [`detections/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/detections) | Aşama aşama tespit kapsamı |
| [`diagrams/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/diagrams) | Veri akışı ve analist akışı |
| [`reports/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/reports) | Aşama özetleri |
| [`templates/`](https://github.com/efeberktnci/cyber-kill-chain-lab/tree/main/templates) | Senaryo, kanıt ve olay raporu şablonları |

## Benim için neden önemli

Saldırı tarafında çalıştığım her tekniğe savunucunun gözüyle bakmamı zorunlu kılıyor: saldırı gerçekte neyi günlüğe düşürdü ve bir analist bunu fark eder miydi?

Bütün çalışmalar bana ait, yalıtılmış bir laboratuvarda yapılıyor.
