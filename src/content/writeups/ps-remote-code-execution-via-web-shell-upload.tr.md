---
title: "Web shell yükleme ile uzaktan kod çalıştırma"
description: "Yükleme özelliği, saldırganın kontrol ettiği dosyaları doğrudan web üzerinden erişilebilen bir dizine kaydediyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-12

## Laboratuvar Açıklaması

Bu laboratuvar, yüklenen dosyaları sunucunun dosya sistemine kaydetmeden önce doğrulamayan zafiyetli bir avatar yükleme
işlevi içeriyor.

Hedef: basit bir PHP web shell yüklemek, onu sunucuda çalıştırmak, `/home/carlos/secret` dosyasını okumak ve gizli değeri göndermek.

## Genel bakış (neden çalışıyor)

Yükleme özelliği, saldırganın kontrol ettiği dosyaları doğrudan web üzerinden erişilebilen bir dizine kaydediyor. Sunucu
dosya türünü kısıtlamadığı ve yüklenen betiklerin çalışmasını engellemediği için bir `.php` dosyası hem kaydediliyor hem de
web sunucusu tarafından çalıştırılabilir kod olarak yorumlanıyor.

Bu, yükleme özelliğinin yalnızca bir dosya depolama hatası olmadığı anlamına geliyor — doğrudan bir uzaktan kod çalıştırma ilkeline dönüşüyor.

## Özet

Avatar yükleme özelliği, kullanıcının verdiği dosyaları doğrulama yapmadan sunucuda saklıyor. Bir PHP web shell yükleyerek
saldırgan sunucuda keyfi kod çalıştırabilir ve `/home/carlos/secret` gibi hassas dosyaları okuyabilir.

## Yeniden Üretme Adımları

1. `wiener:peter` ile giriş yapın.
2. `My account` sayfasını açın ve avatar yükleme özelliğini bulun.
3. Basit bir PHP web shell oluşturun, örneğin:

```php
<?php echo file_get_contents('/home/carlos/secret'); ?>
```

4. Dosyayı `shell.php` olarak kaydedin.
5. `shell.php` dosyasını avatar olarak yükleyin.
6. Uygulamanın yüklemeyi kabul ettiğini ve yüklenen yolu açığa çıkardığını gözlemleyin (örneğin `avatars/shell.php`).
7. Yüklenen dosyayı doğrudan `/files/avatars/shell.php` altında isteyin.
8. Yanıtın `/home/carlos/secret` içeriğini döndürdüğünü doğrulayın, ardından gizli değeri laboratuvar şeridinden gönderin.

## Kanıt

1) Yükleme için hazırlanan PHP web shell. Tek işi `/home/carlos/secret` dosyasını okuyup sonucu yazdırmak:

![Yükleme için kullanılan basit PHP web shell](../../assets/imported/ps-remote-code-execution-via-web-shell-upload/00-web-shell-php.png)

2) Hesap sayfasındaki avatar yükleme formunda seçilen `shell.php`:

![shell.php seçili avatar yükleme formunu gösteren hesap sayfası](../../assets/imported/ps-remote-code-execution-via-web-shell-upload/01-upload-avatar-shell-php.png)

3) Sunucu yüklemeyi kabul ediyor ve dosyanın artık `avatars/shell.php` olarak saklandığını açığa çıkarıyor:

![avatars/shell.php yolunu açığa çıkaran başarılı yükleme mesajı](../../assets/imported/ps-remote-code-execution-via-web-shell-upload/02-upload-success-message.png)

4) Yüklenen PHP dosyasını açmak web shell’i çalıştırıyor ve `/home/carlos/secret` içindeki gizli değeri döndürüyor:

![Gizli değerin içeriğini gösteren web shell çıktısı](../../assets/imported/ps-remote-code-execution-via-web-shell-upload/03-shell-read-secret.png)

## Etki

Sunucu tarafında kod çalıştırmaya yol açan kısıtsız dosya yükleme, uygulamanın ve host’un tamamen ele geçirilmesiyle
sonuçlanabilir: hassas dosya erişimi, kimlik bilgisi hırsızlığı, kalıcılık, yanal hareket ve istismar sonrası başka etkinlikler.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: Sunucuda doğrudan uzaktan kod çalıştırma.

## Öneri

- Yüklemeleri sunucu tarafında; uzantılar, MIME türleri ve dosya imzaları için sıkı izin listeleriyle doğrulayın.
- Yüklemeleri web kökünün dışında saklayın ve kontrollü bir dosya işleyicisi üzerinden sunun.
- Yükleme sırasında dosyaları yeniden adlandırın ve yükleme dizinlerinde çalıştırılabilir yorumlamayı kaldırın.
- Sunucu yapılandırmasıyla yükleme konumlarında betik çalıştırmayı kapatın.

## Düzeltme nasıl test edilir

- `.php`, `.phtml` gibi çalıştırılabilir uzantıları veya polyglot dosyaları yüklemeyi deneyin ve reddedildiklerini doğrulayın.
- Yüklenen dosyaların web üzerinden sunulan bir yoldan doğrudan çalıştırılamadığını doğrulayın.
- Uygulamanın yüklemeleri web kökü dışında sakladığını ve yalnızca etkisiz içerik olarak sunduğunu doğrulayın.

## Yeniden Test Planı

- Çalıştırılabilir betikler yüklemeyi deneyin ve reddedildiklerini doğrulayın.
- Yüklenen dosyalara web üzerinden sunulan bir dizin altında doğrudan erişilemediğini/çalıştırılamadığını doğrulayın.
- Uygulamanın tahmin edilebilir yükleme yollarını açığa çıkarmadığını doğrulayın.
