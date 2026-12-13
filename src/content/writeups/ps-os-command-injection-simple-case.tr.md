---
title: "İşletim sistemi komut enjeksiyonu, basit örnek"
description: "Zafiyetli girdi storeId. Uygulama bunu doğrulamak veya güvenli işlemek yerine, saldırgan kontrollü veriyle bir shell komutu oluşturuyor gibi görünüyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-12

## Laboratuvar Açıklaması

Bu laboratuvar, kullanıcı girdisini bir işletim sistemi komutuna aktaran bir stok kontrol özelliği içeriyor.

Hedef: isteğe ek bir komut enjekte etmek ve `whoami` çıktısını sızdırarak kod çalıştırmayı doğrulamak.

## Genel bakış (neden çalışıyor)

Zafiyetli girdi `storeId`. Uygulama bunu doğrulamak veya güvenli işlemek yerine, saldırgan kontrollü veriyle bir
shell komutu oluşturuyor gibi görünüyor. `|` gibi bir shell metakarakteri kabul edildiğinde saldırgan ikinci bir
komut ekleyip onu işletim sistemine çalıştırtabiliyor.

Bu, sıradan bir iş özelliğini — ürün stoğunu kontrol etmeyi — doğrudan bir komut çalıştırma yüzeyine dönüştürüyor.

## Özet

Stok kontrol özelliği, `storeId`’den gelen kullanıcı girdisiyle bir işletim sistemi komutu oluşturuyor. Girdi güvenli
biçimde işlenmediği için komut ayırıcılar enjekte edilebiliyor. `|whoami` eklemek ek bir komut çalıştırıyor ve sunucu
kullanıcısını (bu laboratuvar örneğinde `peter-1uzI5L`) sızdırıyor.

## Yeniden Üretme Adımları

1. Bir ürün sayfası açın ve stok isteğini oluşturmak için `Check stock` düğmesine tıklayın.
2. `POST /product/stock` isteğini Burp Proxy’de yakalayın.
3. İsteği Repeater’a gönderin.
4. `storeId` parametresini bir işletim sistemi komut ayırıcısı ve ikinci bir komut içerecek şekilde değiştirin:
   - `storeId=1|whoami`
5. Değiştirilmiş isteği gönderin.
6. Yanıtın artık enjekte edilen komutun çıktısını içerdiğini gözlemleyin.
7. Dönen sunucu tarafı kullanıcı adının `peter-1uzI5L` olduğunu doğrulayın; bu işletim sistemi komut enjeksiyonunu kanıtlar.

## Kanıt

1) Normal stok kontrol akışı ve yakalanan `POST /product/stock` isteği:

![Burp Proxy’de yakalanan stok kontrol isteği](../../assets/imported/ps-os-command-injection-simple-case/01-stock-check-request-captured.png)

2) Payload enjekte edilmeden önceki temel ürün sayfası:

![Payload enjeksiyonundan önceki normal ürün sayfası](../../assets/imported/ps-os-command-injection-simple-case/02-baseline-product-page.png)

3) İstek Repeater’da `storeId=1|whoami` ile yeniden gönderiliyor ve yanıt `peter-1uzI5L` çıktısını
içeriyor:

![whoami çıktısını gösteren komut enjeksiyonu sonucu](../../assets/imported/ps-os-command-injection-simple-case/03-whoami-injection-result.png)

## Etki

İşletim sistemi komut enjeksiyonu, web uygulamasının güvenlik bağlamında keyfi komut çalıştırmaya izin verebilir. Gerçek
sistemlerde bu; gizli bilgi ifşasına, dosya erişimine, komut zincirlemeye, kalıcılığa veya host’un tamamen ele
geçirilmesine yol açabilir.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: Kullanıcı kontrollü girdi üzerinden doğrudan sunucu tarafı komut çalıştırma.

## Öneri

- Kullanıcı girdisini asla shell komutlarına eklemeyin.
- Mümkün olan her yerde shell çalıştırmayı güvenli API’lerle değiştirin.
- Sıkı bir girdi izin listesi uygulayın (`storeId` için yalnızca sayısal doğrulama beklenir).
- Uygulamayı gereken en düşük yetkiyle çalıştırın ve riskli çalıştırma yollarını yalıtın.

## Düzeltme nasıl test edilir

- `|whoami`, `;whoami`, `&&whoami` ve ters tırnak gibi payload’ları yeniden test edin ve reddedildiklerini veya düz
  girdi olarak işlendiklerini doğrulayın.
- Yalnızca beklenen sayısal `storeId` değerlerinin kabul edildiğini ve komut çıktısının asla yansıtılmadığını doğrulayın.

## Yeniden Test Planı

- `|whoami`, `;whoami`, `&&whoami` gibi payload’ları yeniden gönderin ve reddedildiklerini veya düz girdi olarak ele alındıklarını doğrulayın.
- Yalnızca beklenen `storeId` değerlerinin kabul edildiğini ve komut çıktısının asla yansıtılmadığını doğrulayın.
