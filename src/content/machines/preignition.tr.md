---
summary: "Dizin taramasıyla bulunan bir admin paneli."
techniques: ["Gobuster ile web dizin keşfi", "Gizli admin.php dosyasını bulma", "Varsayılan kimlik bilgileriyle giriş"]
---

`80/tcp` üzerinde `nginx 1.14.2` vardı ama ana sayfada işe yarar bir şey yoktu. İlk kez burada `gobuster dir` çalıştırdım, `dirb/common.txt` listesiyle.

`/admin.php` `200` döndü. Sayfayı açınca bir Admin Console girişi çıktı, giriş yapınca bayrak ekrandaydı. Gözle görünmeyen bir sayfanın bir kelime listesiyle bulunabilmesi, web'e bakışımı biraz değiştirdi; Gobuster'ı sonra Crocodile'da ve Three'de de kullandım.
