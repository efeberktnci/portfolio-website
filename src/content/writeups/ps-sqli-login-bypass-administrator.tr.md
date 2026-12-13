---
title: "Giriş işlevinde SQL enjeksiyonu zafiyeti"
description: "Giriş sorgusu, kullanıcı adı alanından gelen saldırgan kontrollü girdiyle güvensiz biçimde oluşturuluyor. Şunu göndererek:"
---

## Kapsam / Hedef
- Hedef: PortSwigger Web Security Academy laboratuvar örneği
- Kapsam: Yalnızca laboratuvar ortamı (gerçek hedef yok)
- Tarih: 2026-05-12

## Laboratuvar Açıklaması

Bu laboratuvar, giriş işlevinde bir SQL enjeksiyonu zafiyeti içeriyor.

Hedef: parolayı bilmeden `administrator` kullanıcısı olarak kimlik doğrulamak.

## Genel bakış (neden çalışıyor)

Giriş sorgusu, kullanıcı adı alanından gelen saldırgan kontrollü girdiyle güvensiz biçimde oluşturuluyor. Şunu göndererek:

`administrator'--`

payload, hedeflenen metni `administrator`’dan sonra kapatıyor ve parola kontrolü dahil sorgunun geri kalanını yorum
satırına çeviriyor. Arka uç sorgusu metin birleştirmeyle oluşturuluyorsa bu, normal kimlik doğrulamayı basit bir
SQLi tabanlı giriş atlatmaya dönüştürür.

## Özet

Giriş işlevi `username` parametresinde SQL enjeksiyonuna açık. Kullanıcı adı metnini sonlandırıp sorgunun geri kalanını
yorum satırına çevirerek uygulamayı, parola bilmeden `administrator` olarak kimlik doğrulamaya zorlayabiliyoruz.

## Yeniden Üretme Adımları

1. Giriş sayfasını açın.
2. `Username` alanına şunu girin:
   - `administrator'--`
3. Parola alanını boş bırakın veya herhangi bir değer girin.
4. Formu gönderin.
5. Uygulamanın sizi `administrator` olarak oturum açtırdığını doğrulayın.
6. Hesap sayfasının yüklendiğini ve laboratuvarın çözüldüğünü doğrulayın.

## Sorgu mantığı

Kavramsal olarak zafiyetli arka uç şuna benzer bir şey yapıyor olabilir:

```sql
SELECT * FROM users WHERE username = '<input>' AND password = '<input>'
```

Enjekte edilen kullanıcı adıyla ortaya çıkan mantık şuna eşdeğer hâle gelir:

```sql
SELECT * FROM users WHERE username = 'administrator'--' AND password = '<anything>'
```

Yorum dizisi orijinal sorgunun geri kalanını devre dışı bırakır; böylece parola koşulu artık uygulanmaz.

## Kanıt

1) `administrator'--` payload’ı doğrudan giriş formundaki kullanıcı adı alanına yazılıyor:

![Enjekte edilmiş kullanıcı adı payload’ını gösteren giriş formu](../../assets/imported/ps-sqli-login-bypass-administrator/02-01-login-payload-admin-comment.png)

2) Gönderimden sonra uygulama oturumu `administrator` olarak doğruluyor ve hesap sayfasını gösteriyor:

![administrator kullanıcı adını gösteren hesap sayfası](../../assets/imported/ps-sqli-login-bypass-administrator/02-02-admin-account-page.png)

## Etki

Kimlik doğrulama mantığındaki SQL enjeksiyonu, yönetici erişimi dahil tam hesap ele geçirmeye yol açabilir. Gerçek
uygulamalarda bu çoğu zaman uygulamanın tamamen ele geçirilmesi anlamına gelir.

## Önem Derecesi

- Derece: Kritik
- Gerekçe: Yönetici kullanıcı olarak kimlik doğrulama atlatma.

## Öneri

- Kimlik doğrulama için parametreli sorgular / hazır ifadeler (prepared statements) kullanın.
- SQL’i asla metin birleştirmeyle oluşturmayın.
- Güvenli parola işleme, hız sınırlama, izleme ve hesap koruma kontrolleri uygulayın.

## Düzeltme nasıl test edilir

- `administrator'--`, `' OR 1=1--` gibi klasik giriş payload’larını ve kodlanmış varyantlarını yeniden test edin.
- Arka ucun bunları düz girdi olarak ele aldığını ve parola kontrolünün atlatılamadığını doğrulayın.

## Yeniden Test Planı

- `administrator''--`, `' OR 1=1--` ve `admin'--` gibi payload’ların kimlik doğrulama davranışını değiştirmediğini doğrulayın.
- Arka ucun parametreli sorgular kullandığını ve kullanıcılara hiçbir SQL hatasının sızmadığını doğrulayın.
