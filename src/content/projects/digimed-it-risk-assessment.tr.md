---
title: "DigiMed: BT risk değerlendirmesi ve NIS2 denetimi"
description: "BT Risk Yönetimi dersimin dönem projesi: hayali bir sağlık şirketi için 18 risklik bir kayıt, 20 kontrollük bir NIS2 denetimi ve 12 aylık bir yol haritası. Rapor ve yönetim kurulu sunumu olarak hazırlandı."
coverAlt: "Yönetim kurulu slaytı: 5×5 matriste 18 riskin ısı haritası"
screenshots:
  - alt: "Dokuzu kırmızı bölgede olan on temel risk göstergesini listeleyen slayt"
    caption: "Temel risk göstergeleri: on göstergeden dokuzu kırmızı bölgede"
  - alt: "İyileştirme yol haritasını dört çeyrek halinde gösteren slayt"
    caption: "12 aylık iyileştirme yol haritası"
---

DigiMed hayali bir şirket; olayları ve rakamları vaka çalışmasına ait. Bu bir ders ödevi, profesyonel bir danışmanlık işi değil.

## Vaka

DigiMed, AB’deki hastane ve kliniklerin sağlık kayıtlarını işliyor. Üç ay içinde bir fidye yazılımı saldırısı, altı saatlik bir kesinti ve 1.200 hastanın reçete verilerinin sızdığı bir ihlal yaşadı. İhlali şirketten önce bir gazeteci fark etti. Yönetim kurulu bir plan istedi.

## Neler hazırladım

- **Risk kaydı:** 5×5 matriste, mevcut kontrollerden önce ve sonra puanlanan 18 risk. Kontrollerden önce biri Kritik, on ikisi Çok Yüksek.
- **NIS2 denetimi:** direktife göre incelenen 20 kontrol. 17’si eksik, 3’ü kısmen karşılanmış.
- **Yol haritası:** 12 aya yayılan, sırası ve sorumluları belli düzeltmeler.
- **Yönetişim modeli:** üç savunma hattı, RACI matrisi, risk iştahı beyanı ve 10 temel risk göstergesi. Kısacası kimin karar verdiği, kimin sorumlu olduğu, ne kadar riskin kabul edilebilir olduğu ve neyin izleneceği.
- **Olay ve değişiklik yönetimi:** önem seviyeleri, müdahale süreleri ve değişiklikler için bir onay süreci.
- **GDPR mektupları:** kuruma yapılan bildirim ve hastalara gönderilen mektup.

## Ana bulgu

Olayların çoğunun kaynağı teknoloji değil, yönetişimdi. Risklerin sahibi yoktu, değişiklikler onaysız yayına alınıyordu ve logları izleyen kimse yoktu. Bu yüzden ilk öneri, yeni araçlar almadan önce bir CISO atamak ve bir risk komitesi kurmak.

## 12 aylık plan

| Ay | Adımlar |
|---|---|
| 0–3 | CISO ve risk yöneticisi atamak, risk komitesini kurmak, MFA’yı zorunlu yapmak, risk iştahını onaylamak |
| 3–6 | SIEM ve SOC, olay müdahale planı, değişiklik onay kurulu, tedarikçi değerlendirmeleri |
| 6–9 | Test edilmiş felaket kurtarma planı, şifreleme, veri kaybı önleme ve erişim gözden geçirmeleri, güvenlik farkındalığı |
| 9–12 | Tedarik zinciri denetimi, iç NIS2 denetimi, ISO 27001 uyumu, yönetim kuruluna uyum eğitimi |

## Hangi çerçeveyi ne için kullandım

| Çerçeve | Kullanım |
|---|---|
| ISO 31000 ve ISO/IEC 27005 | Riskleri bulmak, puanlamak ve ele almak |
| NIS2, 20, 21 ve 23. maddeler | Kontrol denetimi |
| ITIL 4 ve NIST SP 800-61 | Olay ve değişiklik yönetimi |
| GDPR, 33 ve 34. maddeler | Kuruma ve hastalara yazılan mektuplar |

## DigiMed'de ne oldu

| Ay (2026) | Olay |
|---|---|
| Mart | Fidye yazılımı kesintisi; MFA zorunlu değildi |
| Nisan | Onaysız bir değişiklik sonrası 180.000 avro kayıp |
| Mayıs | 1.200 hastanın kaydı sızdı; bunu ilk bir gazeteci duyurdu |

DigiMed 2,8 milyon hassas kayıt işliyor ve NIS2'ye göre "temel kuruluş" sayılıyor, ama BT bütçesinin yalnızca %1,8'ini güvenliğe ayırıyor.

## Öncelikli beş risk

| Risk | Neden önemli | Derece |
|---|---|---|
| R01 Oltalama ile fidye yazılımı | Hasta kayıtları durur; bu zaten yaşandı | Kritik |
| R02 Bir ortağın API'si üzerinden sızıntı | Soruşturma, GDPR cezası ve güven kaybı | Çok yüksek |
| R16 Tespit yeteneği yok | Sızıntıları dışarıdakiler fark ediyor | Çok yüksek |
| R06 NIS2'ye uyumsuzluk | Ceza ve yönetim kurulu için kişisel sorumluluk | Çok yüksek |
| R11 Zayıf risk yönetişimi | Diğerlerinin asıl nedeni | Çok yüksek |

## Göstergeler ve müdahale süreleri

On temel risk göstergesinden dokuzu kırmızı bölgede. Örneğin ayrıcalıklı hesapların yalnızca yaklaşık %45'inde MFA var, her ay 30–40 onaysız değişiklik canlıya çıkıyor ve felaket kurtarma geri yüklemesi hiç denenmemiş.

| Önem | Olayı üstlenme | Kontrol altına alma |
|---|---|---|
| SEV-1 | 15 dakika içinde | 4 saat içinde |
| SEV-2 | 30 dakika içinde | 24 saat içinde |

NIS2'nin 23. maddesine göre otoriteye 24 saat içinde erken uyarı, 72 saat içinde tam bildirim ve bir ay içinde son rapor gidiyor.

## Yönetim kurulundan istenen kararlar

1. 30 gün içinde bir CISO ve risk yöneticisi atamak, BT risk komitesi kurmak.
2. Ayrıcalıklı ve sunucu erişiminde MFA'yı zorunlu yapmak, EDR kurmak.
3. Olay sınıflandırmasını ve NIS2'nin 24 ve 72 saatlik bildirimini başlatmak.
4. Üçüncü taraf API erişimini düzeltmek ve 18 kritik entegrasyonu değerlendirmek.
5. Sigortayı korumak için yol haritasını siber sigortacıyla paylaşmak.

## Dosyalar

Rapor ve sunum İngilizcedir.

- [Yönetici raporu (PDF, 21 sayfa)](https://efeberktnci.github.io/digimed-it-risk-assessment/digimed-executive-report.pdf)
- [Yönetim kurulu sunumu (PDF, 12 slayt)](https://efeberktnci.github.io/digimed-it-risk-assessment/digimed-board-presentation.pdf)
