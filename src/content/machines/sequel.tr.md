---
summary: "MariaDB 10.3.27, root’u boş parolayla içeri alıyor; bayrağı bulmak için htb veritabanını incele."
techniques: ["MySQL/MariaDB servis tespiti", "Parolasız root olarak giriş", "Veritabanlarını, tabloları ve satırları listeleme"]
---

Sequel, `3306/tcp` üzerinde **MariaDB 10.3.27** sunuyor ve `root` veritabanı kullanıcısının **parolası yok**.

**Ne öğretiyor:** `mysql` istemcisiyle bağlanmak, ardından hassas veriyi bulmak için `SHOW DATABASES`, `USE`, `SHOW TABLES` ve `SELECT` adımlarından geçmek — ileride her veritabanı bulgusunda ihtiyaç duyacağınız temel SQL.

**Çözüm:** güçlü bir root parolası belirleyin, uzaktan root girişini kaldırın ve veritabanını localhost’a bağlayın.
