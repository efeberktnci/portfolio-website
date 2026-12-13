---
title: "DNS’e Detaylı Bakış"
description: "Bu oda DNS’i üç açıdan ele alıyor: 1) DNS nedir ve neden ona ihtiyaç duyarız, 2) Alan adları nasıl yapılandırılır (hiyerarşi), 3) DNS operasyonel olarak nasıl çalışır (kayıt türleri + çözümleme akışı + önbellekleme) ve gerçek DNS kayıtlarını okumaya yönelik küçük bir pratik alıştırmayla bitiyor…"
---

## Yönetici Özeti
DNS (Domain Name System), internetin "telefon rehberi"dir; ama güvenlik açısından bundan çok daha fazlasıdır:

- Neredeyse her web isteği için **kritik bir bağımlılıktır** (HTTP daha başlamadan önce devreye girer).
- **Güven kararları** doğurur (hangi resolver’ı kullandığın, hangi yanıtları kabul ettiğin, bunları ne kadar süre önbellekte tuttuğun).
- Kötüye kullanımın sık hedefidir: yanlış yapılandırmalar, spoofing, cache poisoning ve DNS üzerinden veri sızdırma.

Bu oda DNS’i üç açıdan anlatıyor:
1) **DNS nedir** ve neden ona ihtiyaç duyarız,
2) **Alan adları nasıl yapılandırılır** (hiyerarşi),
3) **DNS operasyonel olarak nasıl çalışır** (kayıt türleri + çözümleme akışı + önbellekleme),
ve gerçek DNS kayıtlarını okumaya yönelik küçük bir pratik alıştırmayla bitiyor.

---

## Kanıtlar (1–6) + derinlemesine analiz

### 1) DNS nedir? ("isim → IP" çeviri katmanı)
![01](../../../assets/imported/thm-dns-in-detail/M3-01-01.png)

Ne görüyorsun:
- İnsanların `tryhackme.com` gibi isimleri tercih ettiğini, bilgisayarların ise `104.26.10.229` (IPv4 örneği) gibi sayısal adreslere ihtiyaç duyduğunu anlatan kısa bir açıklama.

Bir URL yazdığında aslında ne oluyor:
- Tarayıcın bir IP adresini öğrenene kadar `tryhackme.com`’a bağlanamaz.
- DNS şu eşlemeleri yapan sistemdir:
  - **alan adı** → **IP adresi** (A/AAAA) ya da
  - **alan adı** → **başka bir isim** (CNAME) ya da
  - **alan adı** → **mail sunucuları** (MX) vb.

Bu neden güvenlik açısından önemli:
- DNS, TLS’ten ve HTTP’den *önce* gerçekleşir. DNS ele geçirilirse kullanıcılar yanlış sunucuya yönlendirilebilir.
- Kurumların güvenilir resolver’lara ve DNS güvenliğine bu yüzden önem verdiğini, phishing’in de çoğu zaman benzer görünümlü alan adlarıyla başladığını buradan anlayabiliriz.

---

### 2) Alan adı hiyerarşisi (root, TLD, ikinci seviye alan adı, alt alan adları)
![02](../../../assets/imported/thm-dns-in-detail/M3-01-02.png)

Ne görüyorsun:
- Şunları içeren görsel bir ağaç:
  - **Root domain** (en üst / “.”),
  - `.com`, `.edu`, `.gov`, `.mil` gibi **TLD**’ler,
  - ve her birinin altında örnek ikinci seviye alan adları.
- **TLD**, **ikinci seviye alan adı** ve **alt alan adı** kavramlarını açıklayan metin bölümleri.

Bir alan adını doğru okumak:
- Alan adı hiyerarşi açısından sağdan sola okunur:
  - `admin.tryhackme.com`
    - TLD: `.com`
    - ikinci seviye: `tryhackme`
    - alt alan adı/host etiketi: `admin`

Pratik çıkarım:
- Gerçek sistemlerde alt alan adları son derece yaygındır (`api.`, `admin.`, `cdn.`, `staging.`).
- Pek çok güvenlik bulgusu “unutulmuş bir alt alan adı” ile başlar (ör. eski admin panelleri ya da geliştirme endpoint’leri).

Güvenlik açısı:
- Enumeration: isimlendirme kalıplarını bilmek keşfi daha akıllı hale getirir (rastgele tahmin yürütmezsin).
- Politika: cookie’ler, same-site kapsamı ve CORS kararları çoğu zaman alt alan adlarıyla etkileşime girer.

---

### 3) Alan adı isimlendirme kuralları (uzunluk sınırları + izin verilen karakterler)
![03](../../../assets/imported/thm-dns-in-detail/M3-01-03.png)

Ne görüyorsun:
- Şunları soran bir quiz bölümü:
  - bir alt alan adının/etiketin maksimum uzunluğu,
  - izin verilmeyen karakterler,
  - tam bir alan adının maksimum uzunluğu,
  - `.co.uk`’nin ne tür bir TLD olduğu.

Bu neden önemli (bilgi yarışmasının ötesinde):
- Bu kurallar saldırganların neyi kaydedebileceğini belirler:
  - tire hileleri,
  - benzer görünümlü isimler (homoglyph’ler),
  - aşırı uzun isimler parser’ları/loglama sistemlerini zorlayabilir.

Güvenlik açısı:
- Alan adı kısıtlamaları phishing’i engellemez; yalnızca sözdizimsel geçerliliği tanımlar.
- Savunma tarafı için ccTLD ile gTLD farkını anlamak, alan adlarının neden “alışılmadık görünüp” yine de normal olabildiğini fark etmeye yardımcı olur (ör. çok parçalı ülke kodu yapıları).

