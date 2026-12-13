import { links } from '../site.config';

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'hackthebox' | 'tryhackme' | 'email';

const LABEL: Record<SocialKey, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  hackthebox: 'Hack The Box',
  tryhackme: 'TryHackMe',
  email: 'Email',
};

/** Only the socials that are actually configured. */
export function socials() {
  return (Object.keys(LABEL) as SocialKey[])
    .filter((k) => links[k])
    .map((k) => ({
      key: k,
      label: LABEL[k],
      href: k === 'email' ? `mailto:${links.email}` : (links[k] as string),
    }));
}
