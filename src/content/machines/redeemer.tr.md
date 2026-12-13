---
summary: "Kimlik doğrulaması olmayan bir Redis ve içindeki dört anahtar."
techniques: ["Tam TCP port taraması", "redis-cli ile bağlanma", "Anahtar alanlarını ve anahtarları listeleme"]
---

Redis'le ilk kez burada uğraştım. `nmap -p-` ile tüm portları taradım, `6379/tcp`'de Redis çıktı. `redis-cli` ile bağlandım, şifre istemedi.

`INFO` çıktısında `db0:keys=4` satırını görünce nereye bakacağımı anladım. `SELECT 0` ve `KEYS *` ile dört anahtarı listeledim, aralarında `flag` vardı; `GET flag` ile okudum. Yeni bir servisi komutlarını öğrenerek açmak hoşuma gitti.
