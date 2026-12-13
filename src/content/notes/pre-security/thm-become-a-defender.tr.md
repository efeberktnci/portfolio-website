---
title: "Savunmacı Ol"
description: "İlk ekran görüntüsü savunmacı rolünü yalnızca olay sonrası temizlik olarak değil, proaktif izleme ve hızlı müdahale olarak tanıtıyor. Ana fikir şu: önleme + tespit + sınırlama sürekli bir döngüdür."
---

## Yönetici Özeti
- Bu oda bakış açısını saldırgan zihniyetinden savunma operasyonlarına çeviriyor.
- Kurumların güvenlik olaylarını büyük bir olaya dönüşmeden önce nasıl tespit ettiğini, önceliklendirdiğini (triage) ve onlara nasıl müdahale ettiğini anlatıyor.
- AppSec gelişimi açısından önemli, çünkü blue team’in zorlandığı noktaları ve tespit iş akışlarını anladığımızda güvenli mühendislik kararlarımız da iyileşiyor.

## Adım Adım Çözüm (Kanıt + Analiz)

### 1) Savunma zihniyetine giriş
![M7-04-1 giriş](../../../assets/imported/thm-become-a-defender/M7-04-1.png)
İlk ekran görüntüsü savunmacı rolünü yalnızca olay sonrası temizlik olarak değil, proaktif izleme ve hızlı müdahale olarak tanıtıyor. Ana fikir şu: önleme + tespit + sınırlama sürekli bir döngüdür.

### 2) Görünürlük ve izlemenin temelleri
![M7-04-2 izleme](../../../assets/imported/thm-become-a-defender/M7-04-2.png)
Bu bölüm sistemlerden ve ağlardan görünürlük toplamaya odaklanıyor gibi görünüyor. Savunmacının etkinliği telemetri kalitesiyle başlar: loglar, alarmlar ve bağlam eksikse doğru bir triage yapmak imkânsız hâle gelir.

### 3) Alarm triage’ı ve önceliklendirme akışı
![M7-04-3 triage](../../../assets/imported/thm-become-a-defender/M7-04-3.png)
Burada oda, çok sayıda sinyalle uğraşmanın pratik gerçeğini gösteriyor: savunmacılar önem derecesini sınıflandırmalı, göstergeleri doğrulamalı ve olası etkiye göre müdahaleyi önceliklendirmeli. Bu, gerçek SOC/AppSec olay süreçlerinin birebir yansıması.

### 4) Olay müdahalesi karar mantığı
![M7-04-4 müdahale](../../../assets/imported/thm-become-a-defender/M7-04-4.png)
Bu ekran görüntüsü, şüpheli aktivite doğrulandıktan sonra adımların sırasını vurguluyor: önce sınırla, sonra kök nedeni araştır, ardından güvenli şekilde kurtar. Asıl ders, paniğe dayalı değişiklikler değil kontrollü müdahaledir.

### 5) Savunma araçları ve operasyonel iş birliği
![M7-04-5 araçlar](../../../assets/imported/thm-become-a-defender/M7-04-5.png)
Bu kısım savunmacı işinin araç destekli ve ekip tabanlı olduğunu öne çıkarıyor. Güvenlik araçları (alarmlar, uç nokta/ağ görünürlüğü, analiz araçları) ancak tutarlı prosedürler ve iletişimle birlikte kullanıldığında etkili olur.

### 6) Son senaryo/kontrol noktası ile pekiştirme
![M7-04-6 tamamlama](../../../assets/imported/thm-become-a-defender/M7-04-6.png)
Son kontrol noktası savunmacı düşünce tarzını pekiştiriyor: ne olduğunu belirle, etki kapsamını tahmin et ve doğru sonraki adımı seç. Bu da teknik sinyalleri iş riski yönetimiyle ilişkilendirme becerisini güçlendiriyor.

## Önemli Çıkarımlar
- Savunma sürekli bir süreçtir: izle, tespit et, önceliklendir, müdahale et, iyileştir.
- Yüksek kaliteli telemetri ve disiplinli triage, etkili olay yönetiminin merkezindedir.
- Önce sınırlamayı esas alan müdahale, inceleme kalitesini korurken hasar alanını küçültür.
- AppSec mühendisleri savunmacı farkındalığından fayda sağlar, çünkü güçlü önleme operasyonel olay yükünü azaltır.

---

- [TryHackMe odası](https://tryhackme.com/room/becomeadefender)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M7-04-Become_a_Defender.md)
