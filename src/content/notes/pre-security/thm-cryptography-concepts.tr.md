---
title: "Kriptografi Kavramları"
description: "İlk ekran görüntüsü kriptografiyi gizli dinleme ve verinin kurcalanması risklerine bir yanıt olarak çerçeveliyor. Önemli çıkarım şu: kripto sadece \"metni gizlemek\" değil; güvenlik hedefleri olan kontrollü bir dönüşüm sürecidir."
---

## Yönetici Özeti
- Bu oda kriptografinin pratik amacını tanıtıyor: aktarımdaki ve depolanan verinin gizliliğini, bütünlüğünü ve özgünlüğünü korumak.
- Düz metin ile şifreli metin arasındaki farkı, temel şifreleme akışını ve yaygın algoritma ailelerini açıklıyor.
- AppSec için bu; güvenli oturumları, parola saklamayı, token imzalarını ve TLS güven zincirlerini anlamak açısından kilit bir temel.

## Adım Adım Çözüm (Kanıt + Analiz)

### 1) Kriptografinin temelleri ve tehdit çerçevesi
![M7-02-1 giriş](../../../assets/imported/thm-cryptography-concepts/M7-02-1.png)
İlk ekran görüntüsü kriptografiyi gizli dinleme ve verinin kurcalanması risklerine bir yanıt olarak çerçeveliyor. Önemli çıkarım şu: kripto sadece "metni gizlemek" değil; güvenlik hedefleri olan kontrollü bir dönüşüm sürecidir.

### 2) Düz metin -> şifreleme -> şifreli metin modeli
![M7-02-2 temel akış](../../../assets/imported/thm-cryptography-concepts/M7-02-2.png)
Bu bölüm temel akışı görselleştiriyor: okunabilir girdi, okunamaz bir çıktıya şifreleniyor. Bu eşleme önemli, çünkü her güvenli protokol (HTTPS, VPN tünelleri, güvenli mesajlaşma) tam olarak bu dönüşüm modeline dayanıyor.

### 3) Anahtarlar ve kontrollü şifre çözme mantığı
![M7-02-3 anahtar kavramı](../../../assets/imported/thm-cryptography-concepts/M7-02-3.png)
Burada oda, şifrelemenin gücünün algoritmanın gizliliğine değil, anahtarın kontrolüne bağlı olduğunu vurguluyor. AppSec açısından anahtar yaşam döngüsü (üretim, saklama, rotasyon, iptal) çoğu zaman algoritma seçiminden daha kritiktir.

### 4) Simetrik kriptografinin yorumlanması
![M7-02-4 simetrik](../../../assets/imported/thm-cryptography-concepts/M7-02-4.png)
Bu ekran görüntüsü aynı anahtarla şifreleme/şifre çözme davranışını ele alıyor. Avantajı hız; bu yüzden simetrik kripto toplu veri için yoğun şekilde kullanılıyor. Zorluğu ise güvenli anahtar değişimi; bu da dağıtık sistemlerde bir tasarım riskine dönüşüyor.

### 5) Asimetrik kriptografinin yorumlanması
![M7-02-5 asimetrik](../../../assets/imported/thm-cryptography-concepts/M7-02-5.png)
Bu kısım açık/özel anahtar ayrımını tanıtıyor. Daha güvenli anahtar dağıtımını destekliyor ve kimlik doğrulama kalıplarını mümkün kılıyor. TLS handshake’leri, sertifika güveni ve birçok güvenli kimlik doğrulama akışı için temel niteliğinde.

### 6) Hash’leme ve bütünlük doğrulama
![M7-02-6 hash’leme](../../../assets/imported/thm-cryptography-concepts/M7-02-6.png)
Ekran görüntüsü, veri bütünlüğünü doğrulamanın bir yolu olarak tek yönlü hash’lemeyi öne çıkarıyor. Kilit nokta: hash’ler geri döndürülebilir şifreleme değildir. Güvenli mühendislikte hash’ler kurcalama tespiti ve parola doğrulama için kullanılır (uygun salt ve güçlü algoritmalarla).

### 7) İmzalar, özgünlük ve güven
![M7-02-7 imzalar](../../../assets/imported/thm-cryptography-concepts/M7-02-7.png)
Bu bölüm özgünlük doğrulama mantığını gösteriyor: kaynağın kimliğini ve mesajın bütünlüğünü kanıtlamak. Pratik AppSec iş akışlarında dijital imzalar; yazılım güncellemelerine duyulan güvenin, JWT tarzı imzalama modellerinin ve güvenli belge doğrulamanın temelini oluşturur.

### 8) Pratik alıştırma ve kavram kontrolleri
![M7-02-8 pratik](../../../assets/imported/thm-cryptography-concepts/M7-02-8.png)
Pratik kontrol noktası, öğrencinin her işlemi (şifrele/şifre çöz/hash’le/doğrula) doğru eşleyip eşleyemediğini test ediyor. Bu önemli, çünkü gerçek projelerde terimlerin yanlış kullanılması çoğu zaman hatalı implementasyonlara ve yanlış güvenlik varsayımlarına yol açıyor.

### 9) Kriptografi zihniyetinin son pekişmesi
![M7-02-9 tamamlama](../../../assets/imported/thm-cryptography-concepts/M7-02-9.png)
Son ekran görüntüsü odanın mantığını pekiştiriyor: doğru hedef için doğru yapı taşını seç (gizlilik mi, bütünlük mü, özgünlük mü). Bu karar verme zihniyeti, doğrudan güvenli sistem tasarımına ve AppSec inceleme işlerine aktarılıyor.

## Önemli Çıkarımlar
- Kriptografi hedef odaklıdır: gizlilik, bütünlük, özgünlük.
- Şifreleme, hash’leme ve imzalar farklı güvenlik problemlerini çözer ve kavramsal olarak birbirine karıştırılmamalıdır.
- Güvenli anahtar yönetimi, gerçek dünyada kripto güvenliğinin merkezindedir.
- Bu kavramlar doğrudan TLS, imzalı token’lar ve parola koruma iş akışları gibi web güvenliği kontrollerine karşılık gelir.

---

- [TryHackMe odası](https://tryhackme.com/room/cryptographyconcepts)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M7-02-Cryptography_Concepts.md)
