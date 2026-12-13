---
description: "Anonim FTP, keşifle bulunan bir web giriş sayfasını açan kullanıcı adı ve parola listesini sızdırıyor."
---

## Tamamlama kanıtı

![Crocodile tamamlama kanıtı](../../assets/imported/htb-crocodile/03-completion-proof.png)

## Genel bakış

Crocodile, FTP ve web keşfi bulgularını birbirine bağlamaya odaklanan, Very Easy zorluktaki bir Hack The Box Starting Point makinesi. İnceleme; anonim FTP erişimini, dosyaların yerele alınmasını ve bir web giriş sayfasının keşfini içeriyordu.

## Amaç

Amaç; açık servisleri belirlemek, anonim FTP üzerinden erişilebilen bilgileri incelemek, ilgili web giriş sayfasını bulmak ve elde edilen bilgilerle laboratuvarı tamamlamaktı.

## Kapsam ve kanıt

Bu writeup, yetkili Hack The Box Starting Point hedefine karşı yapılan çalışmayı belgeliyor. Hedef adresleri, kimlik bilgileri, elde edilen parolalar ve bayrak bilerek yer almıyor.

## İnceleme süreci

### 1. Servis keşfi

Hedefin açık saldırı yüzeyini anlamak için tam bir TCP servis taramasıyla başladım:

```bash
nmap -Pn -sV -sC -p- <target-ip>
```

Tarama TCP 21’de FTP, TCP 80’de HTTP tespit etti. FTP `vsftpd 3.0.3` olarak raporlandı, web servisi ise kendini Apache HTTP Server olarak tanıttı. Tarama anonim FTP girişine izin verildiğini de gösterdi; bu yüzden ilk incelenecek servis FTP oldu.

![Servis taraması ve alınan FTP dosyaları](../../assets/imported/htb-crocodile/01-ftp-files-and-nmap.png)

### 2. Anonim FTP erişimi

FTP servisine bağlanıp anonim hesabı denedim:

```bash
ftp <target-ip>
```

Kullanıcı adı olarak `anonymous` girdikten sonra sunucu başarılı giriş yanıtı döndürdü. Uzak dizini listeledim:

```text
ftp> ls
```

Listede iki dosya vardı:

```text
allowed.userlist
allowed.userlist.passwd
```

Dosya adları, anonim paylaşımın hesap bilgilerini açığa çıkardığını düşündürüyordu. Dosyaları yerelde incelemek için indirdim:

```text
ftp> get allowed.userlist
ftp> get allowed.userlist.passwd
```

Elde edilen kimlik doğrulama bilgileri bu writeup’ta yer almıyor.

### 3. Web dizin keşfi

Uygulamanın giriş noktalarını belirlemek için yaygın web yollarını ve PHP dosyalarını taradım:

```bash
gobuster dir -u http://<target-ip> \
  -w /usr/share/wordlists/dirb/common.txt \
  -x php
```

Tarama; `login.php`, `logout.php`, `config.php`, `dashboard/`, `assets/`, `css/`, `fonts/` ve `js/` dahil birkaç yol döndürdü. Önemli keşif, web kimlik doğrulama arayüzünü sağlayan `login.php` oldu.

Gobuster sonuçları, yanıt kodlarının neden bağlamla birlikte okunması gerektiğini de gösterdi: yönlendirmeler dizin yollarını işaret ediyordu, reddedilen yanıtlar kısıtlı kaynakları gösteriyordu ve gövdesi boş başarılı bir yanıt, işe yarar bir dosyanın açıkta olduğunu kanıtlamıyordu.

### 4. Giriş yapma ve laboratuvarı tamamlama

`login.php`’yi bulduktan sonra `allowed.userlist` içindeki kullanıcı adlarını `allowed.userlist.passwd` içindeki karşılık gelen parolalarla eşleştirdim. Listelerde bir `admin` hesabı vardı. Bu hesabı ve eşleşen parolasını kullanarak web sayfasından giriş yaptım. Kimliği doğrulanmış sayfa bayrağı gösterdi; Crocodile’ı tamamlamak için bayrağı gönderdim.

![Gobuster sonuçları ve kimliği doğrulanmış web sayfası](../../assets/imported/htb-crocodile/02-web-login-and-gobuster.png)

## Teknik analiz

Temel kavram, servisler arası keşifti. Anonim FTP, HTTP servisi incelenirken işe yarayan dosyaları açığa çıkardı. Yolun tamamı tek bir taramada görünmüyordu; FTP listesi, indirilen dosyalar ve web uygulamasının giriş uç noktası ilişkilendirilerek ortaya çıktı.

Bu görev, keşif çıktısını kanıt olarak ele almanın önemini de pekiştirdi. Servis sürümleri, anonim erişim, dosya adları, HTTP durum kodları ve yönlendirmelerin her biri bir sonraki inceleme adımını daralttı.

## Çıkarılan dersler

- Bir FTP servisi izin veriyorsa her zaman anonim erişimi deneyin.
- Açıktaki dosyaları yerelde inceleyin ve adlarını diğer servislerle ilişkilendirin.
- Uygulama giriş noktalarını bulmak için web dizin keşfi kullanın.
- HTTP durum kodlarını yanıt boyutu ve yönlendirme davranışıyla birlikte yorumlayın.
- Hedef kapsamını ve hassas değerleri herkese açık notların dışında tutun.

## Sonuç

Crocodile görevi başarıyla tamamlandı. Bayrak ve elde edilen kimlik doğrulama verileri burada yayımlanmıyor.
