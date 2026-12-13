---
title: "Windows Fundamentals 2"
description: "Bu ekran görüntüsü Computer Management’ı (compmgmt) ve üç üst düzey bölümünü tanıtıyor: System Tools, Storage ve Services and Applications."
---

## Yönetici Özeti
- Bu oda, güvenlik çalışmaları için de önemli olan **yerleşik Windows yönetim araçlarını** (triage, sorun giderme ve sistem durumunu doğrulama) adım adım anlatıyor.
- Ekran görüntüleri **System Configuration (`msconfig`)**, **UAC**, **Computer Management (`compmgmt.msc`)**, **Event Viewer**, **Services**, **System Information (`msinfo32`)**, **Resource Monitor (`resmon`)**, **Command Prompt (`cmd`)** ve **Registry Editor (`regedit`)** üzerine odaklanıyor.
- Ana beceri, her konsolu dikkatle okumak ve arayüzün sana ne söylediğini (ayarlar, durum ve kapsam) anlamak.

## Kanıt + Ekran Görüntüsü Tabanlı Analiz

### 1) System Configuration’ı (`msconfig`) Başlat menüsünden açmak
![01](../../../assets/imported/thm-windows-fundamentals-2/M3-02-01.png)

Bu ekran görüntüsü **System Configuration** aracını tanıtıyor ve çalıştırılabilir dosyanın adını açıkça veriyor: **`MSConfig`**. Başlat menüsü araması, onu nasıl hızlıca bulabileceğini (`msconfig` yazarak) ve ardından **System Configuration** uygulamasını nasıl açacağını gösteriyor.

Alt kısımda görev önemli bir not içeriyor: bu aracı açmak için **yerel yönetici yetkisine** ihtiyacın var. Ayrıca keşfedeceğin beş sekmeyi listeliyor:
**General**, **Boot**, **Services**, **Startup** ve **Tools**.

### 2) `msconfig` sekmeleri: General, Boot ve Services (her biri neyi kontrol ediyor)
![02](../../../assets/imported/thm-windows-fundamentals-2/M3-02-02.png)

Ekran görüntüsü sekme çubuğu görünür hâlde **System Configuration** penceresini gösteriyor. **General** sekmesinde arayüz üç başlangıç modu sunuyor:
- **Normal startup** (tüm aygıt sürücülerini ve servisleri yükle)
- **Diagnostic startup** (yalnızca temel aygıtları ve servisleri yükle)
- **Selective startup** (hangi bileşenlerin yükleneceğini seç)

Ardından **Boot** sekmesini (işletim sistemi için önyükleme seçenekleri) ve **Services** sekmesini (çalışıyor/durmuş olmasından bağımsız olarak yapılandırılmış servislerin listesi) önizliyor. Odanın vurguladığı ana nokta, `msconfig`’in günlük uygulama yönetimi için değil, öncelikle **önyükleme/başlangıç sorun giderme ve kontrolü** için olduğu.

### 3) `msconfig` Startup: başlangıç öğeleri nerede (Task Manager ve Startup klasörü)
![03](../../../assets/imported/thm-windows-fundamentals-2/M3-02-03.png)

Bu ekran görüntüsü yaygın bir karışıklığı açıklıyor: modern Windows’ta başlangıç öğelerini `msconfig`’teki **Startup** sekmesinden yönetmiyorsun. Bunun yerine Windows, başlangıç öğelerini etkinleştirmek/devre dışı bırakmak için seni **Task Manager**’a (`taskmgr`) yönlendiriyor.

Görev ayrıca ekteki VM’de Task Manager’da neden Startup sekmesi görünmeyebileceğini de açıklıyor (Windows Server başlangıcı farklı yönetiyor). Alternatif olarak **Startup klasörü** yaklaşımını gösteriyor ve açıkça şu şekilde açılmasına değiniyor:
- `Win + R` → `shell:startup`

