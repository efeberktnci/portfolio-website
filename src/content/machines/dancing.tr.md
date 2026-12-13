---
summary: "Şifresiz girilen bir SMB paylaşımı, içinde kullanıcı klasörleri."
techniques: ["smbclient ile SMB paylaşımlarını listeleme", "Paylaşıma null oturumla erişim", "SMB üzerinden dosya indirme"]
---

İlk kez bir Windows makinesine SMB üzerinden baktım. `smbclient -L` ile dört paylaşım listeledim: `ADMIN$`, `C$`, `IPC$` ve `WorkShares`. İlk ikisi erişim reddetti, `IPC$` da gezilebilir bir şey vermedi.

`WorkShares`'e `-N` ile, yani şifresiz bağlandım ve içinde `Amy.J` ve `James.P` klasörleri vardı. Başkasının klasörünü açıyormuşum gibi tuhaf bir his oldu; `James.P`'nin içinde `flag.txt` vardı, `get` ile aldım.
