---
summary: "Node.js/Handlebars formundaki sunucu tarafı şablon enjeksiyonu, root olarak komut çalıştırmaya kadar gidiyor."
techniques: ["Web yığınının parmak izini çıkarma", "Şablon motorunu hata mesajından tespit etme", "Handlebars SSTI payload’ları", "Node.js process.mainModule’e erişme", "child_process ile komut çalıştırma"]
---

Bike, e-posta formu **Handlebars** ile işlenen bir **Node.js / Express** sitesi — ve kullanıcı girdisi şablon olarak derleniyor. `{{7*7}}` denemesi bir hata üzerinden motoru ele veriyor; özel hazırlanmış bir Handlebars payload’ı ise `process.mainModule.require`’a ulaşıp `child_process` ile komut çalıştırıyor.

**Ne öğretiyor:** **sunucu tarafı şablon enjeksiyonunun** nasıl tespit edildiği, payload’ları Burp üzerinden gönderirken kodlamanın neden önemli olduğu ve engellenmiş bir `require`’ın nasıl aşılacağı.

**Çözüm:** kullanıcı girdisini asla şablon olarak derlemeyin — veri olarak geçirin — ve web uygulamasını root olarak çalıştırmayın.
