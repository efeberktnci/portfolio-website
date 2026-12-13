---
summary: "Handlebars’ta SSTI ile Node.js üzerinden root olarak komut çalıştırma."
techniques: ["Web yığınının parmak izini çıkarma", "Şablon motorunu hata mesajından tespit etme", "Handlebars SSTI payload’ları", "Node.js process.mainModule’e erişme", "child_process ile komut çalıştırma"]
---

Starting Point'te en çok uğraştığım makine buydu. Nmap'te SSH ve Node.js/Express çalışan bir web servisi vardı, Wappalyzer da Express ve Node.js'i doğruladı. E-posta formuna `{{7*7}}` yazınca `49` yerine bir hata çıktı ve hata mesajında Handlebars'ın yolu görünüyordu. Şablon motorunu böyle öğrenmek hoşuma gitti.

Payload'u URL encode edip Burp Repeater'da denedim. İlk denemede `require is not defined` hatası aldım ve bir süre takıldım; `require` doğrudan kullanılamıyordu. Sonunda `global.process.mainModule.require` ile Node.js'in kendi modüllerine ulaştım ve `whoami` `root` döndü. O yanıtı gördüğüm an bu makinedeki en güzel andı. Aynı yoldan `/root/flag.txt`'i okudum.
