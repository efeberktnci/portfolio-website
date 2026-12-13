---
description: "Bir rsync servisi anonim bir \"public\" modülü sunuyor — listele ve bayrağı kopyala."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-synced/01-completion-proof.png)

## Bayrağın alınması

![Rsync listesi, indirme ve bayrağın yerelde okunması](../../assets/imported/htb-synced/02-flag-retrieval.png)

## Ne yaptım

1. Kullanıcı adı veya parola vermeden rsync servisinin sunduğu modülleri listeledim:

   ```bash
   rsync --list-only rsync://<target-ip>/
   ```

   Servis, anonim paylaşım olarak tanımlanan `public` adlı bir modül sunuyordu. rsync modülü, servisin istemcilere açtığı adlandırılmış paylaşımdır.

2. Hiçbir şey indirmeden bu modülün içeriğini listeledim:

   ```bash
   rsync --list-only rsync://<target-ip>/public/
   ```

   Liste, paylaşımın kökünde `flag.txt` dosyasını gösterdi.

3. Dosyayı bulunduğum yerel dizine kopyaladım ve okudum:

   ```bash
   rsync rsync://<target-ip>/public/flag.txt .
   cat flag.txt
   ```

4. Görüntülenen bayrağı laboratuvarı tamamlamak için gönderdim.

`--list-only` seçeneği mevcut modülleri veya dosyaları listeler; sonraki `rsync` komutu ise aktarımı yapar. Bayrak değeri bu writeup’a yazılmadı.
