---
title: "Linux Shell’leri"
description: "Açılış görevi GUI odaklı kullanım ile CLI odaklı kontrolü net bir şekilde karşılaştırıyor ve shell’i kullanıcı ile işletim sistemi arasındaki ana aracı olarak açıklıyor."
---

## 1) Linux shell’leri ve GUI zihniyeti
![01](../../../assets/imported/thm-linux-shells/M4-03-01.png)
Açılış görevi GUI odaklı kullanım ile CLI odaklı kontrolü net bir şekilde karşılaştırıyor ve shell’i kullanıcı ile işletim sistemi arasındaki ana aracı olarak açıklıyor. Ekran görüntüsündeki restoran benzetmesi önemli: GUI menüden sipariş vermek gibiyken, shell kullanmak mutfağa girip işin nasıl yapılacağını doğrudan kontrol etmek gibi. Room hedefleri de modülün pratik yolunu çiziyor: temel shell etkileşimi, ana komutlar, shell türleri ve script yazma. Yani bu ekran hem kavramsal bağlamı hem de uygulama yol haritasını ortaya koyuyor.

## 2) Oturum kurulumu ve prompt’u tanıma
![02](../../../assets/imported/thm-linux-shells/M4-03-02.png)
Bu adım operasyonel erişime odaklanıyor: VM’i başlatmak, split view kullanmak ve AttackBox ile ya da SSH kimlik bilgileriyle bağlanmak. Ekran görüntüsü shell prompt formatını da (`user@host:~$`) tanıtıyor; bu çok önemli, çünkü prompt bağlamı komut çalıştırmadan önce kim olduğumuzu, nerede olduğumuzu ve hangi yetki seviyesini beklememiz gerektiğini söylüyor. Ayrıca Bash’i yaygın varsayılan shell olarak öne çıkarıyor ve pratik komut akışına geçiş yapıyor; böylece kurulumdan uygulamalı komut çalışmasına bir köprü kuruyor.

## 3) Temel gezinme ve metin araçları iş başında
![03](../../../assets/imported/thm-linux-shells/M4-03-03.png)
Bu panel temel komutları mantıklı bir sırayla zincirliyor: mevcut konum için `pwd`, hareket için `cd`, dizin görünürlüğü için `ls`, dosya içeriği için `cat` ve hedefli metin araması için `grep`. Bu ekran görüntüsünü değerli kılan şey, komutların amacını soyut tanımlar yerine anında terminal çıktısıyla göstermesi. Linux kullanımının izole şekilde tek tek komutlardan ibaret olmadığını; gerçek iş akışlarında gezinme, inceleme ve filtrelemenin görevleri verimli çözmek için birlikte kullanıldığını öğretiyor.

## 4) Shell temelleri için bilgi kontrolü
![04](../../../assets/imported/thm-linux-shells/M4-03-04.png)
Quiz bloğu önceki ekran görüntüsündeki yüksek öncelikli temelleri doğruluyor: varsayılan shell beklentisi, dizin listeleme aracı ve dosya içeriği arama davranışı. Cevaplar gizli olsa da soru setinin kendisi TryHackMe’nin bu görevde hangi kavramları temel yetkinlik olarak gördüğünü ortaya koyuyor. Dolayısıyla bu ekran, ileri shell konularına geçmeden önce komut tanıma ve pratik hatırlamayı garanti eden bir yetkinlik kontrol noktası işlevi görüyor.

## 5) Shell ortamlarını tespit etme ve değiştirme
![05](../../../assets/imported/thm-linux-shells/M4-03-05.png)
Bu görev `echo $SHELL` ve `/etc/shells` ile shell kimliği ve mevcut shell’lerin yönetimini tanıtıyor, ardından çalışma anında shell değiştirmeyi (`zsh`) ve kalıcı varsayılan shell değişikliğini (`chsh`) gösteriyor. Ekran görüntüsü faydalı çünkü üç farklı konuyu birbirinden ayırıyor: mevcut yorumlayıcıyı belirlemek, kurulu yorumlayıcıları listelemek ve çalışma bağlamını değiştirmek. Bu ayrım güvenlik çalışmalarında önemli, çünkü araç davranışı, script sözdizimi ve prompt yetenekleri shell’e göre değişebiliyor.

