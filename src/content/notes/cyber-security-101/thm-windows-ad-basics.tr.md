---
title: "Windows AD Basics"
description: "Kerberos açıklamasına başlıyor ve bilet tabanlı bir model kullanıyor: 1) İstemci, Key Distribution Center’dan (KDC) bir Ticket Granting Ticket (TGT) istiyor. 2) KDC, TGT’yi ve bir oturum anahtarını döndürüyor."
---

## Yönetici Özeti
- Bu oda, **Active Directory’yi (AD)** birçok Windows kurumsal ortamında kimlik ve politika yönetiminin bel kemiği olarak tanıtıyor.
- **Domain modelini** (kullanıcılar, bilgisayarlar, gruplar, Domain Controller’lar) ve bu nesneleri merkezileştirmenin büyük ölçekte yönetimi neden kolaylaştırdığını açıklıyor.
- Pratik yönetim görevlerini adım adım gösteriyor: **Organizational Unit’ler (OU)**, **yetki devri (delegation)** ve **Group Policy Object’ler (GPO)**.
- Kimlik doğrulamanın temelleri (**Kerberos ve NetNTLM**) ve AD’yi ölçeklendirme kavramları (**tree’ler, forest’lar ve trust ilişkileri**) ile bitiyor.

## Kanıt + Ekran Görüntüsü Tabanlı Analiz

### 1) Odaya giriş + hedefler
![01](../../../assets/imported/thm-windows-ad-basics/M3-04-01.png)
Ekran görüntüsü Active Directory’yi “kurumsal dünyanın bel kemiği” olarak tanımlıyor ve nelerin ele alınacağına dair beklentiyi belirliyor. Hedef listesi odanın kapsamını öne çıkarıyor: AD nedir, AD domain’i nedir, bir domain’e hangi bileşenler girer ve **forest’lar** ile **domain trust’ları** bu resme nasıl oturur. Ön koşul notu da Windows temellerine zaten hâkim olman gerektiğini belirtiyor; bu önemli çünkü sonraki adımlarda Windows yönetim araçları kullanılıyor (“Active Directory Users and Computers” ve Group Policy araçları gibi).

### 2) Windows domain’leri neden var + Domain Controller kavramı
![02](../../../assets/imported/thm-windows-ad-basics/M3-04-02.png)
Bu sayfa bir ölçeklenme problemiyle başlıyor: küçük bir ağı bilgisayar bilgisayar yönetmek birkaç cihazla işe yarayabilir, ama kullanıcı/bilgisayar sayısı arttıkça gerçekçi olmaktan çıkıyor. Ekran görüntüsü **Windows domain’ini** yönetilen bir kullanıcı ve bilgisayar grubu olarak tanımlıyor ve **Active Directory’yi (AD)** ortamdaki “şeylerin” merkezi deposu olarak tanıtıyor. Ayrıca AD servislerini çalıştıran sunucu olarak **Domain Controller’ı (DC)** açıkça belirtiyor.

Alt kısım lab ortamını (“Welcome to THM Inc.”) tanıtıyor ve domain kimlik bilgileri + RDP bağlantı detaylarını veriyor; tüm görevlerin sağlanan Domain Controller oturumu üzerinden yapılacağını vurguluyor.

### 3) AD nesneleri: kullanıcılar, makineler ve güvenlik grupları
![03](../../../assets/imported/thm-windows-ad-basics/M3-04-03.png)
Bu ekran görüntüsü AD DS’yi (Active Directory Domain Service) AD “nesneleri” hakkında bilgi tutan dizin/katalog olarak açıklıyor. Üç temel nesne türünü ayırıyor:
- **Kullanıcılar (Users)**: kimlik doğrulayabilen ve izin verilebilen güvenlik sorumluları (security principal). Ayrıca “insan” kullanıcıları “servis kullanıcılarından” (IIS veya MSSQL gibi servisleri çalıştırmak için kullanılan hesaplar) ayırıyor.
- **Makineler (Machines)**: sistemler domain’e katıldığında oluşturulan bilgisayar nesneleri. Makine hesaplarının da hesap gibi davrandığını (kimlik bilgileri olduğunu) ve genelde bir isimlendirme şemasını (bilgisayar adı + `$`) takip ettiğini belirtiyor.
- **Güvenlik grupları (Security groups)**: büyük ölçekte izin yönetimi için kullanılıyor; kullanıcılar/bilgisayarlar grup üyeliği üzerinden erişimi miras alabiliyor.

