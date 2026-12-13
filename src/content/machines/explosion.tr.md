---
summary: "Administrator hesabının parolasının boş olduğu bir Windows makinesinde RDP."
techniques: ["3389/tcp üzerindeki RDP’yi tespit etme", "xfreerdp ile bağlanma", "Varsayılan/boş kimlik bilgilerini deneme"]
---

Explosion, `3389/tcp` üzerinde **Uzak Masaüstü** açık olan bir **Windows** makinesi. `Administrator` hesabı boş parolayla giriş yapıyor ve tam bir masaüstü veriyor.

**Ne öğretiyor:** keşif sırasında uzaktan yönetim servislerini tanıma ve Linux’tan `xfreerdp` ile RDP’ye bağlanma. Ayrıca yanlış yapılandırılmış tek bir yönetici hesabının ne kadar erişimi ele verdiğini gösteriyor.

**Çözüm:** güçlü parolalar, Network Level Authentication ve RDP’yi asla doğrudan dışarıya açmamak — bir VPN veya ağ geçidinin arkasına koyun.
