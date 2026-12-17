---
title: "Kriptografinin Temelleri"
description: "Kriptografi modülünün ilk odası: düz metin, şifreli metin ve anahtarlar, Sezar şifresi, simetrik ve asimetrik şifreleme ve bunların arkasındaki XOR ve modulo işlemleri."
---

## 1) Kriptografinin önemi
![01](../../../assets/imported/thm-cryptography-basics/M6-01-01.png)

Kriptografi, veri saklanırken ya da üçüncü tarafların bulunduğu ortamlarda iletilirken gizliliği, bütünlüğü ve kimlik doğrulamayı korur. Tamamlanan görev bu hedefleri günlük sistemlere bağlıyor: şifreli TryHackMe girişleri, SSH oturumları, bankacılık sertifikaları ve dosya hash'leri. Ayrıca ödeme kartı ve sağlık bilgileri gibi düzenlemeye tabi verilerin hem saklanırken hem de iletilirken korunması gerektiğini vurguluyor.

## 2) Düz metin, şifreli metin ve anahtarlar
![02](../../../assets/imported/thm-cryptography-basics/M6-01-02.png)

İlk diyagram şifreleme akışını gösteriyor: okunabilir düz metin (plaintext), bir anahtar ve şifreleme fonksiyonuyla birleşerek okunamayan şifreli metne (ciphertext) dönüşüyor. İkinci diyagram bu süreci tersine çeviriyor. Şifre (cipher) algoritmayı tanımlar; anahtar ise şifrelemeyi ve şifre çözmeyi kontrol eden gizli değerdir. Kabul edilen cevaplar, şifrelenmiş düz metin için `ciphertext`, dönüştürme işlemi için `encryption` terimlerini doğruluyor.

## 3) Sezar şifresi
![03](../../../assets/imported/thm-cryptography-basics/M6-01-03.png)

Sezar şifresi her harfi sabit sayıda konum kaydırır ve `Z`'den sonra tekrar `A`'ya döner. Şifreleme bir yöne kaydırır, şifre çözme aynı kaydırmayı ters yönde uygular. Diyagram üçlük bir kaydırmayı gösteriyor; ardından gelen alıştırma da olası kaydırmaları denemenin okunabilir metni geri getirebildiğini gösteriyor.

![04](../../../assets/imported/thm-cryptography-basics/M6-01-04.png)

İngiliz alfabesinde yalnızca 26 harf olduğu için Sezar şifresinde sıfırdan farklı yalnızca 25 kullanışlı kaydırma değeri vardır. Bu yüzden her kaydırmayı tek tek denemek pratiktir; bu da bu tarihi şifreyi modern güvenlik için uygunsuz kılar.

## 4) Simetrik şifreleme
![05](../../../assets/imported/thm-cryptography-basics/M6-01-05.png)

Simetrik şifreleme, hem şifreleme hem şifre çözme için tek bir ortak gizli anahtar kullanır. Hızlıdır, ama anahtarın gizli tutulması ve her alıcıya güvenli şekilde ulaştırılması gerekir. DES, 3DES ve AES simetrik algoritmalardır; DES artık kullanılmıyor, 3DES kullanımdan kaldırılıyor, AES ise 128, 192 veya 256 bit anahtarlarla güncel standart olmaya devam ediyor.

## 5) Asimetrik şifreleme
![06](../../../assets/imported/thm-cryptography-basics/M6-01-06.png)

Asimetrik şifreleme bir anahtar çifti kullanır. Gönderen, veriyi alıcının açık anahtarıyla (public key) şifreler; bu veriyi yalnızca alıcının özel anahtarı (private key) çözebilir. Bu, ortak gizli anahtarı dağıtma sorununu çözer ama simetrik şifrelemeden daha yavaştır. RSA ve ECC asimetrik sistemlerdir; Diffie-Hellman ise sonrasında simetrik şifrelemede kullanılacak ortak bir gizli değer oluşturabilen bir anahtar değişim protokolüdür.

## 6) XOR ve modulo işlemleri
![07](../../../assets/imported/thm-cryptography-basics/M6-01-07.png)

XOR ikili bitleri karşılaştırır: aynı bitler `0`, farklı bitler `1` verir. Geri alınabilir yapısı, simetrik şifrelemeyi anlatmak için onu kullanışlı kılar: aynı anahtarı ikinci kez uygulamak orijinal düz metni geri getirir. Ekran görüntüsü doğruluk tablosunu, bit bit XOR'u ve `C = P ⊕ K` ilişkisini kapsıyor.

![08](../../../assets/imported/thm-cryptography-basics/M6-01-08.png)

Modulo, bölmeden sonra kalanı verir. Tamamlanan sorular hem ikili XOR hem de modulo hesaplamalarını gösteriyor. Kriptografide modulo aritmetiği kullanışlıdır; çünkü birçok farklı girdi aynı kalanı verebilir ve bu yüzden orijinal girdi yalnızca kalandan tek başına geri elde edilemez.

---

- [TryHackMe odası](https://tryhackme.com/room/cryptographybasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M6-01-Cryptography_Basics.md)