Alttaki tablo yerleşik grupları öne çıkarıyor (Domain Admins, Server Operators, Backup Operators, Account Operators, Domain Users, Domain Computers, Domain Controllers) ve grup üyeliğinin bir Windows domain’indeki en önemli “kontrol kollarından” biri olduğunu pekiştiriyor.

### 4) “Active Directory Users and Computers” (ADUC) açmak
![04](../../../assets/imported/thm-windows-ad-basics/M3-04-04.png)
Ekran görüntüsü **Active Directory Users and Computers** aracının Başlat menüsü aramasından nasıl açılacağını gösteriyor. Metin ADUC’nin neden önemli olduğunu açıklıyor: domain hiyerarşisinde gezinmeni ve nesneleri yönetmeni sağlıyor. Kullanıcıları/bilgisayarları düzenlemek (çoğu zaman iş yapısını yansıtacak şekilde) ve politika yönetimini pratik hâle getirmek için kullanılan kapsayıcılar olarak **Organizational Unit’leri (OU)** tanıtıyor.

Alttaki pencere görünümü, **THM** adında bir OU ve birden fazla alt OU (IT, Management, Marketing, Research and Development, Sales) içeren örnek bir domain yapısı gösteriyor; şirketlerin nesneleri genellikle departmana göre nasıl grupladığını örnekliyor.

### 5) Varsayılan kapsayıcılar + Güvenlik Grupları ile OU’lar (amaç farkı)
![05](../../../assets/imported/thm-windows-ad-basics/M3-04-05.png)
Bu ekran görüntüsü, kuruma özel OU’ların yanı sıra AD’de Windows tarafından oluşturulan varsayılan kapsayıcılar olduğunu pekiştiriyor:
- **Builtin** (varsayılan gruplar),
- **Computers** (domain’e katılan makineler için varsayılan kapsayıcı),
- **Domain Controllers** (DC nesneleri için varsayılan kapsayıcı),
- **Users** (domain genelindeki varsayılan kullanıcılar/gruplar),
- **Managed Service Accounts** (servis hesabı nesneleri).

Ardından yaygın bir karışıklığı netleştiriyor: **OU’lar** öncelikle nesneleri düzenlemek ve politika uygulamak içindir, **Güvenlik Grupları** ise kaynaklara izin vermek içindir. Pratik çıkarım şu: OU’lar ve gruplar farklı problemleri çözüyor (politika hedefleme ve erişim kontrolü) ve genelde ikisini birlikte kullanıyorsun.

### 6) Kullanıcıları yönetmek: organizasyon şeması + “yanlışlıkla silmeye karşı korumalı”
![06](../../../assets/imported/thm-windows-ad-basics/M3-04-06.png)
Bu sayfa THM Inc. için bir organizasyon şeması veriyor ve görevi belirliyor: AD yapılandırmasını son iş değişiklikleriyle uyumlu hâle getirmek. Kilit teknik nokta silme güvenliğiyle ilgili: bir OU’yu silmeye çalışırken ekran görüntüsü, yetkilerin yetersiz olduğunu veya nesnenin yanlışlıkla silmeye karşı korunduğunu belirten bir hata gösteriyor.