Klasör ekran görüntüsü “başlangıç öğelerinin” pratikte neye benzediğini gösteriyor: oraya konan kısayollar/çalıştırılabilir dosyalar kullanıcının bir sonraki oturum açışında otomatik olarak çalışıyor.

### 4) `msconfig` Tools sekmesi + Advanced System Settings’e giriş noktası
![04](../../../assets/imported/thm-windows-fundamentals-2/M3-02-04.png)

Tools sekmesi, kısa açıklamalarıyla birlikte yerleşik araçların bir listesini içeriyor. Ekran görüntüsü her aracın bir **Selected command** alanını doldurduğunu (örneğin “About Windows” için `winver.exe`) ve **Launch** butonuyla çalıştırabileceğini vurguluyor.

Aşağıda oda **Advanced System Settings** konusuna geçiyor. Bu ayarlara “View advanced system settings” üzerinden ulaşabileceğini ve bunun **System Properties** penceresini açtığını (altta gösterilen) açıklıyor.

### 5) Cevap kontrol noktası
![05](../../../assets/imported/thm-windows-fundamentals-2/M3-02-05.png)

Bu ekran görüntüsü **System Properties → Advanced** sekmesine odaklanıyor ve **Performance → Settings...** seçeneğini vurguluyor.

Oda, fiziksel RAM dolduğunda Windows’un ek sanal bellek olarak bir **page file** kullandığını ve performans ayarlarının bu davranışı görüntüleyip ayarlayabileceğin yerlerden biri olduğunu açıklıyor (bu hem kararlılık hem de sorun giderme açısından önemli).

### 6) Performance Options: işlemci zamanlaması + sanal bellek disk belleği dosyası
![06](../../../assets/imported/thm-windows-fundamentals-2/M3-02-06.png)

Bu, **Performance Options** penceresini gösteriyor. Metin ayarlayabileceğin iki alanı belirtiyor:
- **Processor scheduling** (Programs ve Background services)
- **Virtual memory** (paging file)

Ekran görüntüsü örnek bir paging file boyutu içeriyor (“Total paging file size for all drives: **1408 MB**”) ve daha derin paging file yapılandırmasının **Advanced** sekmesi / **Change...** butonu üzerinden yapılabileceğini belirtiyor.

### 7) Advanced System Settings: Startup and Recovery (crash dump’lar)
![07](../../../assets/imported/thm-windows-fundamentals-2/M3-02-07.png)

Bu ekran görüntüsü **Startup and Recovery** ayarlarını tanıtıyor (System Properties → Advanced → Startup and Recovery → Settings...). Metin “neden”ini açıklıyor: Windows kritik bir hatayla (BSOD) karşılaştığında, yöneticilerin/analistlerin ne olduğunu anlamasına yardımcı olan bir **crash dump** dosyası oluşturabiliyor.

Vurgulanan “Settings...” butonu, Windows’un bir hatadan sonra nasıl davranacağını ve ne tür hata ayıklama bilgisi kaydedeceğini nerede yapılandırdığını gösteriyor.

### 8) Cevap kontrol noktası
![08](../../../assets/imported/thm-windows-fundamentals-2/M3-02-08.png)

Bu, **Startup and Recovery** penceresi. Ekran görüntüsü şunları gösteriyor:
- Varsayılan işletim sistemi seçimi (Windows Server)
- İşletim sistemi listesi / kurtarma seçeneklerini gösterme süreleri
- “System failure” seçenekleri (sistem günlüğüne olay yaz, otomatik yeniden başlat)
- “Write debugging information” açılır menüsü (dump türü) ve dump dosyası yolu

Oda yaygın dump türlerini listeliyor (automatic/kernel/small/complete/none) ve dump yapılandırmasının bir çökmeden sonra ne kadar adli bilişim/hata ayıklama verisi elde edeceğini doğrudan etkilediğini açıklıyor.

