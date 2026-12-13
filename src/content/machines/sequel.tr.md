---
summary: "root kullanıcısına şifresiz açık bir MariaDB."
techniques: ["MySQL/MariaDB servis tespiti", "Parolasız root olarak giriş", "Veritabanlarını, tabloları ve satırları listeleme"]
---

`3306/tcp` üzerinde MySQL uyumlu bir servis vardı; `mysql-info` scripti bunun MariaDB 10.3.27 olduğunu gösterdi. `root` ile, şifreyi boş bırakarak bağlandım ve içeri aldı.

`SHOW DATABASES` ile `htb` veritabanını buldum, `SHOW TABLES` ile `config` tablosunu. Bayrak `id = 5` satırındaydı. Önce bütün tabloyu döktüm, sonra sadece o satırı seçtim; sorguyla aradığımı daraltmak bana iyi alıştırma oldu.
