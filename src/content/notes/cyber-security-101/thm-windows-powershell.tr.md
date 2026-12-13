---
title: "Windows PowerShell"
description: "İlk ekran PowerShell’i, bağlamdan kopuk bir alternatif olarak değil, klasik Windows CLI’dan sonraki adım olarak konumlandırıyor. Bu modülün güvenlik iş akışları için neden önemli olduğunu vurguluyor: otomasyon, tekrarlanabilirlik ve uzaktan operasyonlar."
---

## 1) Giriş ve öğrenme hedefleri
![01](../../../assets/imported/thm-windows-powershell/M4-02-01.png)
İlk ekran PowerShell’i, bağlamdan kopuk bir alternatif olarak değil, klasik Windows CLI’dan sonraki adım olarak konumlandırıyor. Bu modülün güvenlik iş akışları için neden önemli olduğunu vurguluyor: otomasyon, tekrarlanabilirlik ve uzaktan operasyonlar. Öğrenme hedefleri açık: PowerShell temellerini, cmdlet sözdizimini, pratik komutları ve güvenlik kullanım senaryolarını anlamak. Bu önemli, çünkü ileride savunma ve olay müdahalesi görevleri, GUI araçlarına bağlı kalmadan host/ağ verisini hızlıca toplayabildiğini varsayıyor.

## 2) Mimari seviyede PowerShell nedir
![02](../../../assets/imported/thm-windows-powershell/M4-02-02.png)
Bu panel PowerShell’i .NET üzerinde shell + scripting dili + yapılandırma yönetimi katmanının bir birleşimi olarak açıklıyor. Kilit kavramsal sıçrama nesne yönelimli çıktı: düz metin shell’lerinden farklı olarak PowerShell, pipeline üzerinden yapılandırılmış nesneler aktarıyor. Tarihsel not (sadece Windows’tan çapraz platform PowerShell Core’a geçiş) da onun modern karma ortamlarda neden bu kadar yaygın kullanıldığını gösteriyor.

## 3) İlk lab erişimi ve Remmina/SSH iş akışı
![03](../../../assets/imported/thm-windows-powershell/M4-02-03.png)
Ekran görüntüsü AttackBox arayüz menülerinden Remmina’ya ve ardından SSH hedef kurulumuna giden pratik bağlantı yolunu belgeliyor. Bu operasyonel bir alışkanlığı pekiştiriyor: komut yazmadan önce erişim yolunun stabil ve tekrarlanabilir olduğundan emin ol. Gerçek operasyonlarda bu, araç hataları ile komut hataları arasındaki karışıklığı önlüyor.

## 4) PowerShell’i başlatma + Verb-Noun sözdizimi
![04](../../../assets/imported/thm-windows-powershell/M4-02-04.png)
Bu görsel üç temel unsuru birleştiriyor: hedef VM’e kimlik doğrulama, cmd’den PowerShell başlatma ve `PS` prompt bağlamını okuma. Ardından keşfedilebilirlik açısından kritik olan Verb-Noun komut tasarımını (`Get-Content`, `Set-Location`) tanıtıyor. Kalıbı öğrendiğinde, incelemeler sırasında komut tahmin etmek ve aramak çok daha kolay hale geliyor.

## 5) Get-Command ile mevcut komutları keşfetme
![05](../../../assets/imported/thm-windows-powershell/M4-02-05.png)
Room, geniş bir komut envanteri için `Get-Command`’ı ve kapsamı daraltmak için `-CommandType` filtrelemesini (ör. sadece fonksiyonlar) gösteriyor. Bu, tanımadığın sistemlerde hızlı keşif için yüksek değerli bir kalıp. Her şeyi ezberlemek yerine mevcut ortamda neyin var olduğunu sorgulayıp dönen meta verilere göre yön değiştiriyorsun.

## 6) Get-Help ile resmi komut dokümantasyonunu okuma
![06](../../../assets/imported/thm-windows-powershell/M4-02-06.png)
Bu ekran `Get-Date` üzerinde `Get-Help` kullanımını gösteriyor; sözdizimi, açıklama, ilgili bağlantılar ve kullanım varyantları (`-examples`, `-detailed`, `-full`, `-online`) dahil. Pratik ders, komut dokümantasyonunun shell’in içine yerleşik olması. Olaylar sırasında bu, bağlam değiştirmeyi azaltıyor ve riskli komut kullanımından kaçınmaya yardımcı oluyor.