### 9) Bilgi kontrolü + “About Windows” (`msconfig` içindeki araçlar)
![09](../../../assets/imported/thm-windows-fundamentals-2/M3-02-09.png)

Bu ekran görüntüsü bir quiz/kontrol noktası bölümü. Sağda **Windows Server 2019**’u gösteren bir “About Windows” penceresi ve arka planda System Properties penceresi var.

Sorular, bu odadaki birçok aracın `msconfig` üzerinden **çalıştırılabilir dosyalar** olarak açıldığını pekiştiriyor (örneğin: Denetim Masası’nı hangi `.exe` açar ve belirli bir sorun giderme aracını hangi komut başlatır).

### 10) UAC ayarlarını değiştirmek: kaydırıcı seviyelerini anlamak
![10](../../../assets/imported/thm-windows-fundamentals-2/M3-02-10.png)

Bu görev açıkça **User Account Control (UAC)** ayarlarıyla ilgili. Ekran görüntüsü UAC’nin ayarlanabileceğini (veya kapatılabileceğini, önerilmez) açıklıyor ve dört kaydırıcı seviyesini listeliyor:
- **Always notify** (en yüksek güvenlik; Secure Desktop karartması)
- **Notify me only when apps try to make changes** (varsayılan davranış)
- **Notify me only when apps try to make changes (do not dim)** (Secure Desktop yok)
- **Never notify** (bildirimler kapalı)

Gömülü görsel UAC kaydırıcı arayüzünü gösteriyor ve kaydırıcı konumunun Windows’un seni yetki yükseltme/onay için ne sıklıkla uyaracağını kontrol ettiğini vurguluyor.

### 11) Computer Management’a genel bakış + Task Scheduler temelleri
![11](../../../assets/imported/thm-windows-fundamentals-2/M3-02-11.png)

Bu ekran görüntüsü **Computer Management**’ı (`compmgmt`) ve üç üst düzey bölümünü tanıtıyor: **System Tools**, **Storage** ve **Services and Applications**.

Ardından **Task Scheduler**’a iniyor ve görevlerin tetikleyicileri (trigger) ve eylemleri (action) olduğunu gösteriyor. Vurgulanan örnek görev (“SystemInfoDailyLog”) bir zamanlamaya göre (her gün belirli bir saatte) çalışacak şekilde yapılandırılmış ve “Actions” bölmesi hangi komutun çalışacağını gösteriyor (örnekte PowerShell kullanılıyor).

Ekran görüntüsü ayrıca zamanlanmış görev oluşturmanın en basit yolu olarak sağ taraftaki **Actions** panelindeki “Create Basic Task” girdisine işaret ediyor.

### 12) Event Viewer: olay türleri ve standart günlük kategorileri
![12](../../../assets/imported/thm-windows-fundamentals-2/M3-02-12.png)

Bu ekran görüntüsü **Event Viewer**’ı sistemdeki etkinliklerin ve sorunların denetim izi olarak tanıtıyor. Soldaki gezinme ağacını (Custom Views, Windows Logs, Applications and Services Logs, Subscriptions) gösteriyor ve üç bölmeli düzeni (ağaç, özet, eylemler) açıklıyor.

İki tablo şunları özetliyor:
- Yaygın **olay türleri** (Error, Warning, Information, Success Audit, Failure Audit)
- Yaygın **günlük kategorileri** (Application, Security, System ve Custom günlükler)

Ana mesaj şu: günlükler kanıttır; tahmin yürütmek yerine neyin ne zaman olduğunu doğrulamana yardımcı olurlar.

### 13) Computer Management: Shared Folders, performans izleme ve Device Manager
![13](../../../assets/imported/thm-windows-fundamentals-2/M3-02-13.png)

