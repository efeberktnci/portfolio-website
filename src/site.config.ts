/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE IDENTITY — the single source of truth for every personal detail.
 *
 *  Components never hardcode identity. Edit this file (and only this file)
 *  to change your name, alias, links, copy and availability.
 *
 *  Anything left as an empty string ('') is simply not rendered.
 *  Nothing here is secret: this file ships to the public site. Never put
 *  tokens, private emails you don't want scraped, or API keys here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  /** Public URL. Overridden at build time by the SITE_URL env variable
   *  (set it in Cloudflare Pages → Settings → Environment variables).
   *  Changing domains = change SITE_URL. Nothing else. */
  url: 'https://example.pages.dev',

  /** Language / locale for <html lang> and Open Graph. */
  lang: 'en',
  locale: 'en_US',

  /** Short brand string used in titles: "Page — {title}". */
  title: 'tanci',
  /** Default meta description. */
  description:
    'Efeberk Tancı — computer engineering student documenting pentesting labs, write-ups and security notes.',
} as const;

export const identity = {
  /** Your real or professional display name. Placeholder until chosen. */
  displayName: 'Efeberk Tancı',
  /** Alias / handle — drives the wordmark. Placeholder until chosen. */
  alias: 'tanci',
  /** One-line role. */
  role: 'Computer Engineering Student · Pentesting & Security',
  /** Hero statement (temporary copy — change freely). */
  statement: 'Exploring systems. Understanding vulnerabilities. Building better defenses.',
  /** Supporting paragraph under the hero statement. */
  intro:
    'A working archive of the machines I break, the notes I keep, the tools I build and the research I publish — documented in public, honestly, as I learn.',
  /** Longer bio for the About page. Markdown is not parsed here — plain text paragraphs. */
  bio: [
    "I'm a computer engineering student. I work through pentesting and cybersecurity labs and document what I learn in technical notes and write-ups.",
    "I'm building my skills in network security, application security and the defensive side through hands-on projects.",
  ],
  /** Path under /public, or '' for the typographic monogram fallback. */
  photo: '/portrait.webp',
  location: '',
  /** Availability indicator. Set `show: false` to hide it everywhere. */
  availability: {
    show: true,
    label: 'Open to internships & junior security roles',
  },
} as const;

export const links = {
  github: 'https://github.com/efeberktnci',
  linkedin: 'https://www.linkedin.com/in/efeberktnci/',
  instagram: '',
  hackthebox: 'https://profile.hackthebox.com/profile/019eaa3b-3b27-719b-a016-54a21b2e66f6',
  tryhackme: 'https://tryhackme.com/p/efeberktanci',
  email: 'efeberktanci@gmail.com',
  /** Path under /public (e.g. '/cv.pdf') or an external URL. */
  cv: '/cv/efeberk-tanci-cv-en.pdf',
  /** Optional second-language CV (Turkish). '' to hide. */
  cvTr: '/cv/efeberk-tanci-cv-tr.pdf',
} as const;

/** "Currently" panel on the homepage. Edit freely; keep it true. */
export const currentFocus = {
  updated: '2026-12-09',
  items: [
    { label: 'Practicing', value: 'Hack The Box labs' },
    { label: 'Writing', value: 'Technical write-ups for the labs I complete' },
    { label: 'Studying', value: 'Pentesting, network & system security' },
  ],
} as const;

/** About page facts. Only list what is real. Empty arrays are hidden. */
export const profile = {
  education: [
    { title: 'Computer Engineering (BEng)', org: 'VIZJA University', period: '3rd year, 2nd semester · GPA 4.44 / 5.00' },
  ] as { title: string; org: string; period: string }[],
  interests: [
    'Penetration testing',
    'Network & system security',
    'Web application security',
    'SOC analysis & detection',
  ],
  goals: [
    'Document every lab I complete with a defensive takeaway, not just an exploit path.',
    'Earn CompTIA Security+ (SY0-701) and HTB CPTS — both exams planned for 2027.',
  ],
  /** Skill areas. Each one is evidenced by tags that exist in your content —
   *  the About page counts matching entries automatically. No percentages. */
  skills: [
    { area: 'Enumeration & recon', tags: ['enumeration', 'nmap', 'recon'] },
    { area: 'Web exploitation', tags: ['web', 'sqli', 'ssti', 'lfi'] },
    { area: 'Privilege escalation', tags: ['privesc', 'linux', 'windows'] },
    { area: 'Active Directory', tags: ['active-directory', 'kerberos'] },
    { area: 'Python & automation', tags: ['python', 'automation'] },
    { area: 'Networking', tags: ['networking'] },
  ],
} as const;

