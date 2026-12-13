---
description: "Null oturuma izin veren bir SMB paylaşımına sahip Windows makinesi — paylaşımları listele, içeri gir, dosyayı al."
---

## Tamamlama kanıtı

![Tamamlama kanıtı](../../assets/imported/htb-dancing/01-completion-proof.png)

## Bayrağın alınması

![Pwnbox’ta bayrağın alınması](../../assets/imported/htb-dancing/02-flag-retrieval.png)

## Ne yaptım

1. Pwnbox’tan Dancing hedefine bağlandım ve SMB paylaşımlarını listelemek için `smbclient -L <target-ip>` kullandım.
2. Dört paylaşım buldum: `ADMIN$`, `C$`, `IPC$` ve `WorkShares`. İlk ikisi erişim reddedildi döndürdü; `IPC$` gezilebilir bir dosya listesi vermedi.
3. Erişilebilir dosya paylaşımına `smbclient //<target-ip>/WorkShares -N` ile bağlandım.
4. Paylaşımı listeledim ve `Amy.J` ile `James.P` dizinlerini buldum. `James.P` dizinini açtım ve `flag.txt` dosyasını buldum.
5. Dosyayı SMB istemcisinin `get` komutuyla indirdim, yerel kopyayı açtım ve laboratuvarı tamamlamak için bayrağı gönderdim.

Bayrak değeri bu writeup’ta bilerek yer almıyor.