Bu ekran görüntüsü **Computer Management**’ın birden çok bölümünü kapsıyor:
- **Shared Folders**: Windows’un bir paylaşım listesi tuttuğunu ve `ADMIN$`, `C$` ve `IPC$` gibi varsayılan yönetimsel paylaşımları içerdiğini gösteriyor.
- **Sessions / Open Files**: aktif bağlantıları ve kullanıcıların neye eriştiğini nerede göreceğini açıklıyor (VM örneğinde kimse bağlı değil).
- Kullanıcı/hesap yönetimi konsolu olarak **Local Users and Groups**’tan (`lusrmgr.msc`) bahsediyor.
- Gerçek zamanlı veya kaydedilmiş performans verileri için **Performance Monitor**’dan (`perfmon`) bahsediyor.
- Donanım aygıtlarını görüntüleme/yapılandırma (aygıtları devre dışı bırakma dahil) yeri olarak **Device Manager**’dan bahsediyor.

Çıkarım şu: Computer Management, birden çok yönetim alanında hızlı triage için bir “merkez”.

### 14) Storage + Services: Disk Management ve servis listesi
![14](../../../assets/imported/thm-windows-fundamentals-2/M3-02-14.png)

Üst yarı, birimleri ve bölümleri (“System Reserved” ve `C:` dahil) listeleyen **Disk Management**’ı gösteriyor. Metin bunun bir Windows Server VM’i olduğunu, bu yüzden sunucuya özel araçlar da görebileceğini, ancak vurgulananın Disk Management olduğunu belirtiyor.

Alt yarı **Services and Applications → Services** kısmına geçiyor; bir servis listesi gösteriyor ve servislerin arka plan uygulamaları olduğunu açıklıyor. Ayrıca daha derin detayları (servis adı ile görünen ad, çalıştırılabilir dosyanın yolu, başlangıç türü) görmek için bir servisin **Properties** penceresini açabileceğini belirtiyor.

### 15) Servis Properties: başlangıç türleri + WMI bağlamı
![15](../../../assets/imported/thm-windows-fundamentals-2/M3-02-15.png)

Bu ekran görüntüsü bir **servis Properties** penceresini gösteriyor ve **Startup type** seçeneklerini vurguluyor:
- **Automatic** (önyüklemede başlar)
- **Manual** (tetiklendiğinde başlar)
- **Disabled** (çalışmamalı)

Ardından **WMI Control**’ü (Windows Management Instrumentation) betik araçları (PowerShell/VBScript) tarafından kullanılabilen bir yönetim arayüzü olarak tanıtıyor ve eski `wmic` araçlarının yeni Windows sürümlerinde kullanımdan kaldırıldığını belirtiyor.

Alt kısımda bir bilgi kontrolü bölümü var (Computer Management’ı açma, görev zamanlamaları ve gizli paylaşılan klasörler hakkında sorular); bu konsollarda gezinip bilgi çıkarabilmen gerektiğini pekiştiriyor.

### 16) System Information (`msinfo32`): nedir ve nasıl yapılandırılmış
![16](../../../assets/imported/thm-windows-fundamentals-2/M3-02-16.png)

Bu görev **Microsoft System Information**’ı (`msinfo32`) donanım, sistem bileşenleri ve yazılım ortamı hakkında kapsamlı bir görünüm sunan bir araç olarak tanıtıyor.

Ekran görüntüsü üç ana bölümü gösteriyor:
- **Hardware Resources**
- **Components**
- **Software Environment**

Ayrıca genel özellikler için başlangıç noktası olarak “System Summary”yi vurguluyor ve alt ağaç örnekleri gösteriyor (Components altındaki multimedya codec’leri gibi).

### 17) Software Environment: `msinfo32` içinde Environment Variables
![17](../../../assets/imported/thm-windows-fundamentals-2/M3-02-17.png)

Bu ekran görüntüsü **Software Environment → Environment Variables** kısmına yakınlaşıyor ve ortam değişkenlerinin neyi temsil ettiğini açıklıyor: yollar, işlemci bilgisi ve geçici klasör konumları gibi işletim sistemi ortam detayları.

