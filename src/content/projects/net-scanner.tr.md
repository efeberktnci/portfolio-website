---
title: "CyberScanner — Flask port tarayıcısı"
description: "Web tabanlı, çok iş parçacıklı bir TCP port tarayıcısı: arka uçta Python soketleri ve threading, Flask arayüzü, host adları için DNS çözümleme ve sonradan incelemek üzere her taramanın MySQL’e kaydı."
coverAlt: "Yerel bir test konteynerini tarayan CyberScanner: 21, 22 ve 80 numaralı portlar açık"
---

## Nedir

Tarayıcıdan kullanılan bir port tarayıcısı. Bir adres giriyorsun; ilk 1.024 TCP portundan hangilerinin açık olduğunu buluyor ve sonucu kaydediyor. İlk güvenlik araçlarımdan biri: bu iş için Nmap’e güvenmeden önce bir connect taramasının gerçekte ne yaptığını anlamak için yazdım.

## Bir tarama nasıl işliyor

1. Flask sayfası bir IP adresi veya `scanme.nmap.org` gibi bir ad alıyor.
2. Ad girildiyse DNS ile IPv4 adresine çevriliyor.
3. Tarayıcı 1’den 1024’e kadar her port için bir iş parçacığı başlatıyor. Her biri normal bir TCP bağlantısı deniyor ve en fazla yarım saniye bekliyor.
4. Bağlantı kurulursa port açık demektir ve listeye ekleniyor.
5. Adres, açık portlar ve zaman MySQL’e kaydediliyor, sayfa da sonucu gösteriyor.

Portlar sırayla değil aynı anda denendiği için bütün aralık saniyeler içinde bitiyor.

## Neyle yapıldı

| Parça | Teknoloji |
|---|---|
| Sayfa | HTML, Bootstrap 5 ve Canvas API ile çizilen "Matrix" arka planı |
| Sunucu | Python ve Flask |
| Tarama | Python’un `socket` ve `threading` modülleri |
| Geçmiş | Tek bir MySQL tablosu: adres, açık portlar, tarih |

## Tarama geçmişi tablosu

```sql
CREATE TABLE scans (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ip_address VARCHAR(100) NOT NULL,
    open_ports VARCHAR(255) NOT NULL,
    scan_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Sonuç parametreli bir sorguyla yazılıyor, yani adres SQL'i değiştiremiyor. Çözülemeyen bir adres tarama yerine hata mesajı veriyor.

## Çalıştır

Python ve yerel bir MySQL gerekiyor, örneğin XAMPP ile. Yukarıdaki tabloyu oluşturduktan sonra:

```bash
python -m pip install flask mysql-connector-python
python app.py
```

Sayfa `http://127.0.0.1:5000` adresinde açılıyor. `scanme.nmap.org`, sahiplerinin deneme taramasına izin verdiği bir sunucu.

## Şu anki sınırları

- Yalnızca 1–1024 arası portlarda TCP connect taraması yapıyor. UDP yok ve portun arkasındaki servisi tanımıyor.
- Yarım saniyeden geç yanıt veren port kapalı sayılıyor.
- Hiç açık port bulunmayan tarama kaydedilmiyor.

Kendi sistemlerin veya test izni aldığın sistemler için. Yukarıdaki ekran görüntüsünde kendi bilgisayarımdaki bir test konteynerinin taraması görünüyor.
