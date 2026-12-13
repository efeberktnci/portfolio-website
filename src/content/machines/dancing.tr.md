---
summary: "Null oturuma izin veren bir SMB paylaşımına sahip Windows makinesi — paylaşımları listele, içeri gir, dosyayı al."
techniques: ["smbclient ile SMB paylaşımlarını listeleme", "Paylaşıma null oturumla erişim", "SMB üzerinden dosya indirme"]
---

Dancing, **SMB** servisini dışarıya açan bir **Windows** makinesi. Paylaşımları listelemek `ADMIN$`, `C$`, `IPC$` ve özel bir `WorkShares` paylaşımını gösteriyor — sonuncusu hiçbir kimlik bilgisi olmadan açılıyor.

**Ne öğretiyor:** `smbclient` ile SMB keşfi, yönetimsel paylaşımlarla kullanıcıların oluşturduğu paylaşımlar arasındaki fark ve dikkatsiz bir paylaşım izninin kullanıcı klasörlerini nasıl sızdırdığı.

**Çözüm:** paylaşımlardan misafir/anonim erişimi kaldırın ve izinleri kullanıcı veya grup bazında verin.
