---
summary: "Anonim FTP’den çıkan kullanıcı listesi, Gobuster ile bulunan giriş sayfası."
techniques: ["Anonim FTP erişimi", "Kimlik bilgisi içeren dosyaları indirme", "Web dizin keşfi", "Sızan kimlik bilgilerini giriş sayfasında yeniden kullanma"]
---

Burada iki servisi birbirine bağlamam gerekti ve bu hoşuma gitti. Taramada FTP (`vsftpd 3.0.3`) ve Apache çıktı; nmap anonim FTP girişinin açık olduğunu da gösterdi. Fawn'dan aklımda kaldığı için ilk oraya baktım ve `allowed.userlist` ile `allowed.userlist.passwd` dosyalarını indirdim.

Ama bu bilgileri gireceğim bir yer yoktu. Gobuster'ı `-x php` ile çalıştırınca `login.php` çıktı. Listede `admin` vardı, onun şifresiyle giriş yaptım. Tek başına hiçbir servis yetmiyordu; asıl yol ikisini yan yana koyunca ortaya çıktı.
