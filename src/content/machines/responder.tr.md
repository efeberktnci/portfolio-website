---
summary: "Bir Windows web uygulamasındaki LFI, sunucuyu Responder’a SMB bağlantısı kurmaya zorluyor; sızan NetNTLMv2 hash’i kırılınca WinRM girişi veriyor."
techniques: ["/etc/hosts ile sanal host çözümleme", "Sayfa parametresi üzerinden Local File Inclusion", "Responder ile NetNTLMv2 yakalama", "John the Ripper ile hash kırma", "WinRM üzerinden uzaktan erişim"]
---

Responder, `page` parametresi **Local File Inclusion**’a açık bir **Windows** web sunucusu. Parametreyi bir UNC yoluna (`//attacker/share`) yönlendirmek, sunucunun SMB üzerinden saldırgana kimlik doğrulaması yapmasına yol açıyor; **Responder** **NetNTLMv2** challenge-response’unu yakalıyor, **John the Ripper** onu kırıyor ve parola **WinRM** üzerinden çalışıyor.

**Ne öğretiyor:** bir web hatasının Windows ağlarında nasıl kimlik bilgisi hırsızlığına dönüştüğü, NTLM kimlik doğrulamasının nasıl yakalanabildiği ve kırılan kimlik bilgilerinin nasıl bir shell’e dönüştüğü.

**Çözüm:** dahil edilen yolları doğrulayın ve beyaz listeye alın, sunuculardan dışarıya giden SMB’yi engelleyin ve çevrimdışı kırmaya dayanıklı güçlü parolalar kullanın.
