---
summary: "Bir rsync servisi anonim bir \"public\" modülü sunuyor — listele ve bayrağı kopyala."
techniques: ["rsync modüllerini listeleme", "Anonim rsync erişimi", "rsync ile uzak dosyaları kopyalama"]
---

Synced, `873/tcp` üzerinde bir **rsync servisi** çalıştırıyor. Modüllerini sormak, anonim paylaşım olarak tanımlanan `public` modülünü gösteriyor ve bayrak içinde duruyor.

**Ne öğretiyor:** rsync’in servis (daemon) modunun adlandırılmış modülleri nasıl yayımladığı ve kimlik bilgisi olmadan dosyaların nasıl listelenip çekileceği — anonim FTP veya SMB ile aynı örüntü, daha az bilinen bir protokolde.

**Çözüm:** her modül için kimlik doğrulamayı zorunlu kılın (`auth users` + `secrets file`) ve hangi makinelerin bağlanabileceğini kısıtlayın.
