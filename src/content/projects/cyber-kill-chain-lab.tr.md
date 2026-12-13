---
title: "Cyber Kill Chain SOC laboratuvarı"
description: "Cyber Kill Chain’i aşama aşama izleyen yalıtılmış bir SOC laboratuvarı: Kali’den kontrollü saldırı, Sysmon ve Windows telemetrisi, Wazuh ile tespit, analist incelemesi ve resmî bir olay raporu."
coverAlt: "Port taraması tespit kuralının tetiklendiğini gösteren Wazuh alarm listesi"
---

## Nedir

Üç sanal makineli bir laboratuvar — Kali (saldırgan), Sysmon kurulu Windows 10 (kurban) ve Wazuh çalıştıran Ubuntu (SIEM) — her saldırı adımını geride bıraktığı telemetriyle ilişkilendirmek için kullanılıyor. Her senaryo, MITRE ATT&CK ve Cyber Kill Chain ile eşleştirilmiş bir tespit, bir inceleme ve bir olay raporuyla biter.

## Durum

- **Temel kurulum:** tamamlandı. Wazuh ajan sağlığı, Sysmon Event ID 1 alımı, host-only ağ yolları ve saat senkronizasyonu ekran görüntüsü kanıtları ve SHA-256 kanıt envanteriyle doğrulandı.
- **1. Aşama — Keşif:** tamamlandı. Bir Nmap taraması Windows Güvenlik Duvarı düşürme (drop) günlükleriyle tespit ediliyor, Wazuh’a alınıyor ve özel bir kuralla (`rule.id:100101`) ilişkilendiriliyor. Tam vaka çalışması: [Windows Güvenlik Duvarı günlükleri ve Wazuh ile bir Nmap keşif taramasını tespit etmek](/research/kill-chain-phase-1-recon-detection/).
- **2–9. Aşamalar:** planlandı — çalıştırma, kimlik bilgisi erişimi, kalıcılık, yetki yükseltme, savunmadan kaçınma, yanal hareket, veri toplama, veri sızdırma.

## Benim için neden önemli

Saldırı tarafında çalıştığım her tekniğe savunucunun gözüyle bakmamı zorunlu kılıyor: saldırı gerçekte neyi günlüğe düşürdü ve bir analist bunu fark eder miydi?
