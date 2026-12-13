---
title: "Savunma Güvenliğine Giriş"
description: "Savunma güvenliği, cihazları ve sistemleri savunma ve güvence altına alma sürecidir."
---

## Yönetici Özeti
- Bu oda savunma güvenliğinin temellerini tanıtıyor: tehditleri izlemek, incelemek ve onlara müdahale etmek.
- Pratik akış bir SOC analistinin iş akışını izliyor: şüpheli aktiviteyi tespit et, saldırgan davranışını belirle ve olayı sınırla.
- Ana çıkarım: savunma güvenliği sistemlere saldırmakla değil, görünürlük ve müdahale sayesinde etkiyi hızla azaltmakla ilgilidir.

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 1 (Introduction to Cyber Security)
- Zorluk: Info

## Adım Adım Çözüm (Görev görev)

### Görev 1 - Bir Savunmacı Gibi Düşün
Savunma güvenliği, cihazları ve sistemleri savunma ve güvence altına alma sürecidir.

Bir sistemi savunabilmek için önce savunmacıların nelerden sorumlu olduğunu anlaman gerekir. Savunma güvenliği, saldırıları tespit etmeye ve incelemeye, hasar oluşmadan önce de müdahale etmeye odaklanır.

Ofansif güvenliğin aksine sistemlere saldırmazsın; bunun yerine onları izler ve korursun.

**Soru**
- Savunma güvenliğinin ana amacı nedir?

**Cevap**
- Detect and respond to attacks

**Kanıt**
![Görev 1 - Bir Savunmacı Gibi Düşün](../../../assets/imported/thm-defensive-security-intro/M1-02-01-think-like-a-defender.png)

### Görev 2 - Şüpheli Aktiviteyi Tespit Et
Joe, ilk tek başına vardiyasındaki çırak bir SOC analisti. Az önce izleme dashboard’u alarmlarla doldu; bir şeyler yolunda görünmüyor.

Gerçek SOC analistleri normal aktiviteyi şüpheli davranıştan ayırmak için her gün bu tür araçlara güveniyor ve şu anda Joe’nun, durum ciddi bir olaya dönüşmeden önce incelemek için senin yardımına ihtiyacı var.

Yapman gerekenler:
1. İzleme dashboard’unu aç.
2. Son alarmları gözden geçir.
3. Şüpheli kaynak IP’yi belirle.

**Soru**
- Şüpheli trafiği hangi kaynak IP adresi üretiyor?

**Cevap**
- [REDACTED]

**Kanıt**
![Görev 2 - Şüpheli aktiviteyi tespit et](../../../assets/imported/thm-defensive-security-intro/M1-02-02-detect-suspicious-activity.png)

### Görev 3 - Saldırıyı Belirle
Joe şüpheli aktiviteyi fark etti, ama hâlâ ne tür bir saldırının sürdüğünü belirlemesi gerekiyor.

Yapman gerekenler:
1. Gerçekleşen saldırıyı incele.
2. URL Discovery Attempts listesini görüntüle.
3. En son URL Discovery Attempts kaydını kontrol et.

**Soru**
- Saldırganın bulmaya çalıştığı en son URL’yi kopyala.

**Cevap**
- [REDACTED]

### Görev 4 - Saldırıyı Durdur
Şimdi sınırlama zamanı. Joe bazı güvenlik güncellemelerini zaten tamamladı, ama son adımı bitirmek için yardıma ihtiyacı var.

Yapman gerekenler:
1. Güvenlik aksiyonlarını gözden geçir.
2. Saldırgan IP’sini Add Firewall Rule metin kutusuna ekle.
3. `BLOCK` seçeneğini seç ve `Apply`’a tıkla.

**Soru**
- Başarı mesajı göründüğünde bayrağı kopyala ve yapıştır.

**Cevap**
- [REDACTED]

**Kanıt**
![Görev 4 - Saldırıyı durdur](../../../assets/imported/thm-defensive-security-intro/M1-02-03-stop-the-attack.png)

## Güvenlik Notları (Portfolyo katmanı)

### Ne oldu
- Bir web dizini keşif deseni alarmları tetikledi ve aktif bir yoklama girişimini ortaya çıkardı.

### Neden önemli
- Erken tespit ve hızlı sınırlama, keşif aşamasının exploit aşamasına tırmanmasını engeller.

### Savunma kontrolleri
- Alarm triage’ı, kaynağın belirlenmesi ve güvenlik duvarıyla engelleme temel ilk müdahale kontrolleridir.

---

- [TryHackMe odası](https://tryhackme.com/room/defensivesecurityintro)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M1-02-Defensive_Security_Intro.md)
