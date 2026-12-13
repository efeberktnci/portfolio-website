---
summary: "RDP açık, Administrator’ın şifresi boş."
techniques: ["3389/tcp üzerindeki RDP’yi tespit etme", "xfreerdp ile bağlanma", "Varsayılan/boş kimlik bilgilerini deneme"]
---

`3389/tcp` üzerinde RDP açıktı. `xfreerdp /v:<target-ip> /u:Administrator` ile bağlanmayı denedim, şifre kısmını boş bıraktım.

Karşıma doğrudan Windows masaüstü geldi. Komut satırı yerine bir masaüstü görmek garip ama güzeldi; bayrak da masaüstündeki `flag` dosyasındaydı. Yönetici hesabının boş şifreyle uzaktan masaüstüne açık olması, listedeki en korkutucu hatalardan biri bence.