Önerilen çözüm ADUC’de **Advanced Features** seçeneğini etkinleştirmek (View → Advanced Features). Bu, nesneler için hangi kontrolleri görüp değiştirebileceğini doğrudan etkileyen bir yönetici iş akışı detayı.

### 7) Silme korumasını kapatmak + yetki devrine başlamak
![07](../../../assets/imported/thm-windows-ad-basics/M3-04-07.png)
Ekran görüntüsü OU Properties penceresini ve “Object” sekmesi altındaki **“Protect object from accidental deletion”** onay kutusunu gösteriyor. Metin, bu kutunun işaretini kaldırmanın silmeye izin verdiğini ve bir OU’yu silmenin zincirleme etki yaratabileceğini (alt nesnelerin de silinebileceğini) açıklıyor; bu korumanın var olma sebebi de bu.

İkinci yarı **yetki devrini (delegation)** tanıtıyor: belirli kullanıcılara bir OU üzerinde sınırlı yönetim kontrolü vermek. Gösterilen örnek, IT desteğe belirli departmanlar için parola sıfırlama yetkisi devretmek. ADUC sağ tık menüsünde vurgulanan seçenek (“Delegate Control…”), yetki devrinin bir OU üzerinden nasıl başlatıldığını gösteriyor.

### 8) Delegation of Control Wizard + devredilecek görevleri seçmek
![08](../../../assets/imported/thm-windows-ad-basics/M3-04-08.png)
Bu ekran görüntüsü Delegation of Control Wizard akışını gösteriyor:
- Yetki devredilecek kullanıcı/grubu eklemek (“Add…” ve “Select Users, Computers, or Groups” penceresi ile).
- Seçimi **“Check Names”** ile doğrulamak.
- Devredilecek önceden tanımlı görev setini seçmek (yaygın yönetim işlemlerinin listesi).

Ayrıca yetki devredilen kullanıcıyla giriş yapmak için kimlik bilgilerini de gösteriyor; bu da sonraki adımları test edilebilir kılıyor: yetki devrinden sonra kullanıcının neyi yapıp neyi yapamadığını doğrulayabiliyorsun.

### 9) PowerShell ile parola sıfırlama (yetki devredilen kullanıcı olarak)
![09](../../../assets/imported/thm-windows-ad-basics/M3-04-09.png)
Bu ekran görüntüsü, yetki devredilen bir kullanıcı AD’yi GUI araçlarıyla tam olarak yönetemese bile izin verilen işlemleri PowerShell cmdlet’leriyle yapabileceğini gösteriyor:
- Bir kullanıcıya yeni parola atamak için `-Reset` ile `Set-ADAccountPassword` (secure string istiyor).
- Bir sonraki girişte parola değişikliğini zorunlu kılmak için `Set-ADUser -ChangePasswordAtLogon $true`.

Talimatlar RDP ile bağlanırken domain önekini vurguluyor (ör. `THM\phillip` ve `THM\sophie`); bu da domain ortamlarında kimlik doğrulama bağlamının önemli olduğunu pekiştiriyor.

### 10) Bilgisayar nesnelerini yönetmek: iş istasyonları ve sunucular için ayrı OU’lar
![10](../../../assets/imported/thm-windows-ad-basics/M3-04-10.png)
Bu sayfa varsayılan **Computers** kapsayıcısını gösteriyor ve tüm makineleri orada karıştırmanın neden ideal olmadığını açıklıyor. Bilgisayar nesnelerini en azından şu şekilde düzenlemeyi öneriyor:
- **Workstations** (kullanıcı uç noktaları),
- **Servers** (servis barındıran sistemler),
- **Domain Controllers** (en hassas sistemler).

Ekran görüntüleri ayrı OU’lar (Workstations ve Servers) oluşturmayı ve bilgisayar nesnelerini bunlara taşımayı gösteriyor. Gerekçe politika odaklı: sunucular ile kullanıcı dizüstü/masaüstü bilgisayarları için farklı güvenlik ayarları istersin ve bu politikaları hedeflemek için kullanılan mekanizma OU’lardır.

