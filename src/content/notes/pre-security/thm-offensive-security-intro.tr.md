---
title: "Ofansif Güvenliğe Giriş"
description: "Amaç: Saldırgan zihniyetini anlamak (keşif -> tespit -> istismar)."
---

## Yönetici Özeti
- Bu oda ofansif güvenlik zihniyetini tanıtıyor: saldırganların nasıl keşif yaptığını, zayıflıkları nasıl tespit ettiğini ve bunları nasıl istismar ettiğini.
- Uygulamalı laboratuvarda küçük bir FakeBank web uygulaması kullanılarak gizli sayfaların neden hâlâ saldırı yüzeyinin bir parçası olduğu gösteriliyor.
- `dirb` ile temel içerik keşfi yaptım ve hiçbir yerden link verilmeyen bir endpoint (`/bank-transfer`) buldum.
- Ardından bu endpoint’i kullanarak hesap bakiyesini değiştirdim ve hedefi tamamladım.
- Çıkarım: gizlilik yoluyla güvenlik (security-by-obscurity) bir kontrol değildir; yetkilendirme sunucu tarafında zorunlu kılınmalıdır.

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 1 (Introduction to Cyber Security)
- Zorluk: Info
- Kullanılan araçlar: `dirb`, tarayıcı

## Çözüm (Görev görev)

### Görev 1 - Think like a Hacker!
**Amaç:** Saldırgan zihniyetini anlamak (keşif -> tespit -> istismar).

### Görev 2 - Starting the Lab
**Amaç:** Laboratuvar ortamını başlatmak ve FakeBank sitesine erişimi doğrulamak.

### Görev 3 - Find Hidden Pages
**Amaç:** `http://fakebank.thm` üzerindeki gizli ya da link verilmemiş yolları keşfetmek.

**Adımlar**
1. Dizin kaba kuvvet taramasını çalıştır:
   - `dirb http://fakebank.thm`
2. Sonuçları incele; `+` ile başlayan satırlar keşfedilen yollardır.

**Kanıt**
1. `dirb` sonuçları (`/images`’a ek olarak) `http://fakebank.thm/bank-transfer` yolunu gösteriyor.

![Görev 3 - dirb taraması](../../../assets/imported/thm-offensive-security-intro/M1-01-01-dirb-scan.png)

**Cevap**
- Diğer gizli URL: `http://fakebank.thm/bank-transfer`

### Görev 4 - Attack the Admin Page
**Amaç:** Keşfedilen admin benzeri sayfayı kullanarak hesaba para eklemek ve yeşil başarı popup’ını ortaya çıkarmak.

**Adımlar**
1. Tarayıcıda `http://fakebank.thm/bank-transfer` adresini aç.
2. `8881` numaralı hesabı seç.
3. `$2000` (veya daha fazla) yatır.
4. Bakiye pozitife döndüğünde yeşil popup’taki metni kaydet.

**Kanıt**
1. FakeBank `/bank-transfer` sayfasına doğrudan erişilebiliyor (hiçbir yerden link verilmemiş).

![Görev 4 - para transferi sayfası](../../../assets/imported/thm-offensive-security-intro/M1-01-02-bank-transfer-page.png)

2. Başarılı para yatırma ekranı.

![Görev 4 - tamamlandı](../../../assets/imported/thm-offensive-security-intro/M1-01-03-completed.png)

## Güvenlik Notları (Portfolyo katmanı)

### Ne yanlış gitti (kavramsal olarak)
- Gizli sayfa, korunan sayfa demek değildir. İçerik keşfi, link verilmemiş endpoint’leri hızla ortaya çıkarır.

### Etki (gerçek dünya benzetmesi)
- Açıkta kalan yönetimsel veya hassas endpoint’ler yetkisiz işlemlere (para transferi, veri değiştirme, yetki kötüye kullanımı) olanak tanıyabilir.

### Düzeltme / Önlemler
- Yetkilendirme kontrollerini sunucu tarafında zorunlu kıl (rol kontrolleri artı nesne seviyesinde kontroller).
- Production ortamında admin veya debug endpoint’lerini kaldır ya da devre dışı bırak.
- Şüpheli keşif örüntüleri için izleme ve alarm ekle (örneğin olağandışı 404 hacmi).

### Nasıl test edilir (hızlı doğrulama planı)
- Hassas endpoint’lere kimliği doğrulanmamış bir kullanıcı olarak doğrudan erişmeyi dene; `403` (veya güvenli bir yönlendirme) döndüğünü doğrula.
- Endpoint kaba kuvvetle keşfedilse bile yetkilendirmenin uygulandığını doğrula.
- Admin route’larındaki erişim kontrolünü kapsayan otomatik testler ekle.

---

- [TryHackMe odası](https://tryhackme.com/room/offensivesecurityintrokKx12l39)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M1-01-Offensive_Security_Intro.md)
