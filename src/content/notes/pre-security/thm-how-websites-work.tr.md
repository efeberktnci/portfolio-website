---
title: "Web Siteleri Nasıl Çalışır"
description: "Diyagramda ne görüyorsun: solda bir tarayıcı, sağda bir sunucu ve ortada internet. Oklar iki yönlü alışverişi gösteriyor: - Tarayıcı bir istek gönderiyor (örneğin: “bana / adresindeki sayfayı ver”)."
---

## Yönetici Özeti
- Bu oda **istemci/sunucu** ayrımını (tarayıcı ve web sunucusu) ve her web uygulamasını çalıştıran istek/yanıt döngüsünü anlatıyor.
- Ardından web temellerini güvenliğe bağlıyor: **frontend kodunun** (HTML/JS) gizli bilgileri sızdırdığında ya da güvenilmeyen girdiyi yansıttığında nasıl bir saldırı yüzeyine dönüşebileceğini gösteriyor.
- Küçük interaktif “editör” alıştırmaları önemli, çünkü gerçek dünyadaki iş akışlarını yansıtıyorlar: markup’ı okumak, tarayıcının onu nasıl render ettiğini anlamak ve tarayıcının saldırgan kontrolündeki içeriği çalıştırdığı durumları fark etmek.

## Oda Bilgileri
- Tür: Walkthrough
- Yol: Pre Security -> Modül 3 (Web Fundamentals)
- Odak: tarayıcı-sunucu akışı, HTML yapısı, JS davranışı, kaynak kod incelemesi, temel injection kavramları

## Walkthrough (Görev görev)

### 1) Web siteleri nasıl çalışır (tarayıcı ↔ sunucu)
**Diyagramda ne görüyorsun:** solda bir tarayıcı, sağda bir sunucu ve ortada internet. Oklar iki yönlü alışverişi gösteriyor:
- Tarayıcı bir **istek** gönderiyor (örneğin: “bana `/` adresindeki sayfayı ver”).
- Sunucu, tarayıcının render ettiği bir **yanıt** (HTML/CSS/JS ve diğer dosyalar) döndürüyor.

**Kavramsal olarak ne oluyor:**
- Bir web sitesi “tarayıcında saklanmaz”. Tarayıcın, kaynakları isteyip render eden bir **istemcidir**.
- Web sunucusu, istekleri işleyip yanıt döndüren **uzak bir makinedir** (çoğu zaman load balancer’ların arkasında birçok makine).

**Güvenlik merceği (AppSec için neden önemli):**
- Sunucunun tarayıcıdan aldığı her şey **güvenilmeyen girdidir** (header’lar, cookie’ler, URL parametreleri, POST gövdeleri).
- Sunucu saldırgan kontrolündeki içeriği yansıtıyorsa, tarayıcının sunucudan aldığı ve render ettiği her şey tehlikeli hale gelebilir (XSS/HTML injection).

![Görev 1 - Tarayıcı ↔ sunucu istek/yanıt](../../../assets/imported/thm-how-websites-work/M3-03-01-how-websites-work.png)

### 2) HTML temelleri (yapı + render etme)
**Ne görüyorsun:** oda, web sitelerinin yapı için HTML, stil için CSS ve etkileşim için JavaScript ile oluşturulduğunu açıklıyor. Sağda basit bir HTML editörü ve render edilmiş çıktıyı gösteren bir “Render HTML Code” butonu var.

**Burada gösterilen temel HTML elementleri (ve neden önemli oldukları):**
- `<!DOCTYPE html>`: tarayıcıya “bu HTML5” der, böylece standart modu kullanır (garip eski parse sorunlarını azaltır).
- `<html>`: sayfayı saran kök element.
- `<head>`: meta veriler (başlık, meta etiketleri, bağlanan CSS/JS).
- `<body>`: kullanıcının gerçekten gördüğü kısım.
- Başlıklar (`<h1>`), paragraflar (`<p>`) ve görseller (`<img>`) gibi içerik etiketleri.

**“Render etme” zihinsel modeli:**
- HTML metnini yazarsın.
- Tarayıcı onu bir DOM’a (document object model) parse eder.
- Tarayıcı onu ekrana çizer. Markup görseller içeriyorsa (`<img src=...>`), tarayıcı bunları almak için ek istekler gönderir.

**Güvenlik merceği:**
- Bir uygulama kullanıcı kontrolündeki HTML’in sayfaya girmesine izin verdiğinde, tarayıcı onu markup olarak parse eder; HTML injection’ın kökü budur ve çoğu zaman XSS’e giden bir basamaktır.
- HTML’deki kırık linkler / eksik dosyalar “sadece bug” değildir; iç dizin yollarını, framework detaylarını sızdırabilir ya da saldırganların kötüye kullanabileceği davranışlar yaratabilir (ör. open redirect, dosya değiştirme, daha ileri senaryolarda cache poisoning).

![Görev 2 - HTML editörü ve render edilmiş çıktı](../../../assets/imported/thm-how-websites-work/M3-03-02-html-basics-editor.png)

### 3) JavaScript temelleri (davranış + olaylar)
**Ne görüyorsun:** oda, JavaScript’i sayfayı interaktif yapan katman olarak gösteriyor. Sağ panelde HTML+JS kodu ve bir “Render HTML+JS Code” butonu var. Render edilen sayfada bir buton bulunuyor ve ona tıklamak sayfada bir şeyi değiştiriyor.

**Bunun gerçek dünyadaki karşılığı:**
- JavaScript tarayıcıda çalışır ve DOM elementlerini okuyup yazabilir (ör. `document.getElementById(...)`).
- `onclick` gibi olaylar kodun çalışmasını tetikler. Modern uygulamalar bunu framework’ler aracılığıyla büyük ölçekte yapar ama temel model aynıdır.

