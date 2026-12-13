---
description: "Erişim kontrolü kapalı MongoDB 3.6.8: mongosh ile bağlan ve flag koleksiyonunu oku."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-mongod/01-completion-proof.png)

## Bayrağın alınması

![MongoDB veritabanı, koleksiyon ve bayrak sorgusu](../../assets/imported/htb-mongod/02-flag-retrieval.png)

## Ne yaptım

1. MongoDB’nin indirme sunucusundan MongoDB Shell 2.3.2 arşivini indirip açtım. Bu sürüm, laboratuvardaki MongoDB 3.6.8 sunucusuna başarıyla bağlandı.
2. Hedefin TCP `27017` portundaki MongoDB servisine bağlandım:

   ```bash
   ./mongosh-2.3.2-linux-x64/bin/mongosh mongodb://<target-ip>:27017
   ```

3. `show dbs` çalıştırdım ve `sensitive_information` adlı bir veritabanı buldum.
4. Onu `use sensitive_information` ile seçtim, ardından `show collections` çalıştırıp `flag` koleksiyonunu buldum.
5. Belgesini görüntülemek için `db.flag.find()` çalıştırdım, `flag` alanını okudum ve laboratuvarı tamamlamak için bu değeri gönderdim.

Sunucu, veritabanı erişim kontrolünün kapalı olduğu konusunda uyardı; bu yüzden bağlantı kimlik bilgisi gerektirmedi. Bayrak değeri bu writeup’a yazılmadı.