### 11) Group Policy temelleri: GPO oluşturmak ve OU’lara bağlamak
![11](../../../assets/imported/thm-windows-ad-basics/M3-04-11.png)
Bu ekran görüntüsü **Group Policy Object’leri (GPO)** kullanıcılara ve/veya bilgisayarlara uygulanan ayar koleksiyonları olarak tanıtıyor. **Group Policy Management** aracının açılışını gösteriyor ve iki kilit kavramı öne çıkarıyor:
1) **GPO’lar “Group Policy Objects” altında oluşturulur**
2) **GPO’lar nerede uygulanacaklarını belirlemek için OU’lara (veya domain’lere) bağlanır**

Diyagramdaki notlar (“GPOs are linked to OUs” ve “GPOs are created here”) “oluşturma ve uygulama” ayrımını açık hâle getiriyor.

### 12) Default Domain Policy kapsamı + Computer ve User Configuration
![12](../../../assets/imported/thm-windows-ad-basics/M3-04-12.png)
Bu ekran görüntüsü bir GPO’nun neye uygulandığını ve nereye bağlandığını anlamaya odaklanıyor. Default Domain Policy’nin (sadece bir departman OU’suna değil) domain seviyesine bağlı olduğunu gösteriyor; bu da geniş bir etki anlamına geliyor.

İkinci panel bir GPO’nun iki ana bölümü olduğunu gösteriyor:
- **Computer Configuration**
- **User Configuration**

Ekran görüntüsündeki vurgulanan durum, bu örnekte yalnızca Computer Configuration’ın içerik barındırdığını gösteriyor. Bu ayrım önemli çünkü ayarların kim giriş yaparsa yapsın makineleri mi etkileyeceğini, yoksa kullanıcı profillerini/giriş davranışını mı etkileyeceğini belirliyor.

### 13) Parola politikası gereksinimlerini değiştirmek için bir GPO’yu düzenlemek
![13](../../../assets/imported/thm-windows-ad-basics/M3-04-13.png)
Ekran görüntüsü Default Domain Policy içerik görünümünü (parola ve hesap kilitleme politikası öğeleri dahil) ve ardından GPO’ya sağ tıklayıp **Edit…** seçtiğin menüyü gösteriyor. Metin amacı açıklıyor: kullanıcıların belirli bir minimum parola uzunluğuna sahip olmasını zorunlu kılacak şekilde politikayı değiştirmek.

Ayrıca Group Policy editörü içinde bir gezinme yolu veriyor (Computer Configuration → Policies → Windows Settings → Security Settings → Account Policies → Password Policy) ve bu ayarların nasıl yapılandırıldığını gösteriyor.

### 14) Parola politikası detayları + “Explain” yardımı + gpupdate kullanımı
![14](../../../assets/imported/thm-windows-ad-basics/M3-04-14.png)
Bu ekran görüntüsü parola politikası ayarlarında açılmış Group Policy Management Editor’ü gösteriyor ve **“Minimum password length”** vurgulanmış. Ayrıca seçilen ayar için dokümantasyon sağlayan yerleşik **Explain** sekmesini de gösteriyor (bir politikanın ne yaptığından veya yan etkilerinden emin olmadığında işe yarıyor).

Alt kısımda sayfa, **SYSVOL** ağ paylaşımı üzerinden **GPO dağıtımını** tanıtıyor ve değişikliklerin yayılmasının zaman alabileceğini belirtiyor. Ayrıca bir makinenin politikaları hemen yenilemesini zorlamak için PowerShell’de `gpupdate /force` kullanımını gösteriyor.