Alt yarı bir `msinfo32` Environment Variables tablosunu gösteriyor. Kilit detay kapsam: değerler sisteme ve/veya kullanıcı bağlamlarına uygulanabiliyor ve birçok araç bu değişkenleri çalışma zamanında okuyor.

### 18) Environment Variables arayüzü + `msinfo32`’de IP Address araması
![18](../../../assets/imported/thm-windows-fundamentals-2/M3-02-18.png)

Üst kısım, şu şekilde ikiye ayrılmış **Environment Variables** penceresini gösteriyor:
- **User variables for Administrator**
- **System variables**

Bu, bazı değişkenlerin kullanıcıya özel, diğerlerinin ise sistem genelinde geçerli olduğunu pekiştiriyor.

Alt kısım `msinfo32`’ye geri dönüp “IP address” bulmak için **arama** işlevini kullanmayı gösteriyor; bu da `msinfo32`’nin ağacı elle gezmeden belirli detayları bulmak için sorgulanabileceğini ortaya koyuyor.

### 19) `msinfo32` bilgi kontrolü (komut + sistem adı + değişken değerleri)
![19](../../../assets/imported/thm-windows-fundamentals-2/M3-02-19.png)

Bu ekran görüntüsü `msinfo32` bölümüne bağlı bir soru bloğu ve şunları soruyor:
- System Information’ı açmak için kullanılan çalıştırılabilir dosyanın adı
- “System Name” altında gösterilen bir değer
- belirli bir ortam değişkeninin değeri (ComSpec)

Amaç, ezberden cevaplamak yerine arayüzden/araçlardan kesin değerleri çıkarmayı pratik etmek.

### 20) Resource Monitor (`resmon`): genel bakış ve neleri izliyor
![20](../../../assets/imported/thm-windows-fundamentals-2/M3-02-20.png)

Bu görev **Resource Monitor**’ü (`resmon`) tanıtıyor ve tanım tarzında bir açıklama içeriyor: süreç bazında ve toplam **CPU, bellek, disk ve ağ** kullanımını gösteriyor.

Ekran görüntüsü dört bölümün listelendiği genel bakışı ve süreçlerle birlikte disk/ağ/bellek etkinliği bölmelerini içeren örnek bir pencereyi gösteriyor. Oda bu aracı **ileri seviye sorun giderme** için konumluyor (yoğun süreçleri, dosya handle sorunlarını, yanıt verme problemlerini tespit etmek).

### 21) Resource Monitor sekmeleri (CPU/Memory/Disk/Network) + örnek bölmeler
![21](../../../assets/imported/thm-windows-fundamentals-2/M3-02-21.png)

Bu ekran görüntüsü Resource Monitor’ün sekme yapısını vurguluyor: **Overview, CPU, Memory, Disk, Network**.

Aşağıda CPU (süreçler/servisler) ve Memory (süreç listesi + fiziksel bellek grafiği) için örnek içerik gösteriyor. Ana çıkarım şu: her sekme genel bakışın ötesinde ek detay sağlıyor ve neyin sorununu gideriyorsan ona göre aralarında geçiş yapabiliyorsun.

### 22) Resource Monitor: Disk ve Network görünümleri + komut bilgi kontrolü
![22](../../../assets/imported/thm-windows-fundamentals-2/M3-02-22.png)

Bu ekran görüntüsü **Disk** bölümünü (disk etkinliği, dosyalar, yanıt süresi) ve **Network** bölümünü (ağ etkinliği, TCP bağlantıları, dinleyen port’lar) gösteriyor.

Ekran görüntülerinin altındaki not, Resource Monitor’ün sağ tarafta gerçek zamanlı grafikler içeren bir bölmesi olduğunu ve senin çıktının örneklerden farklı olacağını açıklıyor. Alt kısımda görev, Resource Monitor’ü açmak için kullanılan çalıştırılabilir dosyanın adını soruyor.

### 23) Command Prompt (`cmd`): temel komutlar ve `ipconfig`
![23](../../../assets/imported/thm-windows-fundamentals-2/M3-02-23.png)

