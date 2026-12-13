---
description: "Anonim FTP varsayılan parola politikasını sızdırıyor, SSH bu parolayla açılıyor ve yerel bir tünel PostgreSQL’i ortaya çıkarıyor."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-funnel/01-completion-proof.png)

Funnel’ı HTB Starting Point’te tamamladım. Aşağıdaki adımlar topladığım kanıtları ve her gözlemin beni bir sonraki adıma nasıl götürdüğünü belgeliyor.

## Genel bakış

Funnel; FTP keşfi, kimlik bilgisi hijyeni, SSH erişimi, yerel port yönlendirme ve PostgreSQL keşfini kapsayan bir Linux Starting Point laboratuvarı. Temel amaç, yalnızca hedefin loopback arayüzünden erişilebilen bir PostgreSQL servisine ulaşmaktı.

## Keşif

![Nmap servis taraması](../../assets/imported/htb-funnel/02-nmap-service-scan.png)

Tam bir TCP servis taramasıyla başladım:

```bash
nmap -Pn -p- -sV <target-ip>
```

Ekran görüntüsü TCP/21’de FTP, TCP/22’de SSH ve TCP/30718’de tanımlanamayan bir servis gösteriyor. Dosyaları bir sonraki adım için bağlam sağlayabileceğinden FTP ile başladım.

## Anonim FTP erişimi

![Anonim FTP keşfi ve dosya indirme](../../assets/imported/htb-funnel/03-anonymous-ftp-enumeration.png)

FTP’ye bağlanıp `anonymous` olarak giriş yaptım. İlk liste, izinlerinin başında `d` olan `mail_backup` öğesini gösterdi; yani bir dizindi. İçine girdim, `welcome_28112022` ve `password_policy.pdf` dosyalarını buldum ve ikisini de yerelde incelemek için indirdim.

```text
ftp <target-ip>
cd mail_backup
ls
get <filename>
```

## Kanıtların incelenmesi

![Hoş geldin e-postası](../../assets/imported/htb-funnel/04-welcome-email.png)

Hoş geldin e-postasını okudum ve beş alıcıyı not ettim: `optimus`, `albert`, `andreas`, `christine` ve `maria`. Bu bana doğrulanacak küçük ve belirli bir kullanıcı adı listesi verdi.

![Parola politikası](../../assets/imported/htb-funnel/05-password-policy.png)

Ardından parola politikasını okudum. Belge, yeni kullanıcılar için örnek bir varsayılan parola veriyor ve bunu hemen değiştirmelerini istiyordu. Beş hesaptan herhangi birinin hâlâ bu parolayı kullanıp kullanmadığını test ettim; belge tek başına birinin kullandığını kanıtlamıyordu.

## Kimlik bilgisi doğrulama

![Password spraying sonucu](../../assets/imported/htb-funnel/06-password-spray-result.png)

Beş kullanıcı adını `users.txt` dosyasına yazdım ve belgedeki parolayı SSH’a karşı denedim. Hydra tek bir geçerli giriş raporladı: `christine`. Bu sonuç, varsayılan parolanın bu hesap için hâlâ çalıştığını doğruladı.

```bash
printf '%s\n' optimus albert andreas christine maria > users.txt
hydra -L users.txt -p '<documented-default-password>' -t 1 ssh://<target-ip>
```

`-L` kullanıcı adı listesini, `-p` tek bir parolayı verir; `-t 1` ise denemeleri sırayla çalıştırır. Bu bir password spraying örüntüsüdür: tek bir aday parola birkaç hesapta denenir.

## SSH erişimi ve iç servis keşfi

![SSH erişimi](../../assets/imported/htb-funnel/07-ssh-access.png)

Doğrulanan kimlik bilgisiyle SSH üzerinden `christine` olarak giriş yaptım. `christine@funnel` komut istemi, sonraki komutların hedefte çalıştığını doğruladı. Ardından TCP dinleyicilerini listeledim:

