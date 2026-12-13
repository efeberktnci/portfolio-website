---
summary: "Starting Point’in ilk makinesi: açık Telnet, şifresiz root."
techniques: ["Nmap ile port taraması", "23/tcp üzerindeki Telnet’i tanıma", "Boş root parolasıyla giriş"]
---

Starting Point'e buradan başladım, o yüzden biraz heyecanlıydım. Taramada tek açık servis `23/tcp` üzerindeki Telnet'ti. Bağlandım, kullanıcı adına `root` yazdım, şifre sormadı bile.

İlk anda "bu kadar mı?" dedim ama sonra düşününce hoşuma gitti: gerçek hayatta da çoğu zaman olay bu kadar basit, birisi bir servisi açık unutuyor. Root'un home dizinini listeledim, `flag.txt` oradaydı.
