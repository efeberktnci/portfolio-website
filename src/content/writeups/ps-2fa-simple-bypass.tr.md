---
title: "Basit 2FA atlatma"
description: "Uygulama kullanıcı adı/parola adımından sonra ikinci faktörü doğru şekilde istiyor, ancak /my-account erişimini sunucu tarafındaki “2FA tamamlandı” durumuna bağlamıyor. Pratikte bu, oturumun çok erken kullanılabilir hâle gelmesi demek."
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy lab örneği
- Kapsam: Yalnızca lab ortamı (gerçek hedef yok)
- Tarih: 2026-05-11

## Lab Açıklaması

Bu lab parola ile girişten sonra iki faktörlü kimlik doğrulama adımı uyguluyor, ancak uygulama kimliği doğrulanmış hesap
sayfasını sunmadan önce bu adımın tamamlanmasını tutarlı şekilde zorunlu kılmıyor.

Amaç: Carlos’un 2FA kodunu girmeden hesabına erişmek.

## Genel Bakış (neden çalışıyor)

Uygulama kullanıcı adı/parola adımından sonra ikinci faktörü doğru şekilde istiyor, ancak `/my-account` erişimini sunucu
tarafındaki “2FA tamamlandı” durumuna bağlamıyor. Pratikte bu, oturumun çok erken kullanılabilir hâle gelmesi demek.

Bu lab’daki kilit gözlem şu: önce kendi kullanıcımızla giriş yapıp 2FA’yı normal şekilde tamamlayabilir ve hesap
sayfasının tam URL kalıbını (`/my-account?id=<username>`) öğrenebiliriz. Ardından Carlos olarak giriş yaparken 2FA
ekranında durur ve aynı URL kalıbını Carlos’un tanımlayıcısıyla tekrar kullanırız. Backend 2FA kontrol noktasını sıkı
şekilde uygulamadığı için kurbanın hesap sayfası yine de yükleniyor.

## Özet

Uygulama giriş sırasında 2FA’yı zorunlu tutuyor, ancak giriş sonrası hesap sayfası (`/my-account`) ikinci faktör
doğrulanmadan önce de doğrudan istenebiliyor. Sonuç olarak geçerli kimlik bilgilerine sahip bir saldırgan 2FA’yı atlatıp
kurbanın hesabına erişebiliyor.

## Yeniden Üretme Adımları

1. Kendi hesabınla giriş yap (`wiener:peter`).
2. Lab içindeki e-posta istemcisini aç, 4 haneli güvenlik kodunu al ve normal 2FA akışını tamamla.
3. Giriş başarılı olduktan sonra `My account` sayfasını aç ve hesap sayfasının URL kalıbını gözlemle:
   - `/my-account?id=<username>`
4. Kendi hesabından çıkış yap.
5. Bu sefer kurbanın kimlik bilgileri olan `carlos:montoya` ile tekrar giriş yap.
6. Uygulama 2FA kodunu istediğinde **hiçbir** kod girme.
7. Hâlâ 2FA kontrol noktasındayken adres çubuğundaki URL’yi elle değiştir:
   - bilinen `/my-account?id=...` kalıbını tekrar kullan
   - kendi tanımlayıcını kurbanın tanımlayıcısıyla değiştir, örneğin `id=carlos`
8. Sayfayı yükle ve 2FA tamamlanmadan Carlos’un hesap sayfasına erişilebildiğini doğrula.

## Saldırı Anlatımı

Bu atlatma, uygulama katı bir sunucu taraflı yetkilendirme durumu yerine kullanıcının gezinme akışına güvendiği için
çalışıyor. Güvenli bir tasarımda parola adımına ulaşmak, kimliği doğrulanmış sayfalara erişmek için yeterli olmamalı;
oturum, 2FA açıkça tamamlanana kadar kısıtlı kalmalı.

