---
summary: "Anonim FTP, keşifle bulunan bir web giriş sayfasını açan kullanıcı adı ve parola listesini sızdırıyor."
techniques: ["Anonim FTP erişimi", "Kimlik bilgisi içeren dosyaları indirme", "Web dizin keşfi", "Sızan kimlik bilgilerini giriş sayfasında yeniden kullanma"]
---

Crocodile iki servisi birbirine zincirliyor. **Anonim FTP** kullanıcı adları ve parolalar içeren dosyaları açığa çıkarıyor; **web keşfi** Apache sitesinde bir giriş sayfası buluyor; sızan kimlik bilgileri de o sayfayı açıyor.

**Ne öğretiyor:** bulguların nadiren tek başına durduğunu — bir servisten bilgi toplayıp başka bir servise karşı kullandığınızı.

**Çözüm:** anonim FTP olmasın, kimlik bilgileri asla paylaşılan dosyalarda tutulmasın ve benzersiz, güçlü parolalar zorunlu olsun.
