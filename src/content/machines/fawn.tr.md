---
summary: "vsFTPd 3.0.3 üzerindeki anonim FTP, bayrak dosyasını isteyen herkese veriyor."
techniques: ["Servis ve sürüm tespiti", "Anonim FTP girişi", "get ile dosya indirme"]
---

Fawn, `21/tcp` üzerinde **anonim giriş** açık bir **vsFTPd 3.0.3** çalıştırıyor ve bayrak paylaşımın kök dizininde duruyor.

**Ne öğretiyor:** bir taramadan sürüm bilgisinin nasıl okunacağı, FTP oturumlarının nasıl işlediği (`ls`, `get`, `bye`) ve anonim erişimin neden tek başına bir bulgu olduğu — o dizindeki her dosya herkese açıktır.

**Çözüm:** anonim FTP’yi kapatın; daha iyisi, FTP yerine SFTP kullanın.
