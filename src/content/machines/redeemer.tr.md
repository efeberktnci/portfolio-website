---
summary: "6379/tcp üzerinde kimlik doğrulamasız bir Redis sunucusu — bağlan, veritabanını seç, anahtarı oku."
techniques: ["Tam TCP port taraması", "redis-cli ile bağlanma", "Anahtar alanlarını ve anahtarları listeleme"]
---

Redeemer, `6379/tcp` üzerinde kimlik doğrulaması olmayan bir **Redis** bellek içi veritabanı çalıştırıyor. 6379 Nmap’in varsayılan popüler portları arasında olmadığından onu yalnızca tam bir port taraması buluyor.

**Ne öğretiyor:** `-p-` seçeneğinin neden önemli olduğu, Redis ile nasıl konuşulacağı (`INFO`, `SELECT`, `KEYS *`, `GET`) ve “şirket içi” veri depolarının çoğu zaman ağdan erişilebilir hâle geldiği.

**Çözüm:** Redis’i localhost’a bağlayın, parola zorunlu kılın (`requirepass` / ACL’ler) ve portu güvenlik duvarıyla kapatın.
