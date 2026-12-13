---
title: "Windows CLI Temelleri"
description: "İlk ekran görüntüsü, platformu Windows’a değiştirirken önceki Linux CLI odasıyla sürekliliği kuruyor. Bu geçiş önemli: komut satırı düşüncesi platformlar arası geçerlidir, ama komut sözdizimi ve dosya sistemi gelenekleri farklıdır."
---

## Yönetici Özeti
- Bu oda terminal zihniyetini Linux’tan Windows’a taşıyor ve Command Prompt’a pratik bir inceleme arayüzü olarak odaklanıyor.
- Akış kasıtlı olarak operasyonel: mevcut bağlamı belirle, dosyaları listele (gizli veriler dahil), belirli artefaktların yerini tespit et ve raporlama için host/ağ detaylarını çıkar.
- AppSec ve güvenlik operasyonları için bu temel bir beceri, çünkü gerçek endpoint triage’ı çoğu zaman sadece GUI ile gezinmek yerine hızlı ve güvenilir CLI sorgularıyla başlar.

## Çözüm (Kanıt + Analiz)

### 1) Linux CLI alışkanlıklarından Windows CMD iş akışına geçiş
![M5-04-1 Giriş](../../../assets/imported/thm-windows-cli-basics/M5-04-1.png)

İlk ekran görüntüsü, platformu Windows’a değiştirirken önceki Linux CLI odasıyla sürekliliği kuruyor. Bu geçiş önemli: komut satırı düşüncesi platformlar arası geçerlidir, ama komut sözdizimi ve dosya sistemi gelenekleri farklıdır.

Ekrandaki öğrenme hedefleri pratik ve güvenlikle ilgili:
- tıklamadan klasörler arasında gezinmek,
- sadece kısmi bağlam bilindiğinde dosyaları bulmak,
- içerikleri doğrudan terminalde okumak,
- ve makine seviyesindeki bilgileri hızlıca toplamak.

Staj tarzı not gerçekçi bir baskı oluşturuyor: eksik devir teslim, görevin anında sahiplenilmesi ve kanıta dayalı komut kullanımı.

---

### 2) Lab makinesinin hazır olması + komut çalıştırmadan önce terminal özeti
![M5-04-2 Makine kurulumu ve terminal özeti](../../../assets/imported/thm-windows-cli-basics/M5-04-2.png)

Bu ekran önce operasyonel ön koşulları doğruluyor (hedef makine açık), ardından terminal kullanımının güvenlik işlerinde neden önemli olduğunu hatırlatıyor:
- hız,
- kontrol,
- ve çoğu zaman tam bir GUI karşılığı sunmayan araçlarla uyumluluk.

Masaüstünden CMD’ye geçişi gösteren işaret, çalışma bağlamını doğruluyor ve iyi bir iş akışı örüntüsünü pekiştiriyor: ortamın durumunu doğrula, terminali aç, sonra kontrollü keşfe başla. Bu da ortam sorunlarından kaynaklanan “komut sorun giderme” durumlarını önlüyor.

---

### 3) İlk yön bulma komutları: `cd` ile bağlam kontrolü + `dir` ile görünürlük temeli
![M5-04-3 Neredeyim ve burada ne var](../../../assets/imported/thm-windows-cli-basics/M5-04-3.png)

Bu kanıt Windows CMD’de ilk adım komut disiplinini tanıtıyor:
- mevcut çalışma yolunu doğrulamak için `cd` (bu lab’da genellikle kullanıcı profili alanı),
- aktif konumdaki görünür klasörleri ve dosyaları listelemek için `dir`.

İnceleme perspektifinden bu, herhangi bir arama ya da veri çıkarma işleminden önceki minimum temel:
- konumunu bil,
- görünür yüzeyini bil,
- körlemesine hareket etme.

Ekran görüntüsündeki dizin çıktısı ölçeğe de işaret ediyor: çok sayıda standart klasör var, bu yüzden manuel gezinmek yerine hedefli keşif gerekiyor.

---

### 4) Gizli veriler ve yol odaklı erişim (`dir /a`, `cd`, `dir /s`)
![M5-04-4 Gizli dosyalar ve hedefli arama](../../../assets/imported/thm-windows-cli-basics/M5-04-4.png)

Bu bölüm odadaki en önemli teknik dönüm noktalarından biri.

Gösterilen temel komut davranışları:
- `dir /a` varsayılan listede yer almayan gizli/sistem girdilerini ortaya çıkarır.
- `cd <folder>` ve `cd ..` kontrollü gezinmeyi sağlar.
- `dir /s task_brief.txt` alt klasörlerde özyinelemeli arama yapar ve tam yol bağlamını döndürür.