Bu görev **Command Prompt**’u tanıtıyor ve komut satırının neden hâlâ önemli olduğunu açıklıyor (bazı görevler daha hızlı/tekrarlanabilir ve eski sistemler yalnızca CLI’dan ibaretti).

Ekran görüntüsü basit kimlik/ana makine kontrolleriyle başlıyor:
- `hostname` (bilgisayar adını yazdırır)
- `whoami` (o anda oturum açmış kullanıcıyı yazdırır)

Ardından **`ipconfig`** ile sorun gidermeye yönelik çıktıya geçiyor ve ağ adaptörü yapılandırma detaylarını gösteriyor.

### 24) Yerleşik yardımı kullanmak (`/?`), `netstat` ve `net` komut ailesi
![24](../../../assets/imported/thm-windows-fundamentals-2/M3-02-24.png)

Bu ekran görüntüsü pratik bir alışkanlık gösteriyor: bir komutun yardımını/sözdizimini görmek için `/?` kullanmak (örnek: `ipconfig /?`).

Ayrıca küçük ama kullanışlı bir komuttan bahsediyor: `cls` konsolu temizler.

Ardından protokol istatistiklerini ve ağ bağlantılarını görüntülemenin bir yolu olarak `netstat`’ı tanıtıyor ve `net` komutunu birden çok alt komutu olan bir **komut ailesi** olarak vurguluyor.

### 25) `net help` ve `net help <subcommand>` (sözdizimini keşfetmek)
![25](../../../assets/imported/thm-windows-fundamentals-2/M3-02-25.png)

Bu ekran görüntüsü `/?`’in `net` için çalışmadığını ve bunun yerine şunları kullanman gerektiğini açıklıyor:
- `net help`
- `net help user` (veya localgroup, use, share, session gibi diğer alt komutlar)

Alt kısımda oda, önceki araçlara bağlanan sorular soruyor (örneğin: Internet Protocol Configuration’ın tam komutu ve detaylı `ipconfig` çıktısının nasıl gösterileceği).

### 26) Registry Editor (`regedit`): kayıt defteri nedir ve nasıl açılır
![26](../../../assets/imported/thm-windows-fundamentals-2/M3-02-26.png)

Son görev **Windows Registry**’yi kullanıcılar, uygulamalar ve donanım genelinde yapılandırma için merkezi, hiyerarşik bir veritabanı olarak tanıtıyor. Ekran görüntüsü orada saklanan örnek verileri listeliyor (kullanıcı profilleri, uygulama/belge ilişkilendirmeleri, simge/özellik sayfası ayarları, donanım envanteri, kullanılan port’lar).

Açık bir uyarı içeriyor: kayıt defteri ileri düzey kullanıcılar içindir ve yapılan değişiklikler normal işleyişi etkileyebilir.

Son olarak Registry Editor arayüzünü gösteriyor ve onu açmak için kullanılan komutu belirtiyor: **`regedit`**.

## Önemli Çıkarımlar
- Windows Fundamentals 2 araç odaklı bir oda: her görev yerleşik bir konsolu açıp onun ne raporladığını okumakla ilgili.
- Ekran görüntüleri sürekli olarak “çalıştırılabilir dosyayı bil” fikrini (`msconfig`, `compmgmt`, `msinfo32`, `resmon`, `cmd`, `regedit`) ve her arayüzde hızlıca nasıl gezileceğini pekiştiriyor.
- Güvenlik açısından önemi görünürlük ve doğrulamadan geliyor: servisler, günlükler, paylaşımlar, ortam değişkenleri, ağ bağlantıları ve sistem yapılandırması, sorun giderme ve incelemeler sırasında kanıta dönüşüyor.

---

- [TryHackMe odası](https://tryhackme.com/room/windowsfundamentals2x0x)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M3-02-Windows_Fundamentals_2.md)
