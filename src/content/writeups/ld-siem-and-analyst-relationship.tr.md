---
title: "SIEM ve Analist İlişkisi"
description: "Bu ekran görüntüsü SIEM’i; olay verilerini toplayan, filtreleyen ve şüpheli etkinlik tanımlı kurallar veya eşiklerle eşleştiğinde alarm üreten bir çözüm olarak açıklıyor."
---

## 1) SIEM ne yapar
![SIEM nedir](../../assets/imported/ld-siem-and-analyst-relationship/01-what-is-siem.png)
Bu ekran görüntüsü SIEM’i; olay verilerini toplayan, filtreleyen ve şüpheli etkinlik tanımlı kurallar veya eşiklerle eşleştiğinde alarm üreten bir çözüm olarak açıklıyor.

Tekrarlanan başarısız Windows girişleri örneği temel tespit fikrini net biçimde gösteriyor: ham olaylar ancak toplanıp filtrelendikten ve incelemeye değer bir alarma dönüştürüldükten sonra bir SOC analisti için işe yarar hâle gelir.

## 2) SOC analisti ile SIEM alarmları arasındaki ilişki
![SIEM alarm kanalları](../../assets/imported/ld-siem-and-analyst-relationship/02-siem-alert-channels.png)
Bu bölüm izleme arayüzünü gösteriyor ve analistin alarm akışındaki rolünü açıklıyor. SOC analistleri genellikle alarmları takip eder ve inceler; kural geliştirme, ilişkilendirme mantığı ve yapılandırma ise ayrı ekipler veya roller tarafından yürütülebilir.

Kilit nokta şu: bir alarm incelemenin yalnızca başlangıcıdır. Analist ayrıntıları kontrol eder, alarmın gerçek bir tehdit mi yoksa yanlış pozitif mi olduğuna karar verir ve kararını desteklemek için EDR, günlük yönetimi ve tehdit istihbaratı gibi diğer SOC ürünlerini kullanır.

## 3) İzleme kontrol noktası
![İzleme sorusu kontrol noktası](../../assets/imported/ld-siem-and-analyst-relationship/03-monitoring-question-checkpoint.png)

## Önemli Çıkarımlar
- SIEM, analistin göreceği alarmları üretmeden önce olayları toplar ve filtreler.
- SOC analistleri her SIEM eşleşmesine körü körüne güvenmek yerine alarmları doğrular.
- Alarm incelemesi çoğu zaman yalnızca SIEM ekranından değil, diğer SOC araçlarından da bağlam gerektirir.
