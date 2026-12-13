---
summary: "SQL injection ile şifresiz giriş: admin'#."
techniques: ["Giriş formunu tespit etme", "SQL enjeksiyonuyla giriş atlatma", "Sorguyu yorumlarla kesme"]
---

Karşımda düz bir giriş formu vardı. Kullanıcı adına `admin'#` yazdım, şifreye rastgele bir şey.

Tırnak kullanıcı adı metnini kapatıyor, `#` de MySQL'de satırın geri kalanını, yani şifre kontrolünü yorum satırına çeviriyor. Giriş başarılı oldu ve bayrak sayfada çıktı. SQL injection'ı daha önce okumuştum ama kendi elimle çalıştığını görmek bambaşkaydı.
