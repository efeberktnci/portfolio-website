---
summary: "Bir nginx sitesinde dizin kaba kuvveti, varsayılan kimlik bilgileriyle açılan bir yönetim paneli ortaya çıkarıyor."
techniques: ["Gobuster ile web dizin keşfi", "Gizli admin.php dosyasını bulma", "Varsayılan kimlik bilgileriyle giriş"]
---

Preignition, `80/tcp` üzerinde varsayılan görünümlü bir **nginx 1.14.2** sayfası sunuyor. **Gobuster** ile yolları kaba kuvvetle denemek `/admin.php`’yi buluyor: varsayılan kimlik bilgilerini kabul eden bir yönetim konsolu.

**Ne öğretiyor:** görünen web sitesinin nadiren sitenin tamamı olduğunu — gizli yollar kelime listeleriyle bulunur ve yönetim panelleri yüksek değerli hedeflerdir.

**Çözüm:** yönetim arayüzlerini herkese açmayın, varsayılan kimlik bilgilerini değiştirin ve yönetim yollarını web sunucusu seviyesinde IP veya kimlik doğrulamayla kısıtlayın.
