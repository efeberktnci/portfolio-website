---
summary: "Web sitesinin arkasında yazılabilir, S3 uyumlu bir bucket var — bir PHP dosyası yükle, çalışsın."
techniques: ["Sanal host keşfi", "AWS CLI ile S3 kullanımı", "Yazılabilir bir bucket’a dosya yükleme", "Web sunucusu üzerinden komut çalıştırma"]
---

Three’nin web sitesi, **sanal host keşfiyle** (`s3.thetoppers.htb`) bulunan **S3 uyumlu bir bucket**’tan sunuluyor. Bucket **kimlik bilgisi olmadan yazılabilir** ve yüklenen her şey PHP web sunucusu tarafından sunuluyor — ve çalıştırılıyor.

**Ne öğretiyor:** alt alan adı/vhost keşfi, AWS CLI’ı özel bir uç noktaya karşı kullanma ve herkese açık yazma erişimi şeklindeki bulut yanlış yapılandırması.

**Çözüm:** en az yetki ilkesine uygun IAM politikalarıyla özel bucket’lar kullanın ve bir depolama bucket’ının asla çalıştırılabilir bir web kökü olarak da kullanılmasına izin vermeyin.
