---
summary: "Anonim “public” modülü açık bir rsync sunucusu."
techniques: ["rsync modüllerini listeleme", "Anonim rsync erişimi", "rsync ile uzak dosyaları kopyalama"]
---

rsync'i daha önce sadece dosya kopyalamak için biliyordum, sunucu olarak çalışabildiğini burada öğrendim. `rsync --list-only rsync://<target-ip>/` ile, kullanıcı adı vermeden modülleri listeledim ve anonim paylaşım olarak tanımlanmış `public` modülü çıktı.

Hiçbir şey indirmeden önce içine baktım, kökte `flag.txt` vardı. Sonra tek komutla kendi dizinime kopyalayıp `cat` ile okudum. Önce listeleyip sonra almak, burada edindiğim küçük ama iyi bir alışkanlık oldu.
