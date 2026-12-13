---
title: "Veritabanı ve SQL Temelleri"
description: "İlk ekran görüntüsü bağlamı belirliyor: uygulamalar yapılandırılmış bilgiyi veritabanlarında saklar ve SQL bu bilgiyi almak ve üzerinde değişiklik yapmak için kullanılan dildir."
---

## Yönetici Özeti
- Bu oda ilişkisel veritabanı temellerini ve temel SQL sorgu kalıplarını tanıtıyor.
- Pratik okuma/yazma işlemlerine odaklanıyor: veri seçmek, satırları filtrelemek ve tablo yapısını anlamak.
- AppSec için bu oda temel niteliğinde, çünkü injection riskleri doğrudan uygulamaların SQL sorgularını nasıl oluşturup çalıştırdığına bağlı.

## Adım Adım Çözüm (Kanıt + Analiz)

### 1) Veritabanı kavramına giriş ve SQL neden önemli
![M6-05-1 veritabanı girişi](../../../assets/imported/thm-database-sql-basics/M6-05-1.png)
İlk ekran görüntüsü bağlamı belirliyor: uygulamalar yapılandırılmış bilgiyi veritabanlarında saklar ve SQL bu bilgiyi almak ve üzerinde değişiklik yapmak için kullanılan dildir. Bu da AppSec mühendislerinin önemsediği veri sınırını tam olarak oluşturuyor: uygulama katmanındaki kullanıcı girdisi eninde sonunda veritabanı sorgularına dönüşüyor.

### 2) Tablo, satır ve sütun modeli
![M6-05-2 tablo modeli](../../../assets/imported/thm-database-sql-basics/M6-05-2.png)
Bu bölüm ilişkisel yapıyı net şekilde açıklıyor: tablolar varlıkları, satırlar tekil kayıtları, sütunlar ise nitelikleri temsil eder. Bu modeli anlamak kritik, çünkü saldırı etkisi genellikle tablo/satır kapsamında ölçülür (hangi veriler okunabilir, değiştirilebilir veya silinebilir).

### 3) SELECT ifadeleriyle temel sorgu akışı
![M6-05-3 select temelleri](../../../assets/imported/thm-database-sql-basics/M6-05-3.png)
Burada birincil okuma işlemi olan `SELECT` kullanımına geçiyoruz. Ana ders sorgu hassasiyeti: sadece ihtiyaç duyulan alanları seçmek ve sonuç kümelerini anlamak. Güvenlik açısından özensiz sorgu oluşturma gereksiz maruziyeti artırır ve olası sızıntı yüzeylerini genişletir.

### 4) Filtreleme ve koşul mantığı (WHERE kullanımı)
![M6-05-4 where filtreleme](../../../assets/imported/thm-database-sql-basics/M6-05-4.png)
Ekran görüntüsü `WHERE` ile koşula dayalı veri çekmeyi öne çıkarıyor. Bu, başlangıç seviyesi SQL’in güvenlik açısından en önemli kısımlarından biri, çünkü kullanıcının sağladığı filtreler genellikle bu clause’a eşleniyor. Doğrulama ve parametreleştirme eksikse, tam olarak bu sorgu alanı SQL injection bölgesine dönüşüyor.

### 5) Pratik SQL etkileşimi ve çıktının yorumlanması
![M6-05-5 pratik konsol](../../../assets/imported/thm-database-sql-basics/M6-05-5.png)
Bu pratik bölüm gerçek komut çalıştırmayı ve sonuç yorumlamayı gösteriyor. Operasyonel alışkanlıkları pekiştiriyor: sorguyu çalıştır, dönen satırları incele, varsayımları doğrula, sonra yinele. Bu alışkanlıklar ileride zafiyetleri yeniden üretirken veya düzeltmeleri doğrularken vazgeçilmez.

### 6) Soru kontrol noktaları ve kavram doğrulama
![M6-05-6 kontrol noktası cevapları](../../../assets/imported/thm-database-sql-basics/M6-05-6.png)
Kontrol noktası; komutun amacını, sözdizimi yapısını ve verinin yorumlanmasını anladığımı doğruluyor. Bu aşama, öğrencinin komutları mekanik şekilde ezberlemek yerine SQL anahtar kelimelerini davranışla eşleyebilmesini sağlıyor.

### 7) SQL temellerinin son pekişmesi
![M6-05-7 son durum](../../../assets/imported/thm-database-sql-basics/M6-05-7.png)
Son kanıt, temel ilişkisel/SQL düşüncesinin tamamlandığını ve pekiştiğini gösteriyor. Bu noktada öğrenci, web girdisinden SQL çalıştırmaya uzanan yollara geçmek için gereken asgari temele sahip; bu da önümüzdeki AppSec odaklı lab’leri doğrudan destekliyor.

## Önemli Çıkarımlar
- SQL temelleri sadece veritabanı becerisi değil; injection riskini anlamanın doğrudan ön koşulu.
- Tablo/satır/sütun düşüncesi, saldırı etkisi ve veri maruziyeti kapsamı hakkında akıl yürütmeye yardımcı olur.
- `SELECT` + `WHERE`, hem normal uygulama davranışının hem de birçok SQLi exploit yolunun merkezindedir.
- Uygulamalı sorgu çalıştırmak, güvenli test ve düzeltme için gereken hata ayıklama disiplinini geliştirir.

---

- [TryHackMe odası](https://tryhackme.com/room/databasesqlbasics)
- [GitHub’daki kaynak](https://github.com/efeberktnci/cybersecurity-portfolio/blob/HEAD/writeups/tryhackme/Learning_Paths/Pre_Security/M6-05-Database_SQL_Basics.md)