## 6) Bash, Fish ve Zsh özelliklerine derinlemesine bakış
![06](../../../assets/imported/thm-linux-shells/M4-03-06.png)
Burada room shell ailelerini pratik boyutlarda karşılaştırıyor: scripting gücü, otomatik tamamlama davranışı, komut geçmişi ergonomisi, syntax highlighting ve kullanılabilirlik özellikleri. Bash varsayılan ve geniş uyumlu, Fish yeni başlayan dostu ve otomatik düzeltmesi güçlü, Zsh ise gelişmiş tamamlamayla son derece özelleştirilebilir olarak konumlanıyor. Bu ekran görüntüsü sadece isim listelemek yerine ödünleşimleri öğrettiği için mimari düzeyde güçlü bir karşılaştırma.

## 7) Yapılandırılmış özellik karşılaştırma tablosu
![07](../../../assets/imported/thm-linux-shells/M4-03-07.png)
Tablo görünümü önceki anlatımı tam ad, scripting derinliği, tab completion modeli, özelleştirme kapasitesi, kullanıcı dostluğu ve syntax highlighting boyutlarında bir karar matrisine dönüştürüyor. Bu format, betimleyici içeriği operasyonel seçim kriterlerine çevirmeye yardımcı oluyor: shell’i popülerliğe göre değil, iş yüküne göre seç. Ekran görüntüsü ayrıca shell seçiminin günlük komut satırı operasyonlarında bir verimlilik ve güvenilirlik kararı olduğunu pekiştiriyor.

## 8) Shell türü farkları için doğrulama noktası
![08](../../../assets/imported/thm-linux-shells/M4-03-08.png)
Bu soru bloğu, öğrencinin shell özelliklerini belirli araçlarla eşleştirip eşleştiremediğini kontrol ediyor (highlighting desteği, yazım düzeltme davranışı, history komutunun amacı). Bu da room’un sadece komutları tanımayı değil, shell’e özgü kullanılabilirlik özelliklerini de tanımayı beklediğini doğruluyor. Ekran görüntüsü, scripting başlamadan önce karşılaştırmalı anlayışı garanti ederek shell türleri bölümünü kapatıyor.

## 9) Shell scripting temelleri: dosya + shebang + değişkenler
![09](../../../assets/imported/thm-linux-shells/M4-03-09.png)
Script bölümü `.sh` dosyası oluşturmayı, shebang ile yorumlayıcı tanımlamayı ve girdi/çıktı değişkeni kullanımını (`read`, `echo`, değişken genişletme) tanıtıyor. Bu ekran görüntüsü özellikle önemli, çünkü komut tüketmekten komut yazmaya geçiyor; tekrarlanan manuel işlemleri yeniden kullanılabilir otomasyona dönüştürüyor. Yazılı anlatım ve kod bloğu birlikte, shell script’lerinin etkileşim mantığını minimal ama genişletilebilir bir yapıda nasıl kodladığını gösteriyor.

## 10) Çalıştırma izinleri ve döngü mekanikleri
![10](../../../assets/imported/thm-linux-shells/M4-03-10.png)
Bu kısım, script dosyalarının neden çalıştırma iznine (`chmod +x`) ihtiyaç duyduğunu ve `PATH`’e güvenmek yerine mevcut dizinden çalıştırmak için neden `./script.sh` kullanıldığını açıklıyor. Ardından somut bir `for` örneği ve değişken iterasyonu davranışıyla döngü sözdizimine geçiyor. Ekran görüntüsü güçlü, çünkü ortam anlamlarını (izin/yol) doğrudan kontrol akışı yapılarına (döngüler) bağlıyor; ikisi de script’in güvenilir çalışması için gerekli.

