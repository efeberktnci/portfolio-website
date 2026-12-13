---
summary: "LFI, Responder ile yakalanan hash, John, WinRM."
techniques: ["/etc/hosts ile sanal host çözümleme", "Sayfa parametresi üzerinden Local File Inclusion", "Responder ile NetNTLMv2 yakalama", "John the Ripper ile hash kırma", "WinRM üzerinden uzaktan erişim"]
---

Starting Point'teki Windows makineleri arasında en çok keyif aldığım buydu. IP'ye girince site `unika.htb`'ye yönlendiriyordu, önce `/etc/hosts`'a ekleyip öyle açtım. Dil seçimi `index.php?page=` üzerinden dosya çağırıyordu; bunu görünce bir path traversal denedim ve Windows'un hosts dosyası ekrana geldi. LFI'ı bulduğum an "tamam, buradan bir şey çıkar" dedim.

Asıl hoşuma giden kısım sonrasıydı. Parametreye dosya yolu yerine kendi makinemi `//<vpn-ip>/somefile` diye verdim, sunucu bana SMB ile bağlanmaya çalıştı ve Responder Administrator'ın NetNTLMv2 hash'ini yakaladı. Bir web sayfasındaki basit bir açıktan Windows hesabına bu kadar düz bir yoldan gidilebilmesi beni gerçekten şaşırttı. Hash'i rockyou ile John'a verdim, şifre kısa sürede çıktı. 5985'te WinRM açıktı, Evil-WinRM ile Administrator olarak bağlandım ve bayrağı aldım.

Bu makineden sonra LFI'a sadece "dosya okuma" olarak bakmayı bıraktım.
