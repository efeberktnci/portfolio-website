---
title: "İstek parametresiyle kontrol edilen kullanıcı ID’si ve parola ifşası"
description: "Bu bir bozuk erişim kontrolü / IDOR tarzı sorun. Uygulama, kimliği doğrulanmış oturumu her zaman sunucu tarafında mevcut kullanıcının kendi profiline eşlemeli; bunun yerine bir istek parametresine güveniyor."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Laboratuvar Açıklaması

Bu laboratuvar, hangi hesap sayfasının gösterileceğine karar vermek için kullanıcının kontrol ettiği bir `id` parametresi kullanıyor. Hesap sayfası ayrıca
mevcut parola değerini HTML yanıtının içinde açığa çıkarıyor.

Hedef: yönetici hesap sayfasına erişmek, ifşa edilen parolayı elde etmek ve onu ayrıcalıklı erişim kazanmak için kullanmak.

## Genel bakış (neden çalışıyor)

Bu bir bozuk erişim kontrolü / IDOR tarzı sorun. Uygulama, kimliği doğrulanmış oturumu her zaman sunucu tarafında
mevcut kullanıcının kendi profiline eşlemeli; bunun yerine bir istek parametresine güveniyor. Hedef profil parola alanının
değerini de sızdırdığı için `id` değerini ayrıcalıklı bir kullanıcı adıyla değiştirmek anında bir hesap ele geçirme ilkeline dönüşüyor.

## Özet

Hesap sayfası, hangi kullanıcının verisinin yükleneceğine karar vermek için kullanıcının kontrol ettiği bir tanımlayıcı (`id`) kullanıyor. `id` değerini
`administrator` gibi daha ayrıcalıklı bir kullanıcıya ayarlayınca uygulama o kullanıcının mevcut parolasını HTML yanıtında sızdırıyor.

## Yeniden Üretme Adımları (üst düzey)

1. `wiener:peter` gibi düşük yetkili bir kullanıcıyla giriş yapın.
2. Normal hesap sayfasını açın ve isteğin bir `id` parametresi kullandığını gözlemleyin.
3. İsteği `GET /my-account?id=administrator` olarak değiştirin.
4. Yanıtı Burp’te inceleyin ve yönetici sayfasının yüklendiğini gözlemleyin.
5. Dönen HTML içinde parola alanının değerini bulun.
6. İfşa edilen yönetici parolasıyla giriş yapın ve laboratuvarın istediği ayrıcalıklı işlemi gerçekleştirin.

## Kanıt

İstek:
- `GET https://<lab-host>/my-account?id=administrator`

Ekran görüntüsü:

![/my-account?id=administrator isteğini gösteren Burp HTTP geçmişi](../../assets/imported/ps-user-id-controlled-by-request-parameter-with-password-disclosure/password-disclosure-burp-history.webp)

Yanıt örüntüsü:

```http
HTTP/2 200 OK
Content-Type: text/html; charset=utf-8

<p>Your username is: administrator</p>
...
<input required type="hidden" name="csrf" value="<csrf>">
<input required type=password name=password value='<password>'/>
```

## Etki

Kimlik bilgisi ifşası anında hesap ele geçirmeye olanak tanır. İfşa edilen hesap yönetici hesabıysa sonuç, tam
yetki yükseltme ve kısıtlı işlevlere erişimdir.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: Ayrıcalıklı bir hesabın parolasının doğrudan ifşası.

## Öneri

- Yetkilendirmeyi sunucu tarafında zorunlu kılın; kullanıcılar yalnızca kendi hesap verilerine erişebilsin.
- Parola alanlarını asla gerçek kimlik bilgileri veya gizli bilgilerle önceden doldurmayın.
- Parolaların hash’lenmiş olarak saklandığından ve istemciye asla geri gönderilmediğinden emin olun.
- Kullanıcı kontrollü tanımlayıcı manipülasyonunu (IDOR/BOLA) kapsayan erişim kontrolü testleri ekleyin.

## Yeniden Test Planı

- `/my-account?id=administrator` isteğinin yönetici olmayan kullanıcılar için engellenmiş bir yanıt döndürdüğünü doğrulayın.
- Parola alanlarının asla gerçek kimlik bilgisi değerleriyle doldurulmadığını doğrulayın.