Güvenlik açısından yorum:
- gizli olmak güvenli olmak demek değildir; daha az görünür olmak demektir,
- konum bilinmediğinde özyinelemeli keşif şarttır,
- artefaktları okumadan ya da değiştirmeden önce tam yolu doğrulamak gerekir.

Bu doğrudan endpoint triage’ına ve malware avı tarzı iş akışlarına aktarılabilir.

---

### 5) `type` ile içerik çıkarma + bulguların yan yana doğrulanması
![M5-04-5 Görev dosyasını okuma ve bölünmüş ekranla doğrulama](../../../assets/imported/thm-windows-cli-basics/M5-04-5.png)

Görev dosyasının yeri bulunduktan sonra oda `type task_brief.txt` ile içerik çıkarmaya geçiyor. Bölünmüş görünüm değerli, çünkü talimat panelini ve ham terminal çıktısını aynı anda ilişkilendiriyor.

Bunun operasyonel olarak kanıtladığı:
- yol çözümlemesi doğruydu,
- dosya erişimi başarılıydı,
- çıkarılan mesaj görevin bir sonraki aşamasını yönlendiriyor.

Bu “bul → yolu doğrula → oku → bir sonraki aksiyonu çıkar” zinciri, teknik incelemelerde ve yapılandırılmış sorun gidermede tam olarak beklenen örüntü.

---

### 6) Sistem kimliği toplama başlıyor (`whoami`, `hostname`)
![M5-04-6 Sistem bilgisi toplama (kimlik)](../../../assets/imported/thm-windows-cli-basics/M5-04-6.png)

Bu ekran görüntüsü doğrudan komutlarla host profili toplamaya başlıyor:
- `whoami` hesap kimliğini doğrular (izin bağlamı için kritik),
- `hostname` kurumsal/ağ ortamındaki makine etiketini tanımlar.

Güvenlik açısından neden önemli:
- aynı komut yetki seviyesine göre farklı sonuçlar üretebilir,
- host isimlendirmesi endpoint verilerini envanter ya da olay kayıtlarıyla ilişkilendirmeye yardımcı olur,
- kimlik + host ikilisi anlamlı bir raporlama için minimum metadata’dır.

Oda bu kontrolleri daha derin sistem detayı sorgularından önce doğru şekilde öğretiyor.

---

### 7) Platform ve ağ profilinin çıkarılması (`systeminfo`, `ipconfig`)
![M5-04-7 OS sürümü ve ağ detayları](../../../assets/imported/thm-windows-cli-basics/M5-04-7.png)

Burada iş akışı kimlikten sistem ve ağ bağlamına genişliyor:
- `systeminfo` OS sürümünü/versiyonunu/build’ini/sistem türünü ve daha geniş makine metadata’sını sağlar.
- `ipconfig` IPv4 ve gateway bağlamı dahil yerel arayüz yapılandırmasını gösterir.

Terminal çıktısının altyapı istihbaratına dönüştüğü nokta burası:
- OS sürümü yama/zafiyet varsayımlarını etkiler,
- sistem türü uyumluluk/araç davranışı hakkında bilgi verir,
- ağ alanları erişilebilirliği ve segmentasyon bağlamını açıklar.

AppSec ve blue team tarzı görevler için bunlar neredeyse her endpoint devir tesliminde bulunan temel alanlar.

---

### 8) Oda sonu kanıtı: komut çıktısının doğrulanmış cevaplarla eşleştirilmesi
![M5-04-8 Son doğrulama ve sonuç](../../../assets/imported/thm-windows-cli-basics/M5-04-8.png)

Kapanış ekran görüntüsü doğru tamamlama pratiğini gösteriyor: solda cevap paneli, sağda komut kanıtı. Bu, sadece cevap girerek tamamlamaktan daha güçlü, çünkü izlenebilirliği koruyor.

Sonuç bölümü de faydalı bir alışkanlık gösteriyor: komutlar ve sorular arasında veri tutarlılığını doğruladıktan sonra değerlendir/gönder.

Profesyonel açıdan bu oda sağlam bir analist örüntüsüyle bitiyor:
- deterministik komutlarla topla,
- doğrudan çıktı üzerinden doğrula,
- güvenle raporla.

## Temel Çıkarımlar
- Windows CMD, Linux CLI ile aynı inceleme zihniyetini destekler: bağlam, listeleme, keşif, çıkarma ve raporlama.
- `dir /a` ve özyinelemeli arama örüntüleri, gözden kaçabilecek artefaktları bulmak için şarttır.
- `whoami`, `hostname`, `systeminfo` ve `ipconfig`, olay triage’ı için pratik bir minimum sistem profili oluşturur.
- Kanıta dayalı (tahmine dayalı olmayan) cevaplar, güvenilir güvenlik dokümantasyonunun standardıdır.

---

- [TryHackMe odası](https://tryhackme.com/room/windowsclibasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M5-04-Windows_CLI_Basics.md)
