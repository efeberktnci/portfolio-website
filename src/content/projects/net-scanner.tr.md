---
title: "CyberScanner — Flask port tarayıcısı"
description: "Web tabanlı, çok iş parçacıklı bir TCP port tarayıcısı: arka uçta Python soketleri ve threading, Flask arayüzü, host adları için DNS çözümleme ve sonradan incelemek üzere her taramanın MySQL’e kaydı."
---

## Ne yapıyor

- 1–1024 arası portları Python’un `threading` modülü ve ham `socket` bağlantılarıyla eşzamanlı tarar; tam bir tarama saniyeler içinde biter.
- Taramadan önce host adlarını (örneğin `scanme.nmap.org`) IPv4’e çözümler.
- Her taramanın hedefini, açık portlarını ve zaman damgasını basit bir denetim geçmişi olarak MySQL’de saklar.

İlk güvenlik araçlarımdan biri — bu iş için Nmap’e güvenmeden önce bir connect taramasının gerçekte ne yaptığını anlamak için yazıldı.
