---
summary: "Erişim kontrolü kapalı bir MongoDB, mongosh ile okunan bayrak."
techniques: ["27017/tcp üzerindeki MongoDB’yi tespit etme", "mongosh ile bağlanma", "Veritabanlarını ve koleksiyonları listeleme"]
---

Bu makinede beni en çok uğraştıran şey açık değil, araçtı. Sunucu eski bir MongoDB 3.6.8'di, ona uyan bir istemci sürümü bulmam gerekti; `mongosh` 2.3.2'yi indirip onunla `27017`'ye bağlandım.

Bağlanınca sunucu, erişim kontrolünün kapalı olduğunu kendisi söyledi. `show dbs` ile `sensitive_information` veritabanını buldum, içinde `flag` koleksiyonu vardı; `db.flag.find()` ile okudum. Doğru sürümü bulmak bayraktan daha zor geldi ama öğretici oldu.