### 15) Yeni bir GPO oluşturmak: Denetim Masası erişimini kısıtlamak
![15](../../../assets/imported/thm-windows-ad-basics/M3-04-15.png)
Bu sayfa iki örnek politika hedefini anlatıyor ve bunlardan birini uygulamaya başlıyor: IT dışındaki kullanıcıların Denetim Masası’na erişimini engellemek. Ekran görüntüsü şunları gösteriyor:
- Yeni bir GPO oluşturmak (“Restrict Control Panel Access”).
- **User Configuration** altındaki ayarları düzenlemek (kullanıcı davranışını hedeflediği için).
- “Prohibit access to Control Panel and PC settings” ayarını etkinleştirmek.

Ardından yeni GPO’nun tüm domain yerine belirli OU’lara (Marketing, Management, Sales) bağlandığını gösteriyor; bu da OU yapısı + GPO bağlantılarının politika hedeflemesini belirlediği fikrini pekiştiriyor.

### 16) “Auto Lock Screen” politikası oluşturmak + bağlama stratejisi + RDP test kullanıcısı
![16](../../../assets/imported/thm-windows-ad-basics/M3-04-16.png)
Bu sayfa ikinci politika hedefiyle devam ediyor: hareketsizlik sonrasında oturumları otomatik kilitlemek. Ekran görüntüsü Group Policy içindeki politika konumunu (vurgulanmış bir “Interactive logon” ayarıyla Security Options) ve oturumların belirli bir süre sonra kilitlenmesi için bir hareketsizlik limiti belirleme fikrini gösteriyor.

Alt bölüm “Auto Lock Screen” GPO’sunun bağlanmasını gösteriyor ve bir departman kullanıcısı (Mark) için RDP kimlik bilgileri veriyor; yönetici olmayan bir kullanıcıyla giriş yaparak politikanın beklendiği gibi davrandığını bu şekilde doğruluyorsun.

### 17) Bilgi kontrolü: SYSVOL + GPO’nun hem kullanıcılara hem bilgisayarlara uygulanıp uygulanamayacağı
![17](../../../assets/imported/thm-windows-ad-basics/M3-04-17.png)
Bu son kontrol bölümü, önceki sayfalara doğrudan bağlı iki özet soru soruyor:
- GPO’ları dağıtmak için kullanılan ağ paylaşımının adı (**SYSVOL** olarak tanıtılmıştı).
- Bir GPO’nun hem kullanıcılara hem bilgisayarlara ayar uygulayıp uygulayamayacağı (önceki “Computer Configuration ve User Configuration” açıklamasıyla uyumlu).

Buradaki odak, temel terminolojiyi ve politika dağıtımı ile hedeflemenin bir domain’de nasıl çalıştığına dair “zihinsel modeli” doğrulamak.

### 18) Kimlik doğrulama yöntemlerine genel bakış: Kerberos ve NetNTLM
![18](../../../assets/imported/thm-windows-ad-basics/M3-04-18.png)
Bu ekran görüntüsü iki Windows domain kimlik doğrulama protokolünü tanıtıyor:
- **Kerberos** (modern domain’ler için varsayılan)
- **NetNTLM** (eski sistemlerle uyumluluk için)

Kerberos açıklamasına başlıyor ve bilet tabanlı bir model kullanıyor:
1) İstemci, **Key Distribution Center’dan (KDC)** bir **Ticket Granting Ticket (TGT)** istiyor.
2) KDC, TGT’yi ve bir oturum anahtarını döndürüyor.

Diyagram ve metin, biletlerin önceki kimlik doğrulamanın kanıtı olarak işlev gördüğünü ve Kerberos’un kullanıcıların her servis erişiminde kimlik bilgilerini tekrar tekrar göndermemesi için tasarlandığını vurguluyor.

### 19) Kerberos servis biletleri (TGS) ve bir servise kimlik doğrulama (SPN)
![19](../../../assets/imported/thm-windows-ad-basics/M3-04-19.png)
Bu ekran görüntüsü Kerberos akışına devam ediyor:
- Belirli bir servis için **Ticket Granting Service (TGS)** bileti istemek amacıyla TGT’yi kullanmak.
- İstek bir **SPN’ye** (Service Principal Name) referans veriyor; örnek olarak `MSSQL/SRV` gibi bir değer gösteriliyor.
- KDC, bir TGS + servis oturum anahtarı döndürüyor.

