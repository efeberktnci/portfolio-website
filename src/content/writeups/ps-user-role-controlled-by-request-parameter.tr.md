---
title: "İstek parametresiyle kontrol edilen kullanıcı rolü"
description: "Yetkilendirme kararları sunucuda, kimliği doğrulanmış kullanıcının kimliğinden türetilmelidir. Bu laboratuvarda uygulama bir yönetici göstergesini kullanıcının kontrol ettiği bir yerde saklıyor ve ayrıcalıklı işlevleri sunarken bu değere güveniyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar `/admin` adresinde bir yönetim paneli sunuyor ve mevcut kullanıcının yönetici olarak ele alınıp alınmayacağına
istemcinin kontrol ettiği bir değerle karar veriyor.

Hedef: rol göstergesini manipüle etmek, yönetim paneline erişmek ve `carlos` kullanıcısını silmek.

## Genel bakış (neden çalışıyor)

Yetkilendirme kararları sunucuda, kimliği doğrulanmış kullanıcının kimliğinden türetilmelidir. Bu laboratuvarda uygulama
bir yönetici göstergesini kullanıcının kontrol ettiği bir yerde saklıyor ve ayrıcalıklı işlevleri sunarken bu değere güveniyor.
Tarayıcı çerezleri ve istek parametrelerini değiştirebildiği için saldırgan yönetici durumunu kolayca taklit edebiliyor.

## Özet

Uygulama `/admin` adresinde bir yönetim paneli sunuyor ve yöneticileri taklit edilebilir bir istemci tarafı değerle
(`Admin`) tanımlıyor. Bu değeri manipüle ederek normal bir kullanıcı yönetici işlevlerine erişip ayrıcalıklı işlemler yapabiliyor.

## Yeniden Üretme Adımları (üst düzey)

1. Verilen düşük yetkili `wiener:peter` kullanıcısıyla giriş yapın.
2. `/admin` adresine gidin ve varsayılan oturumla panele erişilemediğini doğrulayın.
3. Giriş akışını yakalayın veya yanıt çerezlerini inceleyin ve yönetici göstergesini bulun, örneğin `Admin=false`.
4. İstemci kontrollü değeri `Admin=true` olarak değiştirin.
5. Değiştirilmiş çerezle `/admin` adresini yeniden ziyaret edin.
6. Yönetim paneline artık erişilebildiğini doğrulayın ve `carlos` kullanıcısını silmek için kullanın.

## Kanıt

### Temel durum (yönetici olmayan)

```http
GET /admin HTTP/2
Host: <lab-host>
Cookie: Admin=false; session=<session>
```

Beklenen sonuç: oturum hâlâ yönetici olmayan olarak ele alındığı için erişim reddi veya yönlendirme.

### Yetki yükseltme (yönetici bayrağı manipülasyonu)

Giriş akışı taklit edilebilir bir yönetici göstergesi ayarlıyor:

```http
Set-Cookie: Admin=false; session=<session>
```

Bayrak değiştirildikten sonra:

```http
GET /admin HTTP/2
Host: <lab-host>
Cookie: Admin=true; session=<session>
```

Gözlemlenen sonuç: yönetim paneline erişilebiliyor ve `carlos` kullanıcısını silmek gibi ayrıcalıklı işlemlere izin veriliyor.

## Etki

Yönetici seviyesine yetki yükseltme. Gerçek bir uygulamada bu; hesap ele geçirmeye, yıkıcı işlemlere,
yapılandırma değişikliklerine ve geniş çaplı veri ifşasına yol açabilir.

## Önem Derecesi

- Derece: Yüksek
- Gerekçe: İstemci kontrollü yetkilendirme durumu üzerinden doğrudan yetki yükseltme.

## Öneri

- Çerezler, gizli alanlar veya sorgu parametreleri gibi istemci tarafı rol göstergelerine asla güvenmeyin.
- Yetkilendirmeyi sunucu tarafında, kimliği doğrulanmış kullanıcının kimliğine ve kayıtlı izinlerine göre zorunlu kılın.
- Yetki kontrollerini yalnızca arayüz bağlantılarına değil, her hassas uç noktaya uygulayın.
- Yalnızca yöneticiye açık rotalar ve işlemler için yetkilendirme odaklı birim/entegrasyon testleri ekleyin.

## Yeniden Test Planı

- İstemci kontrollü herhangi bir yönetici değerini değiştirmenin artık yetkilendirmeyi etkilemediğini doğrulayın.
- Yönetici olmayan kullanıcıların `/admin` ve ilgili yönetici işlemlerinde her zaman engellenmiş yanıt aldığını doğrulayın.

## Yönetici Özeti

Saldırgan, istemci kontrollü bir yönetici bayrağını değiştirerek yetki yükseltebiliyor. Bu, yönetim paneline erişim sağlıyor
ve diğer kullanıcıları silmek gibi ayrıcalıklı işlemlere izin veriyor. Sorun, uygulamanın yetkilendirmeyi sunucuda kimliği
doğrulanmış kullanıcıdan türetmek yerine tarayıcının verdiği bir değere güvenmesinden kaynaklanıyor. Çözüm, her hassas uç
noktada rol/izin kontrollerini sunucu tarafında zorunlu kılmak ve istemciye güvenen her türlü yönetici durumunu kaldırmak.
