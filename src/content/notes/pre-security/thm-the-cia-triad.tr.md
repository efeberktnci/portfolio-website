---
title: "CIA Üçlüsü"
description: "İlk ekran görüntüsü odayı, üç sütunun birlikte göründüğü bir üçgen diyagramıyla tanıtıyor: tepede Gizlilik, solda Bütünlük ve sağda Erişilebilirlik."
---

## Yönetici Özeti
- Bu oda siber güvenliğin neyi koruduğunu CIA Üçlüsü üzerinden açıklıyor: Gizlilik (Confidentiality), Bütünlük (Integrity) ve Erişilebilirlik (Availability).
- Gerçekçi örnekler (kimlik bilgileri, işlemler, servis kesintileri) kullanarak güvenliğin sadece saldırganları engellemek değil, verinin güvenilirliğini ve hizmet sürekliliğini korumak olduğunu gösteriyor.
- Olayları doğru sütun altında sınıflandırarak olay odaklı düşünmeyi geliştiren senaryo tabanlı bir alıştırmayla bitiyor.

## Çözüm (Kanıt + Analiz)

### 1) Giriş: üç sütun birlikte öğrenilir
![M7-01-1 giriş + üçlü diyagramı](../../../assets/imported/thm-the-cia-triad/M7-01-1.png)
İlk ekran görüntüsü odayı, üç sütunun birlikte göründüğü bir üçgen diyagramıyla tanıtıyor: tepede Gizlilik, solda Bütünlük ve sağda Erişilebilirlik. Bu yerleşim bile önemli bir mesaj veriyor: bunlar birbirinden bağımsız konular değil, birbirine bağlı kontroller.

Diyagramın altında gösterilen öğrenme hedefleri de net: her sütunun amacını anlamak ve bunları pratik senaryolarda uygulamak. Yani oda ezbere değil, karar vermeye yönelik.

### 2) CIA neden var: dijital verilerde neler ters gidebilir
![M7-01-2 CIA üçlüsünü anlamak](../../../assets/imported/thm-the-cia-triad/M7-01-2.png)
Bu bölüm problem tanımını görsel olarak gösterilen üç başarısız sonuçla genişletiyor: verinin yanlış kişi tarafından görülmesi, verinin değiştirilmesi ve verinin teslim edilmemesi. Bunlar doğrudan gizlilik ihlali, bütünlük ihlali ve erişilebilirlik ihlaline karşılık geliyor.

Ekran görüntüsü ardından üç ilkeyi açıkça listeliyor ve merkezi bir sistemin etrafında ikinci bir üçlü tarzı grafik gösteriyor. Bu merkezî yerleşim anlamlı: CIA aynı sistemi üç farklı koruma açısından değerlendirmek için kullanılır.

### 3) Pratik örneklerle Gizlilik ve Bütünlük
![M7-01-3 gizlilik + bütünlük detayları](../../../assets/imported/thm-the-cia-triad/M7-01-3.png)
Bu görsel tek sayfada iki tam bölüm içeriyor:

- **Gizlilik bloğu** yetkisiz erişim risklerini somut örneklerle açıklıyor (kimlik bilgilerinin açığa çıkması, kişisel/özel bilgilerin sızması, hassas belgelerin herkese açık paylaşılması).
- **Bütünlük bloğu** yetkisiz değişiklik risklerini değiştirilmiş kayıtlar, değiştirilmiş fiyatlar ya da değiştirilmiş işlem detayları gibi örneklerle açıklıyor.

Ekran görüntüsündeki tablolar özellikle faydalı, çünkü evet/hayır değerlendirmesi yapmaya zorluyor. AppSec triage’ında tam olarak gereken alışkanlık bu: "veri açığa çıktı mı?" ve "veri değiştirildi mi?" sorularını ayrı kontroller olarak sormak.

### 4) Erişilebilirlik ve hızlı sütun belirleme kontrolleri
![M7-01-4 erişilebilirlik + sorular](../../../assets/imported/thm-the-cia-triad/M7-01-4.png)
Bu bölüm erişilebilirliğe odaklanıyor: sistemler ve servisler ihtiyaç duyulduğunda erişilebilir olmalı. Gösterilen örnekler (mesai saatlerinde servis kesintisi, erişilemeyen kritik işlevler) erişilebilirliği teoride değil, operasyonel etkide temellendiriyor.

En altta, soru bloğu ifadeleri doğru sütunla eşleştirmeni istiyor. Bu kontrol noktası üç sütunun tamamındaki anlayışı doğruluyor ve aradaki ayrımı pekiştiriyor:
- yetkisiz değişiklik -> Bütünlük,
- yetkisiz erişim -> Gizlilik,
- ihtiyaç duyulduğunda servise erişim -> Erişilebilirlik.

### 5) Güvenlik zihniyeti alıştırması: olayları CIA etkisine göre sınıflandırmak
![M7-01-5 güvenlik zihniyeti uygulaması](../../../assets/imported/thm-the-cia-triad/M7-01-5.png)
Son ekran görüntüsü, olayların sağ paneldeki CIA kategorilerine sınıflandırıldığı ve tüm kategorilerin doğru tamamlandığı (9/9) uygulamalı senaryoyu gösteriyor. Odanın en güçlü kısmı bu, çünkü teoriyi analist tarzı olay muhakemesine dönüştürüyor.

Ayrıca CIA’nın incelemeler sırasında kullanılan bir zihniyet olduğu fikrini tanıtıyor: neyin açığa çıktığını, neyin değiştirildiğini ve neyin erişilemez hâle geldiğini sor, ardından bu sınıflandırmaya göre müdahale yoluna karar ver.

## Temel Çıkarımlar
- CIA Üçlüsü sadece bir tanımlar kümesi değil, bir olay analizi çerçevesidir.
- Gizlilik yetkisiz görüntülemeye, Bütünlük yetkisiz değişikliğe, Erişilebilirlik ise kesintiye ya da erişilemezliğe karşı korur.
- Gerçek güvenlik çalışması, önlemleri seçmeden önce aynı olayı bu üç mercekten sınıflandırmayı gerektirir.
- Bu oda, AppSec bulgularını net etki terimleriyle anlatmak için gereken dili tam olarak kazandırıyor.

---

- [TryHackMe odası](https://tryhackme.com/room/theciatriad)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M7-01-The_CIA_Triad.md)
