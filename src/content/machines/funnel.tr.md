---
summary: "Anonim FTP varsayılan parola politikasını sızdırıyor, SSH bu parolayla açılıyor ve yerel bir tünel PostgreSQL’i ortaya çıkarıyor."
techniques: ["Anonim FTP keşfi", "Varsayılan parolayla password spraying", "SSH erişimi", "Yerel port yönlendirme", "PostgreSQL keşfi"]
---

Funnel, içinde bir şirket içi e-posta ve varsayılan parolayı açığa çıkaran bir parola politikası PDF’i bulunan **anonim FTP** ile başlıyor. Kullanıcılardan biri parolasını hiç değiştirmemiş ve bu **SSH** erişimi sağlıyor. Makinede **PostgreSQL** yalnızca localhost’u dinliyor; bir **SSH yerel port yönlendirmesi** onu saldırgan makinesine taşıyor.

**Ne öğretiyor:** kimlik bilgisi hijyenindeki hatalar ve tünelleme — yalnızca içeriye açık servislere erişme.

**Çözüm:** ilk girişte parola değişikliğini zorunlu kılın, şirket içi belgeleri anonim paylaşımlardan uzak tutun ve localhost’ta bile veritabanı kimlik doğrulamasını zorunlu tutun.