/** Feature flags. */
export const features = {
  /** Cloudflare Web Analytics token (free, cookieless). Leave '' to disable.
   *  It is a public beacon token, not a secret. */
  cloudflareAnalyticsToken: '',
  /** Show the RSS link in the footer. */
  rss: true,
} as const;

/** Primary navigation — order matters. */
export const nav = [
  { href: '/', label: 'Home' },
  { href: '/machines/', label: 'Machines' },
  { href: '/writeups/', label: 'Writeups' },
  { href: '/projects/', label: 'Projects' },
  { href: '/notes/', label: 'Notes' },
  { href: '/research/', label: 'Research' },
  { href: '/about/', label: 'About' },
] as const;

/* ── Turkish copy ───────────────────────────────────────────────────────────
 * Same shape as above, prose only. Read through siteCopy(lang) so a page
 * always gets one consistent language.
 */
const tr = {
  site: {
    description:
      'Efeberk Tancı — sızma testi laboratuvarlarını, writeup’ları ve güvenlik notlarını belgeleyen bir bilgisayar mühendisliği öğrencisi.',
  },
  identity: {
    role: 'Bilgisayar Mühendisliği Öğrencisi · Sızma Testi ve Güvenlik',
    statement: 'Sistemleri keşfetmek. Zafiyetleri anlamak. Daha iyi savunmalar kurmak.',
    intro:
      'Kırdığım makinelerin, tuttuğum notların, geliştirdiğim araçların ve yayımladığım araştırmaların çalışan bir arşivi — öğrendikçe, dürüstçe ve herkese açık şekilde belgeleniyor.',
    bio: [
      'Bilgisayar mühendisliği öğrencisiyim. Sızma testi ve siber güvenlik laboratuvarları üzerinde çalışıyor, öğrendiklerimi teknik notlar ve writeup’larla belgeliyorum.',
      'Ağ güvenliği, uygulama güvenliği ve savunma tarafındaki becerilerimi uygulamalı projelerle geliştiriyorum.',
    ],
    availability: { show: true, label: 'Staj ve junior güvenlik pozisyonlarına açığım' },
  },
  currentFocus: {
    items: [
      { label: 'Pratik', value: 'Hack The Box laboratuvarları' },
      { label: 'Yazıyorum', value: 'Tamamladığım laboratuvarlar için teknik writeup’lar' },
      { label: 'Çalışıyorum', value: 'Sızma testi, ağ ve sistem güvenliği' },
    ],
  },
  profile: {
    education: [
      { title: 'Bilgisayar Mühendisliği (Lisans)', org: 'VIZJA University', period: '3. sınıf, 2. dönem · GNO 4.44 / 5.00' },
    ],
    interests: ['Sızma testi', 'Ağ ve sistem güvenliği', 'Web uygulama güvenliği', 'SOC analizi ve tespit'],
    goals: [
      'Tamamladığım her laboratuvarı yalnızca bir saldırı yoluyla değil, savunma tarafındaki dersiyle birlikte belgelemek.',
      'CompTIA Security+ (SY0-701) ve HTB CPTS almak — iki sınav da 2027 için planlandı.',
    ],
    skills: [
      'Keşif ve bilgi toplama',
      'Web istismarı',
      'Yetki yükseltme',
      'Active Directory',
      'Python ve otomasyon',
      'Ağ',
    ],
  },
  nav: ['Ana sayfa', 'Makineler', 'Writeup’lar', 'Projeler', 'Notlar', 'Araştırma', 'Hakkımda'],
} as const;

/** Every piece of identity copy in one language. */
export function siteCopy(lang?: string) {
  if (lang !== 'tr') return { site, identity, currentFocus, profile, nav, links, features };
  return {
    site: { ...site, ...tr.site, lang: 'tr', locale: 'tr_TR' },
    identity: { ...identity, ...tr.identity },
    currentFocus: { ...currentFocus, items: tr.currentFocus.items },
    profile: {
      ...profile,
      education: tr.profile.education,
      interests: tr.profile.interests,
      goals: tr.profile.goals,
      skills: profile.skills.map((s, i) => ({ ...s, area: tr.profile.skills[i] ?? s.area })),
    },
    nav: nav.map((n, i) => ({ ...n, label: tr.nav[i] ?? n.label })),
    links,
    features,
  };
}
