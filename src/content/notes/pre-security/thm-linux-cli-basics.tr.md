---
title: "Linux CLI Temelleri"
description: "Açılış senaryosu bilerek gerçekçi tutulmuş: amirin acil bir devir notu bırakıyor ve senden bir terminal ekranından bağımsız olarak devam etmeni bekliyor. Bu, bağlamın eksik olduğu ve hızın önemli olduğu gerçek SOC/AppSec anlarını yansıtıyor."
---

## Yönetici Özeti
- Bu oda Linux terminal kullanımını sadece komut ezberi olarak değil, operasyonel bir iş akışı olarak öğretiyor.
- İçerik, yön bulmadan (`pwd`, `ls`, `cd`) keşfe (`find`) ve kanıt çıkarmaya (`cat`, sistem profilleme komutları) doğru ilerliyor.
- AppSec ve güvenlik mühendisliği için bu temel bir kas: host üzerinde hızlı gezinme, tekrarlanabilir kontroller ve doğrudan komut satırından güvenilir veri toplama.

## Walkthrough (Kanıt + Analiz)

### 1) Görev kurulumu: CLI okuryazarlığı güvenlik iş akışları için neden önemli
![M5-03-a Görev notu](../../../assets/imported/thm-linux-cli-basics/M5-03-a.png)

Açılış senaryosu bilerek gerçekçi tutulmuş: amirin acil bir devir notu bırakıyor ve senden bir terminal ekranından bağımsız olarak devam etmeni bekliyor. Bu, bağlamın eksik olduğu ve hızın önemli olduğu gerçek SOC/AppSec anlarını yansıtıyor.

Ekran, CLI’ı özgüven kazandıran bir yol olarak çerçeveliyor:
- dosya sisteminde dolaşmak,
- dosyaları okumak,
- işe yarar sistem bilgilerini toplamak,
- ve ham çıktıyı kararlara dönüştürmek.

Önemli mesaj şu: terminal çalışması "sadece ileri seviye" bir şey değil; teknik incelemenin varsayılan dili.

---

### 2) Ortamın açılması + bölünmüş görünümlü lab’da terminal çerçevesi
![M5-03-b Sanal ortam hazır](../../../assets/imported/thm-linux-cli-basics/M5-03-b.png)

Bu ekran görüntüsü, herhangi bir komut çalıştırılmadan önce makinenin durumunu (`Status: On`) doğruluyor. Bu sıra operasyonel olarak doğru: troubleshooting komutlarından önce hedefin erişilebilir olduğunu doğrula.

"Quick Note" bölümü, CLI’ın güvenlik çalışmalarında neden hâlâ baskın olduğunu açıklıyor:
- derin GUI gezinmesine göre daha az sürtünme,
- daha yüksek hassasiyet ve tekrarlanabilirlik,
- ve otomasyonla uyumluluk.

Profesyonel açıdan bu ekran kurulum hijyenini öğretiyor: lab bağlamını doğrula, hedefi doğrula, sonra komut odaklı keşfe başla.

---

### 3) Temel gezinme komutları: keşif temeli olarak `pwd` + `ls`
![M5-03-c Terminalle etkileşim](../../../assets/imported/thm-linux-cli-basics/M5-03-c.png)

Burada oda, terminalde durumsal farkındalığı tanımlayan ilk iki komutu tanıtıyor:
- `pwd` tam olarak şu an nerede olduğunu söyler.
- `ls` o konumdaki görünür öğeleri listeler.

Bu, dosya sistemi seviyesinde keşfin karşılığı. Herhangi bir şeyi düzenlemeden, çalıştırmadan ya da silmeden önce nerede olduğunu ve neyin mevcut olduğunu belirlersin. Ekran görüntüsü ayrıca gerçekçi kullanıcı home dizinlerini ve klasör isimlerini gösteriyor; bu da komut çıktısının bağlama bağlı olduğunu ve ezberlenmek yerine yorumlanması gerektiğini pekiştiriyor.

---

### 4) Detay ve gizli yüzeyin keşfi: `ls -l` ve `ls -al`
![M5-03-d Detaylı listeleme ve gizli dosyalar](../../../assets/imported/thm-linux-cli-basics/M5-03-d.png)

Bu kanıt, basit listelemeyi meta verilere dikkat eden bir incelemeye genişletiyor:
- `ls -l` izinleri, sahipliği, boyutu ve zaman damgalarını ekler.
- `ls -al` gizli girdileri (dotfile’ları) ortaya çıkarır; bunlara güvenlik incelemelerinde sıkça önem taşıyan ortam/yapılandırma dosyaları da dahildir.

Gizli dosyalarla ilgili not önemli: güvenlikle ilgili öğeler sıklıkla nokta ile başlayan dosyalarda bulunur. `-a`’yı atlamak, saldırı ya da savunma yüzeyinin bir kısmını kaçırmak demektir.

Gerçek değerlendirmelerde temel triyajın adli analize dönüşmeye başladığı yer burasıdır: artık sadece "isimleri görmüyorsun", meta verilerden güven ve davranış sinyallerini okuyorsun.

---

### 5) Dosya sisteminde gezinme + hedef arama akışı (`cd`, `..`, `find`)
![M5-03-e Dosyalar arasında gezinme ve dosya bulma](../../../assets/imported/thm-linux-cli-basics/M5-03-e.png)

Bu ekran görüntüsü pratik bir arama zincirini gösteriyor:
1. `cd` ile konum değiştir,
2. `cd ..` ile bir üst dizine çık,
3. `find` ile isme göre ara.