Alttaki diyagram, hedef servise (SRV) kimlik doğrulamak için TGS’nin kullanılmasını gösteriyor. Kilit nokta şu: servis erişimi belirli bir bilete bağlı ve servis bu bileti kendi hesap anahtarı materyaliyle doğrulayabiliyor/çözebiliyor.

### 20) NetNTLM challenge-response kimlik doğrulama akışı
![20](../../../assets/imported/thm-windows-ad-basics/M3-04-20.png)
Bu ekran görüntüsü NetNTLM’i bir challenge-response mekanizması olarak açıklıyor. Adım listesi şunları anlatıyor:
1) İstemci bir sunucuya kimlik doğrulama isteği gönderir.
2) Sunucu rastgele bir challenge gönderir.
3) İstemci NTLM parola hash’i + challenge ile bir yanıt hesaplar ve geri döndürür.
4) Sunucu doğrulama için bunu Domain Controller’a iletir (domain senaryolarında).
5) Doğrulamanın eşleşip eşleşmemesine göre kimlik doğrulamaya izin verilir/reddedilir.

Alttaki not kilit bir özelliği vurguluyor: kullanıcının parolası/hash’i parolanın kendisi olarak “açık şekilde” iletilmiyor; doğrulama için hash’ten türetilmiş bir yanıt kullanılıyor.

### 21) AD’yi ölçeklendirmek: Tree’ler (tek namespace’te birden çok domain)
![21](../../../assets/imported/thm-windows-ad-basics/M3-04-21.png)
Bu sayfa şirketler büyüdükçe tek bir domain’in neden yetmeyebileceğini açıklıyor (farklı bölgeler, yasalar/düzenlemeler, ayrı IT ekipleri). Bir AD **tree’sini** tanıtıyor: aynı namespace’i paylaşan birden çok domain (örnekte kök olarak `thm.local`, alt domain’ler olarak `uk.thm.local` / `us.thm.local` gösteriliyor).

Diyagram, her domain’in kendi DC’sine ve kaynaklarına sahip olabildiğini, ama yine de birleşik bir yapının parçası olduğunu görselleştirmeye yardımcı oluyor. Bu, her yöneticiye her yerde tam kontrol vermeden yetki devredilmiş yönetimi destekliyor.

### 22) Forest’lar + trust ilişkileri (tek yönlü ve çift yönlü trust)
![22](../../../assets/imported/thm-windows-ad-basics/M3-04-22.png)
Bu son sayfa **forest’ı**, farklı namespace’lere sahip bir veya daha fazla tree’nin birleşimi olarak tanıtıyor (örnek: `thm.local` tree’si ve `mht.local` tree’si). Ardından **trust ilişkilerini**, bir domain’deki kullanıcıların başka bir domain’deki kaynaklara erişmek için yetkilendirilmesini sağlayan mekanizma olarak açıklıyor.

Trust diyagramı, **tek yönlü bir trust’ta** trust yönünü ve erişim yönünü öne çıkarıyor; metin ise forest’ların varsayılan olarak genelde **çift yönlü trust’lar** oluşturduğunu, ancak yetkilendirmenin yine de yapılandırılması gerektiğini belirtiyor (trust her şeye otomatik olarak erişim vermiyor). Alttaki özet sorular terminolojiyi pekiştiriyor: aynı namespace’i paylaşan domain grubuna ne dendiği ve domain’ler arası kaynak erişimini sağlamak için neyin yapılandırılması gerektiği.

---

- [TryHackMe odası](https://tryhackme.com/room/winadbasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M3-04-Windows_AD_Basics.md)