## 11) Koşullu mantık ve yetkilendirme kalıbı
![11](../../../assets/imported/thm-linux-shells/M4-03-11.png)
Room, kullanıcı girdisini beklenen bir kimlikle karşılaştıran if/else kontrolünü gösteriyor ve buna göre gizli bir string’i ya açıklıyor ya da reddediyor. Script’in çalışma çıktısı hem prompt işleme akışını hem de dallanma davranışını kanıtlıyor. Bu güvenlikle yakından ilişkili pratik bir kalıp: girdiyi doğrula, beklenen değerlerle karşılaştır ve hassas çıktıyı politika koşullarına göre kapıla.

## 12) Başarısız yol çalıştırma + script yorumlama disiplini
![12](../../../assets/imported/thm-linux-shells/M4-03-12.png)
Üstteki terminal çıktısı, verilen kimlik beklentiyle eşleşmediğinde negatif dalın davranışını doğruluyor; alt bölüm ise yorumları bakım yapılabilirliğin altyapısı olarak tanıtıyor. Temel çıkarım şu: okunabilir script’ler daha güvenli script’lerdir. Yorumlar niyeti korur, gelecekteki yanlış yapılandırma riskini azaltır ve sorun giderme ya da ekip devri sırasında mantık incelemesini kolaylaştırır. Ekran görüntüsü ayrıca yorumların çalışma zamanı mantığını değiştirmediğini netleştiriyor.

## 13) Scripting temel yapıları için quiz kontrol noktası
![13](../../../assets/imported/thm-linux-shells/M4-03-13.png)
Bu soru seti, öğrencinin üç temel scripting ayağına hâkim olup olmadığını doğruluyor: yorumlayıcı tanımlama (`shebang`), çalıştırmayı etkinleştirme (`chmod`) ve tekrarlı görev otomasyonu (`loops`). Kontrol noktası gerçek kullanımla uyumlu: temel komutlar bilinse bile bu üçü olmadan script oluşturma eksik kalır. Tam pratik challenge’dan önce bir doğruluk kapısı işlevi görüyor.

## 14) Locker-script challenge tasarımı ve mantık planı
![14](../../../assets/imported/thm-linux-shells/M4-03-14.png)
Bu görev çok alanlı bir kimlik doğrulama senaryosu tanımlıyor (kullanıcı adı, şirket, PIN), ardından değerleri döngü tabanlı girdi prompt’larıyla sırayla toplayan ve koşullu kontrollerle doğrulayan bir script sunuyor. Görsel tasarım ve kod birlikte, izole temel yapılardan birleşik bir script iş akışına geçişi gösteriyor. Bu, değişkenler + döngüler + koşullar için modülün fiilen entegrasyon testi.

## 15) Pratik çalıştırma sonucu ve reddedilme durumu
![15](../../../assets/imported/thm-linux-shells/M4-03-15.png)
Terminal çalıştırması, kimlik bilgileri girildikten sonra kimlik doğrulamanın başarısız olduğu yolu gösteriyor; yanındaki soru alanı ise öğrencinin gerekli değerleri çıkarıp düzeltmesi gerektiğini doğruluyor. Bu ekran görüntüsü, kodun doğru olduğunu sadece okuyarak varsaymak yerine script davranışını gerçek çalıştırmalarla doğrulama alışkanlığını vurguluyor. Ayrıca beklenen ve gerçekleşen dal çıktısını karşılaştırarak hata ayıklamayı pekiştiriyor.

## 16) Root gerektiren log arama alıştırması ve kısıtlı sorun giderme
![16](../../../assets/imported/thm-linux-shells/M4-03-16.png)
Son pratik challenge yetki sınırlarını (`sudo su`), log dizinlerinde dosya arama mantığını ve açık ipuçları (anahtar kelime ve hedef dizin) kullanarak script’i düzenlemeyi tanıtıyor. Sağ taraftaki terminal çıktısı permission denied durumlarını ve tekrarlı komut kullanımını gösteriyor; bu da Linux ortamlarında gerçekçi sorun gidermeyi modelliyor. Room, shell işlemlerini, izinleri ve arama mantığını gerçek bir analist iş akışına benzeyen bir görevde birleştirerek kapanıyor.

---

- [TryHackMe room’u](https://tryhackme.com/room/linuxshells)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M4-03-Linux_Shells.md)