Asıl operasyonel fayda deterministik keşif. Dosya yollarını tahmin etmek yerine, tam yolu sisteme ürettiriyorsun. Bu insan hatasını azaltıyor ve adımlarını raporlarda ya da olay zaman çizelgelerinde tekrarlanabilir kılıyor.

Oda ayrıca dolaylı yoldan sabrı da öğretiyor: `find` dizinleri özyinelemeli olarak taradığı için zaman alabilir. Production host’larda bu beklenti yönetimi önemlidir.

---

### 6) Hedefi doğrulamak ve içeriği `cat` ile çıkarmak
![M5-03-f mission_brief.txt dosyasını okumak](../../../assets/imported/thm-linux-cli-basics/M5-03-f.png)

Dosyayı bulduktan sonra akış önce varlığını doğruluyor (`ls`), ardından içeriği `cat` ile çıkarıyor. Yan yana duran terminal kanıtı, gezinmenin ve okuma işleminin başarılı olduğunu teyit ediyor.

Bu, güvenlik çalışmaları için güçlü bir alışkanlık kalıbı:
- bul,
- konumu doğrula,
- içeriği oku,
- bir sonraki görevi kanıttan çıkar.

Görev notu, yapılandırılmış sistem raporu alanlarını (kullanıcı, kernel, disk, dağıtım) tanıtıyor; bu da işe alıştırma, operasyon ve olay müdahalesinde kullanılan gerçek host temel kontrol listelerini yansıtıyor.

---

### 7) Sistem profilleme aşaması: kimlik ve kernel bağlamı (`whoami`, `uname -a`)
![M5-03-g Sistemi incelemek](../../../assets/imported/thm-linux-cli-basics/M5-03-g.png)

Bu bölüm gezinmeden host profillemeye geçiyor. Gösterilen komutlar hemen yüksek değerli bağlam sağlıyor:
- `whoami` komutları hangi kimlikle çalıştırdığını doğrular.
- `uname -a` kernel/build/mimari bağlamını verir.

Ekran görüntüsündeki ayrıştırma özellikle faydalı, çünkü sadece çıktıyı yakalamayı değil, yorumlamayı öğretiyor. Hangi alanın hostname’e, kernel sürümüne ve mimariye karşılık geldiğini bilmek, komut sonuçlarını işe yarar sistem bilgisine dönüştüren şeydir.

AppSec iş akışlarında bu, davranışı ortam kısıtlarıyla (mimari, kernel soyu vb.) ilişkilendirirken işe yarıyor.

---

### 8) Dağıtım meta verileri + bağımsız mini görev
![M5-03-h os-release ve mini görev](../../../assets/imported/thm-linux-cli-basics/M5-03-h.png)

`os-release` çıktısı standartlaştırılmış dağıtım meta verileri (isim, versiyon, kod adı, URL’ler) veriyor; bu çoğu zaman tek başına genel kernel çıktısından daha net. Paket yönetimi beklentileri, destek süreleri ve uyumluluk varsayımları için faydalı.

Alttaki mini görev pedagojik olarak güçlü: adım adım kaşıkla beslemeyi bırakıp önceki temel komutları bağımsız olarak zincirlemeni istiyor (`find` → `cd` → `cat`). Pratik CLI yetkinliği tam olarak böyle gelişir.

---

### 9) Bölünmüş kanıtla görev sonu doğrulaması
![M5-03-i Son sorular ve terminal kanıtı](../../../assets/imported/thm-linux-cli-basics/M5-03-i.png)

Bu ekran tamamlama disiplinini gösteriyor: solda soru paneli, sağda ham terminal kanıtı. Cevapların tahmine değil, gerçek komut çıktısına dayandığını gösteriyor.

Profesyonel ortamlarda bu “iddia + kanıt” eşleşmesi şart. Dokümantasyon kalitesini güçlendirir ve inceleme ya da devir teslim sırasında belirsizliği azaltır.

---

### 10) Operasyonel kapanış: ilk gün komut zincirinden gelen özgüven kilometre taşı
![M5-03-j Tamamlanma kanıtı](../../../assets/imported/thm-linux-cli-basics/M5-03-j.png)

Son ekran görüntüsü odanın tüm yolculuğunu özetliyor: belirsizlikle başlayıp gezinme, keşif ve sistem profilleme boyunca başarılı komut zincirleriyle bitiyor.

Burada kazanılan şey sadece Linux sözdizimi değil. Tekrar kullanılabilir bir çalışma kalıbı:
- bağlamı belirle,
- güvenli şekilde listele,
- hassas şekilde konumla,
- kanıtı çıkar,
- kanıtla cevap ver.

Bu kalıp, CLI hızının ve kanıt kalitesinin baskı altında ne kadar etkili olduğunu belirlediği sonraki odalara ve gerçek dünya AppSec/SecOps görevlerine doğrudan taşınıyor.

## Temel Çıkarımlar
- Linux CLI, tekrarlanabilir ve denetlenebilir host incelemesinin en hızlı yolu.
- `pwd`/`ls`/`cd`/`find`/`cat` temel bir inceleme zinciri oluşturur.
- Meta verilere dikkat eden listeleme ve gizli dosyaları görebilmek inceleme kalitesini ciddi ölçüde artırır.
- Temel sistem profilleme (`whoami`, `uname -a`, dağıtım meta verileri), daha derin güvenlik adımlarından önce zorunlu bağlamdır.

---

- [TryHackMe odası](https://tryhackme.com/room/linuxclibasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M5-03-Linux_CLI_Basics.md)