**Güvenlik merceği:**
- Kullanıcı girdisi güvenli olmayan sink’ler (`innerHTML` gibi) kullanılarak DOM’a eklenirse, **DOM tabanlı XSS**’e dönüşebilir.
- XSS olmasa bile JS hassas davranışları ifşa edebilir: gizli API endpoint’leri, feature flag’ler, debug modları ve mantık hataları çoğu zaman frontend kodunda bulunabilir.

![Görev 3 - JavaScript editörü ve olay tabanlı davranış](../../../assets/imported/thm-how-websites-work/M3-03-03-javascript-basics-editor.png)

### 4) Hassas veri ifşası (keşif aracı olarak view-source)
**Ne görüyorsun:** bilerek zafiyetli bırakılmış bir demo site. Arayüz kimlik bilgilerinin hatalı olduğunu söylüyor ve kaynak koda bakmayı ima ediyor (ör. view-source / Ctrl+U ile). Sağ alt kısım, “test kimlik bilgilerinin” yorum satırları içinde göründüğü HTML kaynağını gösteriyor.

**Kavramsal olarak ne oluyor:**
- Tarayıcıya gönderilen her şey saldırgan gözünden **herkese açıktır**.
- “Gizli” içerik korunmuş değildir. HTML/JS içindeyse şunlarla okunabilir:
  - view-source
  - DevTools (Elements / Sources)
  - araya giren proxy’ler

**Güvenlik merceği (gerçek dünyadaki etkisi):**
- Koda gömülü kimlik bilgileri, API anahtarları, admin yolları ve debug endpoint’leri gerçek uygulamalarda yaygın “başlangıç bulgularıdır”.
- Bu tür bir sızıntı çoğu zaman bir zincirin ilk adımıdır:
  1) İfşa olmuş kimlik bilgileri veya endpoint
  2) Yetkisiz erişim / yetki yükseltme
  3) Veri ifşası veya hesap ele geçirme

**Edinilmesi gereken AppSec alışkanlığı:** bir özelliği test ettiğinde her zaman şunları kontrol et:
- Sayfa kaynağı ve JS bundle’ları
- Network sekmesindeki istekler
- Yorumlarda, header’larda veya hata mesajlarında bulunan “ipuçları”

![Görev 4 - Sayfa kaynağı üzerinden hassas veri ifşası](../../../assets/imported/thm-how-websites-work/M3-03-04-sensitive-data-exposure-view-source.png)

### 5) HTML injection (güvenilmeyen girdi markup’a dönüşür)
**Ne görüyorsun:** oda HTML injection’ı açıklıyor ve şu akışı gösteriyor:
1) kullanıcı bir alana girdi yazar,
2) girdi JS tarafından işlenip sayfaya eklenir,
3) uygulama temizleme yapmıyorsa tarayıcı saldırganın girdisini HTML (ve potansiyel olarak JavaScript) olarak işler.

Sağ panel, çıktının kullanıcı girdisine göre değiştiği basit bir “Say Hi” tarzı demo gösteriyor. Asıl çıkarım demonun kendisi değil, tarayıcının davranışı: **HTML etiketleri çıktıya güvensiz şekilde enjekte edilirse tarayıcı onları render eder**.

**Güvenlik merceği:**
- HTML injection genellikle tam XSS’ten “daha az güçlüdür” ama yine de şunlara olanak tanır:
  - UI redress (sayfanın içinde phishing)
  - zararlı linkler/butonlar/formlar
  - sosyal mühendisliğe yardımcı olan içerik sahteciliği
- “HTML injection” ile “XSS” arasındaki çizgi genellikle çalıştırılabilir bağlamların (script’ler/event handler’lar/JS sink’leri) varlığıdır. Gerçek bulguların çoğu HTML injection olarak başlar ve küçük değişikliklerle XSS’e dönüşür.

![Görev 5 - HTML injection gösterimi](../../../assets/imported/thm-how-websites-work/M3-03-05-html-injection-demo.png)

## Güvenlik Notları (Portfolyo katmanı)

### Etki
- Tarayıcı/sunucu modeli saldırı yüzeyini tanımlar: istemciden gelen tüm girdiler güvenilmezdir ve saldırgan kontrolünde içerik barındıran her sunucu yanıtı tehlikeli hale gelebilir.
- Frontend sızıntıları (kaynak kod, JS bundle’ları, yorumlar) doğrudan yetkisiz erişime olanak tanıyabilir ya da saldırganın harcaması gereken eforu ciddi ölçüde azaltabilir.

### Düzeltme / İyi Uygulama
- Gizli bilgileri (kimlik bilgileri, API anahtarları, yalnızca admin’e açık endpoint’ler) asla frontend koduna koyma.
- Bağlama duyarlı output encoding ve güvenli DOM API’leri kullan; güvenilmeyen string’leri `innerHTML` içine eklemekten kaçın.
- Girdi doğrulaması uygula ama tarayıcıya giden içerik için öncelikle **output encoding**’e ve katı şablon kurallarına güven.

### Nasıl Test Edilir
- Sayfa kaynağını + JS bundle’larını gizli bilgi veya unutulmuş debug kalıntıları için incele.
- Encoding davranışını doğrulamak için yansıma noktalarında güvenli injection denemeleri yap (HTML-escape edilmiş mi yoksa ham olarak mı ekleniyor).
- Tarayıcının ne istediğini ve sunucunun ne döndürdüğünü görmek için DevTools Network + Burp kullan.

---

- [TryHackMe odası](https://tryhackme.com/room/howwebsiteswork)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M3-03-How_Websites_Work.md)
