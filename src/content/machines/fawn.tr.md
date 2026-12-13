---
summary: "Anonim girişe açık bir FTP sunucusu ve içinde bekleyen bayrak."
techniques: ["Servis ve sürüm tespiti", "Anonim FTP girişi", "get ile dosya indirme"]
---

Taramada `21/tcp` üzerinde `vsFTPd 3.0.3` çıktı. FTP'ye `anonymous` ile bağlanmayı denedim ve kabul etti.

`ls` ile baktığımda tek dosya `flag.txt`'ti; `get flag.txt` ile indirip açtım. Makine kısaydı ama anonim FTP'yi her seferinde denemem gerektiğini burada aklıma yazdım. Sonraki makinelerde, Crocodile'da ve Funnel'da, gerçekten işe yaradı.