## 7) Alias’lar ve modül keşfi
![07](../../../assets/imported/thm-windows-powershell/M4-02-07.png)
Panel eski komut alışkanlıklarını PowerShell alias’larına (`dir`, `cd`, `cat`) eşliyor, ardından `Find-Module` ile modül keşfine geçiyor. Ayrıca repository sorguları için ön koşulları (internet erişimi) vurguluyor. Bu gerçekçi: kurumsal ortamlar dışa giden bağlantıyı kısıtlayabilir, bu yüzden gallery işlemleri engellendiğinde yedek yöntemlere ihtiyacın olur.

## 8) Modül kurma ve uygulamalı soru-cevap kontrolleri
![08](../../../assets/imported/thm-windows-powershell/M4-02-08.png)
Burada `Install-Module`’ü ve güvenilmeyen repository’ler için güven onaylarını görüyoruz; bu gerçek bir güvenlik karar noktası. Sağ taraf, komut bilgisinin uygulandığı yerel doğrulama/quiz bağlamını gösteriyor. Ekran görüntüsü PowerShell’in genişletilebilirliğinin güçlü olduğunu ama tedarik zinciri güveni konusunu da beraberinde getirdiğini vurguluyor.

## 9) Get-ChildItem / Set-Location ile dosya sisteminde gezinme
![09](../../../assets/imported/thm-windows-powershell/M4-02-09.png)
Bu bölüm `dir`/`ls` davranışını `Get-ChildItem` ile yansıtıyor, ardından `Set-Location` ile dizin değiştiriyor. Kilit nokta denklik artı tutarlılık: PowerShell gezinmeyi sezgisel tutarken nesne farkındalıklı, daha zengin çıktı sunuyor. Analistler için bu, host artefaktları arasında daha hızlı geçiş demek.

## 10) Birleşik cmdlet’lerle öğe oluşturma/silme/taşıma
![10](../../../assets/imported/thm-windows-powershell/M4-02-10.png)
`New-Item`, `Remove-Item`, `Copy-Item` ve `Move-Item` tek bir tutarlı iş akışında gösteriliyor. Parçalı eski komutların aksine PowerShell, dosya ve dizin yönetimini tutarlı kalıplar altında standartlaştırıyor. Bu, operasyonel hataları azaltıyor ve script’leri incelemeyi ve bakımını kolaylaştırıyor.

## 11) Dosya içeriği okuma ve pratik hazine kontrolleri
![11](../../../assets/imported/thm-windows-powershell/M4-02-11.png)
`Get-Content`, `type/cat`’in doğrudan karşılığı olarak kullanılıyor, ardından alıştırma odaklı veri çekme görevleri geliyor. Sağ panel pratik komut çalıştırmayı ve shell bağlamındaki sonuç çıktısını görsel olarak doğruluyor. Bu, teoriyi uygulamalı doğrulamaya bağlıyor ki bu da otomasyondan önce şart.

## 12) Pipeline temelleri: nesne çıktısını sıralama
![12](../../../assets/imported/thm-windows-powershell/M4-02-12.png)
Bu ekran görüntüsü, `Get-ChildItem`’dan gelen nesne akışlarının `Sort-Object Length` ile sıralandığı pipeline mantığını tanıtıyor. Temel ders, PowerShell pipeline’larının sadece string’leri değil tipli verileri işlemesi. Bu da daha temiz veri işlemleri ve daha az ayrıştırma yükü sağlıyor.

## 13) Filtreleme ve karşılaştırma operatörleri
![13](../../../assets/imported/thm-windows-powershell/M4-02-13.png)
`Where-Object` örnekleri uzantı tabanlı ve joker karakterli isim filtrelemesini gösteriyor, ardından `-eq`, `-gt`, `-ge`, `-lt`, `-le`, `-ne` gibi operatörleri açıklıyor. Bu, triyaj filtrelemesinin temeli: manuel kaydırmaya gerek kalmadan şüpheli dosyaları, boyutları veya adları hızlıca ayırmak.

## 14) Özellik seçme ve metin kalıbı arama
![14](../../../assets/imported/thm-windows-powershell/M4-02-14.png)
`Select-Object` çıktıyı gereken alanlara indiriyor, `Select-String` ise regex desteğiyle içerik araması yapıyor. Birlikte bir inceleme kalıbı oluşturuyorlar: önce gürültüyü azalt, sonra hedefli kanıt ara. Bu özellikle büyük log/dosya bağlamlarında faydalı.