```bash
ss -tl
```

![Loopback üzerindeki PostgreSQL dinleyicisi](../../assets/imported/htb-funnel/08-loopback-postgresql-listener.png)

Çıktı `127.0.0.1:postgresql` gösterdi. Burada `ss`, standart TCP port numarası olan 5432 yerine servis adını gösterdi. Ekran görüntüsünde ayrı bir sayısal port kontrolü yok; `ss -tln` bunu gösterirdi.

`127.0.0.1` hedefin loopback arayüzü olduğundan veritabanına Kali makinemden doğrudan erişilemiyordu. Uzaktan ulaşmak için bir SSH tüneli gerekiyordu.

## Yerel port yönlendirme

Kali’de yerel bir port açtım ve onu SSH üzerinden hedefin yalnızca loopback’e açık PostgreSQL dinleyicisine yönlendirdim:

```bash
ssh -L 1234:127.0.0.1:5432 <username>@<target-ip>
```

```text
Kali 127.0.0.1:1234  -->  SSH tüneli  -->  hedef 127.0.0.1:5432
```

![Yerel yönlendirme ve veritabanı listesi](../../assets/imported/htb-funnel/09-local-port-forwarding.png)

Ekran görüntüsündeki sol terminal, tüneli açık tutan SSH oturumunu gösteriyor. İkinci bir Kali terminalinden `psql` ile yönlendirilen yerel porta bağlandım:

```bash
psql -h 127.0.0.1 -p 1234 -U <username>
```

Veritabanlarını `\l` ile listeledim. Standart `postgres`, `template0` ve `template1` veritabanlarının yanında `christine` ve `secrets` vardı. `secrets` adı bir ipucuydu; bu yüzden adını bayrağın nerede olduğunun kanıtı saymak yerine onu inceledim.

## Veritabanı keşfi ve sonuç

`secrets` veritabanına geçtim. `\dt` bir `flag` tablosu gösterdi, `\d flag` ise metin türündeki `value` sütununu gösterdi. Ardından tablonun satırını okudum:

```sql
\c secrets
\dt
\d flag
SELECT * FROM flag;
```

![Son sorgu sonucu](../../assets/imported/htb-funnel/10-flag-query.png)

Ekran görüntüsü `SELECT * FROM flag;` sorgusunun `value` sütunundan tek bir satır döndürdüğünü gösteriyor. Değer görselde gizlendiği için burada yazmıyorum. Yukarıdaki tamamlama kanıtı laboratuvarı bitirdiğimi doğruluyor.

## Önemli çıkarımlar

- Anonim FTP, sonraki keşfe ciddi katkı sağlayan şirket içi belgeleri açığa çıkarabilir.
- Parola değişimi teknik olarak zorunlu kılınmadıkça bir varsayılan parola politikası etkisizdir.
- `127.0.0.1`’e bağlı bir servise dışarıdan erişilemez, ancak kimliği doğrulanmış bir SSH oturumu ona giden bir yol sağlayabilir.
- Yerel port yönlendirme, uzaktaki bir iç servisi seçilen yerel bir port üzerinden erişilebilir kılar.
- Veritabanı keşfi güvenilir bir sırayı izler: veritabanını belirle, tabloları listele, şemayı incele, ardından hedefli bir sorgu çalıştır.

## Savunma notları

- Belgelenmiş operasyonel bir gereksinim yoksa anonim FTP’yi kapatın.
- Hassas işe alım (onboarding) belgelerini açık dosya paylaşımlarının dışında tutun.
- İlk girişte parola değişikliğini zorunlu kılın ve tekrarlanan SSH kimlik doğrulama hatalarını izleyin.
- SSH erişimini onaylı kullanıcılar ve anahtarlarla sınırlayın; veritabanı servislerini yalnızca erişim gerektiren arayüzlere bağlı tutun.
