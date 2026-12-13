---
description: "Node.js/Handlebars formundaki sunucu tarafı şablon enjeksiyonu, root olarak komut çalıştırmaya kadar gidiyor."
---

## Genel bakış

Bike; Node.js, Express, Handlebars ve sunucu tarafı şablon enjeksiyonuna (SSTI) odaklanan bir Linux Starting Point makinesi. Hedef adresi ve bayrak yer almıyor; kanıtlar kronolojik sırada ve son bayrak gizlenmiş durumda.

## İnceleme

### 1. Servis keşfi
```bash
nmap -Pn -p- -sV <target-ip>
```
Tarama `22/tcp` (SSH) ve `80/tcp` (HTTP) buldu; web servisinde Node.js/Express raporlandı.

![Nmap servis taraması](../../assets/imported/htb-bike/01-service-scan.png)

### 2. Web yığınının parmak izi
Wappalyzer; Express, Node.js ve jQuery 2.2.4’ü doğruladı.

![Wappalyzer sonuçları](../../assets/imported/htb-bike/02-wappalyzer.png)

### 3. Şablon motorunu belirleme
E-posta formuna `{{7*7}}` göndermek, Handlebars modül yolunu içeren bir ayrıştırıcı hatası üretti. Bu, Handlebars’ı ortaya çıkardı ve sunucu tarafında şablon işlendiğini doğruladı. Handlebars JavaScript tarzı ifadeyi reddettiği için deneme `49` çıktısı vermedi.

![Handlebars ayrıştırıcı hatası](../../assets/imported/htb-bike/03-handlebars-error.png)

### 4. Handlebars payload’ını kodlama

Ham Handlebars payload’ı; form gövdesinde güvenle taşınması gereken süslü parantezler, boşluklar, tırnaklar, parantezler ve satır sonları içeriyor. Payload’ı `email` parametresine koymadan önce URL kodlamasından geçirdim. Bu bir şifreleme değil, taşıma kodlaması: sunucu onu çözerek orijinal payload’a geri döndürüyor.

![URL kodlanmış Handlebars payload’ı](../../assets/imported/htb-bike/04-payload-encoding.png)

Bu ekran görüntüsü ilk kodlama adımını belgeliyor: ham payload kodlayıcıya giriliyor ve HTTP isteği için `%7B`, `%20` ve benzeri diziler üretiliyor.

### 5. Burp Repeater’da SSTI denemesi
Form POST isteği Burp Suite’te yakalanıp Repeater’a gönderildi. İlk constructor payload’ı `require('child_process')` denedi; yanıt şunu gösterdi:

```text
ReferenceError: require is not defined
```

Bu, `require`’ın şablon bağlamında doğrudan kullanılamadığını ortaya koydu.

![require tanımlı değil](../../assets/imported/htb-bike/05-require-error.png)

### 6. Komuta özel varyantı kodlama

`require` hatası doğrudan yükleyicinin kullanılamadığını gösterince, aynı Handlebars yapısını `whoami` komutuyla hazırlayıp bu varyantı kodladım. Yalnızca komut değişti; şablon yapısını sabit tutmak bir sonraki testi tekrarlanabilir kıldı.

![URL kodlanmış whoami varyantı](../../assets/imported/htb-bike/06-whoami-encoding.png)

Kodlanmış çıktı Burp Repeater’da `email=` ile `&action=Submit` arasına kopyalandı.

### 7. Node.js global kapsamına ulaşma
Payload şu şekilde değiştirildi:

```javascript
global.process.mainModule.require('child_process').execSync('whoami').toString()
```

Yanıt `root` döndürdü; bu da web sunucusu hesabı olarak komut çalıştırıldığını kanıtladı.

![whoami root döndürdü](../../assets/imported/htb-bike/07-whoami-root.png)

### 8. Bayrağı bulma ve okuma
Aynı SSTI ilkelini kullanarak `execSync('ls -la /root').toString()` komutu `/root/flag.txt` dosyasını ortaya çıkardı. Son bir `cat /root/flag.txt` isteği bayrağı getirdi; bayrak HTB’ye gönderildi ve burada gizlendi.

![Root dizini listesi](../../assets/imported/htb-bike/08-root-listing.png)

![Gizlenmiş bayrak yanıtı](../../assets/imported/htb-bike/09-redacted-flag.png)

## Teknik analiz

Uygulama, saldırganın kontrol ettiği e-posta girdisini bir Handlebars şablonu olarak derliyordu. Handlebars nesne erişimi bir function-constructor yoluna ulaştı; `global.process.mainModule.require` Node.js modüllerini açığa çıkardı ve `child_process.execSync` işletim sistemi komutlarını çalıştırdı. Sonuç, HTTP isteği üzerinden `root` olarak komut çalıştırmaktı.

## Çıkarılan dersler

- Bir istismar yolu seçmeden önce yığının parmak izini çıkarın.
- Ayrıştırıcı hataları kullanılan şablon motorunu birebir ele verebilir.
- URL kodlaması şifreleme değil, taşıma kodlamasıdır.
- Burp Repeater, her seferinde tek komutla kontrollü test yapmayı sağlar.
- Hassas işlemlerden önce çalıştırma kimliğini `whoami` ile doğrulayın.
- Herkese açık raporlarda hedef adreslerini ve bayrakları gizleyin.

## Sonuç

Bike başarıyla tamamlandı. Bu rapor; keşfi, Handlebars SSTI’yi, Node.js üzerinden komut çalıştırmayı ve bayrağın bulunmasını, bayrağı yeniden yazmadan belgeliyor.