---

### 4) DNS kayıt türleri (A, AAAA, CNAME, MX, TXT)
![04](../../../assets/imported/thm-dns-in-detail/M3-01-04.png)

Ne görüyorsun:
- Yaygın DNS kayıt türlerinin ve neyi temsil ettiklerinin listesi:
  - **A**: alan adı → IPv4 adresi
  - **AAAA**: alan adı → IPv6 adresi
  - **CNAME**: alan adı → başka bir alan adı (takma ad)
  - **MX**: e-posta teslimatı için mail exchanger’lar
  - **TXT**: serbest metin kayıtları (çoğunlukla doğrulama ve e-posta güvenlik politikaları için kullanılır)

Bunlar gerçek güvenlik çalışmalarında nasıl karşına çıkar:
- **A/AAAA**: doğrudan altyapı görünürlüğü (bir alan adının hangi IP’leri gösterdiği).
- **CNAME**: “dangling DNS” sorunlarının yaygın kaynağı (artık var olmayan / sahiplenilebilecek bir kaynağı gösterir).
- **MX/TXT**: e-posta spoofing’ini önlemek veya sahipliği doğrulamak için kullanılır:
  - SPF/DMARC/DKIM genellikle TXT kayıtlarında bulunur.
  - Yanlış yapılandırılmış TXT kayıtları iç araçları ya da üçüncü taraf servisleri ifşa edebilir.

---

### 5) Bir DNS isteği sırasında neler oluyor (recursive + root + authoritative + önbellekleme)
![05](../../../assets/imported/thm-dns-in-detail/M3-01-05.png)

Ne görüyorsun:
- Çözümleme yolculuğunu gösteren numaralı bir diyagram:
  1) yerel önbellek kontrolü,
  2) sorgunun bir **recursive resolver**’a gönderilmesi (genellikle ISS’nin ya da seçtiğin resolver),
  3) resolver’ın **root DNS**’e TLD sunucularını nerede bulacağını sorması,
  4) resolver’ın **TLD sunucularına** authoritative sunucuyu nerede bulacağını sorması,
  5) resolver’ın asıl kaydı **authoritative DNS**’ten istemesi,
  ve ardından sonucun **TTL**’e göre önbelleğe alınması.

Temel kavramlar (çok önemli):
- **Recursive resolver** ağır işi senin yerine yapar ve sonuçları önbelleğe alır.
- **Root/TLD sunucuları** “alan adının nihai yanıtlarını” tutmaz; yetkiyi devrederler.
- **Authoritative sunucular** bir alan adının kayıtları için doğruluğun kaynağıdır.
- **TTL (Time To Live)** önbellekleme süresini belirler:
  - yüksek TTL → tekrarlanan sorgular daha hızlı, değişiklikler daha yavaş
  - düşük TTL → değişiklikler daha hızlı yayılır, DNS yükü artar

Güvenlik açısı:
- Bir saldırgan resolver’ın önbelleğe aldığı şeyi etkileyebilirse, kurbanlar defalarca yanlış yanıt alabilir (cache poisoning’in bilinen bir DNS riski olmasının nedeni budur).
- DNS aynı zamanda bir görünürlük katmanıdır: savunma ekipleri zararlı yazılım C2 trafiğini veya şüpheli sorguları tespit etmek için DNS sorgularını izler.

---

### 6) Pratik DNS sorguları (nslookup + çıktıyı okumak)
![06](../../../assets/imported/thm-dns-in-detail/M3-01-06.png)

Ne görüyorsun:
- Pratik bir görev arayüzü ve şu gibi `nslookup` sorgularını gösteren bir terminal:
  - `nslookup --type=CNAME shop.website.thm`
  - `nslookup --type=TXT website.thm`
  - `nslookup --type=MX website.thm`
- Şunları içeren çıktı:
  - kullanılan resolver (ör. Linux’ta yerel stub olan `127.0.0.53`),
  - yanıtın “non-authoritative” olup olmadığı (önbellekten/recursive resolver’dan geliyor),
  - ve kayıt sonuçları.

Önemli satırları yorumlamak:
- **Server / Address**: sana hangi DNS resolver’ın yanıt verdiği (authoritative sunucu olmak zorunda değil).
- **Non-authoritative answer**: resolver’ın önbelleğe alınmış/devredilmiş bir yanıt döndürüyor; zone’un yetkili kaynağı değil.
- Kayıt çıktıları doğrudan Görev 3’teki kavramlara karşılık gelir (CNAME başka bir ismi gösterir, MX mail exchanger’ları listeler, TXT metin döndürür).

Güvenlik açısı:
- DNS türlerini sorgulamayı bilmek şunlar için şart:
  - alan adı sahipliğini / üçüncü taraf entegrasyonları doğrulamak,
  - SPF/DMARC varlığını kontrol etmek,
  - şüpheli altyapıyı hızlıca incelemek.

---

## Özet (bunu nasıl uygulayacağım)
- DNS web trafiğinin ön koşulu; onu güvenlik sınırının bir parçası olarak ele alıyorum.
- Bir alan adını bileşenlerine (TLD / SLD / alt alan adı) ayırabiliyor ve bunu keşif ve politika değerlendirmesi için kullanabiliyorum.
- Yaygın kayıt türlerini okuyup yorumlayabiliyorum ve operasyonel akışı biliyorum (recursive → root → TLD → authoritative → TTL önbelleği).

---

- [TryHackMe odası](https://tryhackme.com/room/dnsindetail)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M3-01-DNS_in_Detail.md)
