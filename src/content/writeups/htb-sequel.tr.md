---
description: "MariaDB 10.3.27, root’u boş parolayla içeri alıyor; bayrağı bulmak için htb veritabanını incele."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-sequel/05-completion-proof.png)

## Keşif

![MySQL servis taraması](../../assets/imported/htb-sequel/01-mysql-scan.png)

Tarama, TCP/3306’yı MySQL uyumlu olarak tanımladı. `mysql-info` NSE betiği, servisin topluluk tarafından geliştirilen MySQL uyumlu bir sunucu olan MariaDB 10.3.27 olduğunu ortaya koydu.

## MariaDB’ye bağlanma

![MariaDB bağlantısı](../../assets/imported/htb-sequel/02-mysql-connection.png)

Hedefe MariaDB/MySQL istemcisiyle `root` olarak bağlandım ve parolayı boş bıraktım:

```bash
mysql -h <target-ip> -P 3306 -u root -p
```

Sertifika doğrulamasıyla ilgili uyarı yalnızca bilgi amaçlıydı; MariaDB komut istemi bağlantının başarılı olduğunu doğruladı.

## Veritabanını keşfetme

Önce veritabanlarını listeledim, host’a özgü veritabanını seçtim ve tablolarını listeledim:

```sql
SHOW DATABASES;
USE htb;
SHOW TABLES;
```

## Bayrak satırını seçme

`config` tablosunda `id` değeri 5 olan bir satır vardı. Yalnızca o satırı ve değerini seçtim:

```sql
SELECT * FROM config WHERE id = 5;
SELECT value FROM config WHERE id = 5;
```

![Bayrak sorgusu](../../assets/imported/htb-sequel/06-flag-query.png)

Laboratuvarı tamamlamak için görüntülenen değeri gönderdim. Bayrak değeri burada bilerek yazılmadı.
