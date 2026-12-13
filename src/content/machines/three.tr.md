---
summary: "Yazılabilir bir S3 bucket’ı ve web sunucusunda çalışan PHP."
techniques: ["Sanal host keşfi", "AWS CLI ile S3 kullanımı", "Yazılabilir bir bucket’a dosya yükleme", "Web sunucusu üzerinden komut çalıştırma"]
---

Bulutla ilgili ilk makinemdi. Sitenin `thetoppers.htb` olduğunu görüp `/etc/hosts`'a ekledim, sonra Gobuster ile sanal host taradım ve `s3.thetoppers.htb` çıktı. Sitenin dosyaları bu S3 uyumlu bucket'tan geliyordu.

AWS CLI'yi kendi endpoint'ine yönlendirince bucket'ı kimlik bilgisi olmadan listeleyebildim, sonra yazabildiğimi de gördüm. Küçük bir PHP dosyası yükleyip tarayıcıdan çağırınca sunucu onu çalıştırdı. Bir depolama alanının aynı zamanda çalıştırılabilir web kökü olması, bulut hatalarının ne kadar tehlikeli olabildiğini bana iyi gösterdi.
