---
summary: "FTP’de unutulan bir şifre politikası, SSH ve tünelle açılan PostgreSQL."
techniques: ["Anonim FTP keşfi", "Varsayılan parolayla password spraying", "SSH erişimi", "Yerel port yönlendirme", "PostgreSQL keşfi"]
---

Starting Point'te en çok adım içeren makinelerden biriydi ve her adım bir sonrakini açıyordu. Anonim FTP'de `mail_backup` klasöründe bir karşılama e-postası ve `password_policy.pdf` buldum. E-postada beş kullanıcı adı, PDF'te de yeni kullanıcılar için varsayılan bir şifre vardı.

Bu şifrenin hâlâ biri tarafından kullanılıp kullanılmadığını Hydra ile SSH'ye karşı denedim; `christine` hâlâ değiştirmemişti. İçeri girince `ss -tl` ile PostgreSQL'in sadece `127.0.0.1`'de dinlediğini gördüm. İlk kez gerçekten bir SSH tüneli kurdum (`ssh -L 1234:127.0.0.1:5432`) ve kendi makinemden `psql` ile bağlandım. `secrets` veritabanındaki `flag` tablosunda bayrak vardı. Tüneli kurup bağlantının geldiğini görmek bu makinedeki en tatmin edici an oldu.
