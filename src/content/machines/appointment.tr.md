---
summary: "Güvensiz SQL üzerine kurulmuş bir giriş formu: admin'# parola kontrolünü yorum satırına çeviriyor."
techniques: ["Giriş formunu tespit etme", "SQL enjeksiyonuyla giriş atlatma", "Sorguyu yorumlarla kesme"]
---

Appointment, giriş formu SQL sorgusunu metin birleştirerek oluşturan bir web uygulaması barındırıyor. Kullanıcı adına `admin'#` yazmak metni kapatıyor ve parola koşulunu yorum satırına çeviriyor; uygulama `admin` olarak oturum açıyor.

**Ne öğretiyor:** klasik SQL enjeksiyonu ile kimlik doğrulama atlatma ve SQL yorum sözdiziminin (`#`, `--`) sorgunun mantığını nasıl değiştirdiği.

**Çözüm:** parametreli sorgular / hazır ifadeler (prepared statements); asla metin birleştirme değil.