Bu lab’da normal akış ihtiyacımız olan her şeyi veriyor:
- kendi girişimiz, geçerli bir 2FA sonrası hesap URL’sinin neye benzediğini gösteriyor,
- kurbanın girişi, parolanın kabul edildiğini kanıtlıyor,
- ve 2FA ekranı, hesap sayfasına hâlâ doğrudan erişilebilmesine rağmen sahte bir koruma hissi yaratıyor.

## Kanıtlar

1) Kendi girişimiz, kod gönderilmeden önce 2FA kontrol noktasına ulaşıyor:

![İlk giriş adımından sonra gösterilen 2FA ekranı](../../assets/imported/ps-2fa-simple-bypass/02-2fa-01-2fa-prompt.png)

2) 2FA güvenlik kodunu lab içi e-posta istemcisinden alıyor ve kendi hesabımız için normal akışı tamamlıyoruz:

![2FA güvenlik kodunu içeren e-posta istemcisi](../../assets/imported/ps-2fa-simple-bypass/02-2fa-02-email-code.png)

3) Ardından Carlos olarak giriş yapmayı deniyoruz. Parola adımı başarılı oluyor ve uygulama bizi 2FA ekranına yönlendiriyor:

![Kurbanın kimlik bilgileriyle giriş (carlos)](../../assets/imported/ps-2fa-simple-bypass/02-2fa-03-login-carlos-creds.png)

4) Hâlâ kurbanın 2FA kontrol noktasındayken, giriş sonrası hesap URL formatını zaten biliyoruz ve tekrar kullanabiliyoruz:

![Kurban olarak giriş yaptıktan sonraki 2FA adımı URL’si](../../assets/imported/ps-2fa-simple-bypass/02-2fa-04-carlos-2fa-url.png)

5) Kurban için hiçbir 2FA kodu gönderilmemesine rağmen `/my-account?id=carlos` adresine doğrudan gitmek çalışıyor:

![Doğrudan hesap sayfasına giderek atlatma](../../assets/imported/ps-2fa-simple-bypass/02-2fa-05-bypass-my-account.png)

6) Sonuç: Carlos’un hesap sayfası açığa çıkıyor; bu da 2FA’nın doğrudan URL erişimiyle atlatılabildiğini doğruluyor:

![Kurbanın hesap sayfası yüklendi (atlatma doğrulandı)](../../assets/imported/ps-2fa-simple-bypass/02-2fa-06-carlos-account-page.png)

## Etki

2FA atlatma, ikinci faktörü etkisiz hâle getiriyor. Phishing, kimlik bilgisi tekrar kullanımı, password spraying veya
önceki bir sızıntı yoluyla geçerli kimlik bilgilerine zaten sahip olan herhangi bir saldırgan, tek kullanımlık güvenlik
koduna sahip olmadan kurbanın hesabına erişebiliyor.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: Temel bir kimlik doğrulama savunması tamamen atlatılıyor ve doğrudan hesap ele geçirmeye olanak tanıyor.

## Öneriler

- Kimliği doğrulanmış oturuma sunucu tarafında bir `2FA-complete` durumu bağla.
- Bu durum açıkça ayarlanana kadar kimliği doğrulanmış sayfalara erişimi engelle.
- Kullanıcının gezinme akışına güvenmek yerine her hassas istekte yetkilendirmeyi yeniden kontrol et.
- Tamamlanmamış 2FA oturumlarında doğrudan URL erişimi için entegrasyon testleri ekle.

## Düzeltme nasıl test edilir

- 2FA’yı tamamlamadan `/my-account` adresine erişmeyi dene ve isteğin reddedildiğini veya yönlendirildiğini doğrula.
- Atlatma denemesini yeni bir sekmede ve URL’yi elle düzenleyerek tekrarla.
- Hesap sayfasının yalnızca başarılı ikinci faktör doğrulamasından sonra erişilebilir olduğunu doğrula.

## Yeniden Test Planı

- Oturum `2FA-complete` olarak işaretlenene kadar `/my-account` adresine erişilemediğini doğrula.
- Hesap sayfasını yeni sekmede açmanın, URL’yi elle değiştirmenin veya isteği tekrar göndermenin tutarlı şekilde
  başarısız olduğunu doğrula.
