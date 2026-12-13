---
summary: "Erişim kontrolü kapalı MongoDB 3.6.8: mongosh ile bağlan ve flag koleksiyonunu oku."
techniques: ["27017/tcp üzerindeki MongoDB’yi tespit etme", "mongosh ile bağlanma", "Veritabanlarını ve koleksiyonları listeleme"]
---

Mongod, `27017/tcp` üzerinde **erişim kontrolü kapalı** bir **MongoDB 3.6.8** sunuyor — sunucu bağlanırken bu konuda uyarı bile veriyor. `sensitive_information` adlı bir veritabanında `flag` koleksiyonu duruyor.

**Ne öğretiyor:** NoSQL keşfi (`show dbs`, `use`, `show collections`, `find()`) ve istemci/sunucu sürüm uyumluluğu üzerine pratik bir ders: bu sunucuyla konuşmak için daha eski bir shell sürümü gerekti.

**Çözüm:** kimlik doğrulamayı açın, veritabanını localhost’a veya özel bir arayüze bağlayın ve internetten uzak tutun.
