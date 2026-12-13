---
title: "Intermediate Nmap"
description: "Bu CTF tarzı görev Nmap keşfini, netcat ile doğrudan bağlantıyı, SSH kimlik doğrulamasını ve temel Linux gezinmesini birleştiriyordu. Odanın ipucu, bir uzaktan erişim servisi için işe yarar bilgi verebilecek yüksek numaralı bir porta işaret ediyordu."
---

## Görevin tamamlanması
![Intermediate Nmap tamamlandı](../../assets/imported/thm-intermediate-nmap/M5-08-01.png)

Bu CTF tarzı görev Nmap keşfini, netcat ile doğrudan bağlantıyı, SSH kimlik doğrulamasını ve temel Linux gezinmesini birleştiriyordu. Odanın ipucu, bir uzaktan erişim servisi için işe yarar bilgi verebilecek yüksek numaralı bir porta işaret ediyordu. Bayrak gönderimi kabul edildi ve oda %100 tamamlandı. Aşağıdaki adımlar bu sonuca giden incelemeyi anlatıyor.

## 1) Tüm TCP portlarını tarama

Bu laboratuvar oturumunun hedefi `Hidden` idi. İpucu açıkça yüksek bir porttan bahsettiği için tarama tüm TCP port aralığını kapsadı:

```bash
nmap -sS -p- -T4 --open Hidden
```

`-sS` bir TCP SYN taraması seçer, `-p-` 1’den 65535’e kadar tüm portları kapsar ve `-T4` agresif zamanlama şablonunu seçer. `--open` gösterilen sonuçları açık veya muhtemelen açık portlarla sınırlar; taranan port aralığını daraltmaz.

Tarama üç açık TCP portu döndürdü:

| Port | Nmap servis etiketi |
|---|---|
| Hidden | ssh |
| Hidden/tcp | Hidden |
| Hidden/tcp | Hidden |

Kalan Hidden TCP portları kapalı olarak raporlandı. Bu komut servis sürüm tespiti içermediğinden servis etiketleri doğrulanmış kimlikler değil, porta dayalı ipuçlarıydı. Odanın yüksek port ipucuyla eşleştiği için bir sonraki kontrol için Hidden portu seçildi.

## 2) Servis yanıtını netcat ile okuma

```bash
nc Hidden Hidden
```

Netcat, seçilen porta bir TCP bağlantısı açtı. Servis `Hidden` ile başlayan bir mesaj, ardından `Hidden` için bir kullanıcı adı/parola çifti döndürdü. Bu, keşif sırasında bulunan uzaktan erişim servisine karşı denenecek kimlik bilgilerini sağladı.

İşe yarayan bulgu, servis yanıtının açığa çıkardığı bilgiydi. Parola tahminine gerek yoktu; görev kimlik bilgilerini bilerek bu bağlantı üzerinden erişilebilir kılmıştı. Parola Hidden. Tüm Hidden değerleri gizleme amaçlı yer tutuculardır.

## 3) SSH ile giriş yapma

```bash
ssh Hidden@Hidden
```

Laboratuvar host’u için ilk bağlantıdaki host anahtarı sorusunu kabul ettikten sonra, netcat’ten elde edilen parola parola istemine girildi. SSH yazılan parola karakterlerini göstermez; bu yüzden boş görünen girdi beklenen bir durumdu.

Hidden karşılama mesajı ve uzak shell istemi kimlik doğrulamanın başarılı olduğunu doğruladı. Bu noktadan sonra shell komutları hedefte `Hidden` olarak çalışıyordu. Erişim sağlanmıştı, ama oda hâlâ bayrağın bulunup gönderilmesini istiyordu.

## 4) Mevcut dizini ve gizli dosyaları kontrol etme

```bash
pwd
ls
ls -la
```

`pwd` `/home/Hidden` gösterdi. Dizin yalnızca gizli öğeler içerdiği için düz `ls` hiçbir şey listelemedi. `ls -la` ile `.bashrc`, `.bash_logout` ve `.profile` gibi dosyalar ile `.cache` dizini görünür hâle geldi.

Burada `-l` izinler, sahiplik ve boyut gibi ayrıntıları ister; `-a` ise nokta ile başlayan adları da dahil eder. Bu listede açıkça bayrak olduğu anlaşılan bir dosya yoktu; bu yüzden bir sonraki adım çevredeki dizin yapısını incelemekti.

## 5) Üst dizine bakma

```bash
ls ..
```

Üst dizin `Hidden` ve `Hidden` içeriyordu. Bu, incelenecek ikinci bir ev dizinini ortaya koydu. Gezinme adımı şuydu:

```bash
cd ../Hidden
ls -la
```

`..` üst dizin demektir; `../Hidden` ise onun `Hidden` alt dizinini ifade eder. `cd` ile dizin değiştirmek oturum açılmış hesabı değiştirmez. Bir dizin adını tek başına yazmak shell’in onu çalıştırmaya çalışmasına yol açar; `pwd` ise yalnızca mevcut konumu yazdırır. İkisi de `cd`’nin yerini tutmaz.

## 6) Bayrağı gönderme

Bayrak başarıyla gönderildi ve oda %100’e ulaştı. Bayrak, konumu ve son cevap Hidden.

Görev her bulguyu bir sonraki adıma bağladı: tam port taraması yüksek porttaki servisi ortaya çıkardı, servisin yanıtı kimlik bilgilerini verdi ve bu kimlik bilgileri yerel dosya keşfi için SSH erişimi sağladı.
