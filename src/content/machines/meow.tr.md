---
summary: "Açık bırakılmış Telnet ve parolasız root hesabı: tara, bağlan, bayrağı oku."
techniques: ["Nmap ile port taraması", "23/tcp üzerindeki Telnet’i tanıma", "Boş root parolasıyla giriş"]
---

Meow, Starting Point’in ilk makinesi. Dışarıya tek bir servis açık — `23/tcp` üzerinde **Telnet** — ve `root` hesabı boş parolayı kabul ediyor.

**Ne öğretiyor:** temel keşif (neyin dinlediğini bul), ardından gerçek dünyadaki en yaygın hata: varsayılan veya boş kimlik bilgileriyle açık duran bir uzaktan giriş servisi. Telnet ayrıca parolalar dahil her şeyi açık metin olarak gönderir.

**Çözüm:** Telnet’i tamamen kapatın, anahtar tabanlı kimlik doğrulamayla SSH kullanın ve hiçbir zaman boş parolalı hesap bırakmayın.