## 15) Sistem kimliği ve yerel hesap istihbaratı
![15](../../../assets/imported/thm-windows-powershell/M4-02-15.png)
`Get-ComputerInfo` ve `Get-LocalUser` hızlı bir host profili ve kullanıcı hesabı envanteri sağlıyor, ardından `Get-NetIPConfiguration` arayüz seviyesinde ağ bağlamı ekliyor. Modül, bu komutların host triyajında neden genellikle ilk müdahaleci olduğunu gösteriyor: temel sistem kimliğini ve hesap durumunu hızlıca ortaya koyuyorlar.

## 16) Arayüzler genelinde detaylı IP envanteri
![16](../../../assets/imported/thm-windows-powershell/M4-02-16.png)
`Get-NetIPAddress` çıktısı loopback, IPv4, IPv6, durum/köken meta verileri ve arayüz bağlantısını içeriyor. Pratik değer bütünlük: daha basit görünümlerde gözden kaçabilecek pasif veya ikincil adresleri tespit edebiliyorsun.

## 17) Kullanıcı/servis ipuçlarından uygulamalı av challenge’ı
![17](../../../assets/imported/thm-windows-powershell/M4-02-17.png)
Ekran görüntüsü soru prompt’larını terminal kanıtıyla birleştirerek gizli kullanıcı bağlamını ve açıklayıcı slogan ipuçlarını bulmayı gösteriyor. Bu, yaygın bir analist iş akışını simüle ediyor: hedef nesneyi belirleyene kadar hesap meta verilerini dosya sistemi artefaktlarıyla ilişkilendir.

## 18) Gerçek zamanlı analiz: process’ler ve servisler
![18](../../../assets/imported/thm-windows-powershell/M4-02-18.png)
`Get-Process` ve `Get-Service` dinamik çalışma zamanı görünürlüğü sağlıyor (kaynak kullanımı, durum, servis durumu). Bu, statik listelemeden operasyonel izlemeye bir geçişi işaret ediyor ve aktif olaylar sırasında anomalileri fark etmek için önemli.

## 19) Ağ oturumları + bütünlük hash’leme
![19](../../../assets/imported/thm-windows-powershell/M4-02-19.png)
`Get-NetTCPConnection` bağlantı seviyesinde durum farkındalığı için kullanılırken, `Get-FileHash` bütünlük doğrulaması ekliyor. Bu ikisi birlikte güçlü olay müdahalesi yapı taşları: şüpheli ağ davranışını tespit et ve kritik dosyaların değiştirilip değiştirilmediğini doğrula.

## 20) Alternate Data Streams (ADS) incelemesi ve challenge’ın kapanışı
![20](../../../assets/imported/thm-windows-powershell/M4-02-20.png)
Bu bölüm, `:$DATA` dışındaki NTFS alternatif stream’lerini listelemek için `Get-Item -Stream *` kullanımını gösteriyor. Panel ardından önceki kavramları challenge’ı tamamlamak için zincirliyor: hash doğrulama, process sahibi alanları ve servis kurcalama göstergeleri. Tek komutluk cevaplar yerine çok cmdlet’li akıl yürütmenin sağlam bir örneği.

## 21) Invoke-Command ile scripting ve uzaktan çalıştırma
![21](../../../assets/imported/thm-windows-powershell/M4-02-21.png)
Sonuç bölümü scripting’i ölçekli otomasyon olarak tanıtıyor ve `-ScriptBlock` kalıpları dahil yerel/uzaktan çalıştırma için `Invoke-Command`’a odaklanıyor. Güvenlik açısından önemi açık: blue team’ler bunu filo genelinde kontroller ve müdahale otomasyonu için kullanıyor; red team’ler de uzaktan çalıştırma yolları için benzer yapı taşlarını kullanabiliyor. Bu komuta hâkim olmak, manuel shell kullanımı ile operasyonel otomasyon arasındaki boşluğu kapatıyor.

## Önemli Çıkarımlar
- PowerShell’in nesne pipeline’ı, sadece metin tabanlı CLI iş akışlarına göre en büyük işlevsel avantaj.
- Önce keşif alışkanlıkları (`Get-Command`, `Get-Help`) hataları azaltır ve alışık olunmayan görevlerin yürütülmesini hızlandırır.
- Dosya/ağ/process/hesap cmdlet’leri Windows’ta eksiksiz bir temel triyaj araç seti oluşturur.
- Filtreleme/seçme/arama (`Where-Object`, `Select-Object`, `Select-String`) büyük çıktıları eyleme dönüştürülebilir kanıta çevirir.
- `Invoke-Command` ve scripting, tek seferlik komutlardan tekrarlanabilir güvenlik operasyonlarına geçişin köprüsüdür.

---

- [TryHackMe room’u](https://tryhackme.com/room/windowspowershell)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Cyber_Security_101/M4-02-Windows_PowerShell.md)
