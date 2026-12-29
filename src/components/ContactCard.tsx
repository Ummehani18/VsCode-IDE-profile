import { Mail, Github, Linkedin, Instagram, ExternalLink, AtSign, Globe, Pen } from 'lucide-react';
import { useI18n, Lang } from '../i18n';
import contactData from '../data/contact.json';

type LangStr = { en: string; ja: string };
const get = (obj: LangStr, lang: Lang) => obj[lang];

const iconMap: Record<string, typeof Mail> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  medium: Pen,
  threads: AtSign,
  contra: Globe,
};

export default function ContactCard() {
  const { lang } = useI18n();

  return (
    <div className="shrink-0 rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold flex items-center gap-2">{get(contactData.title as LangStr, lang)}</div>
        <span className="text-dim text-[11px]">{get(contactData.subtitle as LangStr, lang)}</span>
      </div>
      {/* Internal scrolling: the heading stays put and the link list scrolls inside the card. */}
      <div
        className="space-y-2 max-h-[260px] overflow-y-auto overscroll-contain pr-1"
        role="region"
        aria-label={get(contactData.title as LangStr, lang)}
      >
        {contactData.links.map(({ label, value, href, icon }) => {
          const Icon = iconMap[icon] ?? Globe;
          return (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
              className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-[12px] hover:border-accentBlue hover:bg-editor transition-colors group"
            >
              <span className="flex items-center gap-2 text-main">
                <Icon size={14} className="text-accentBlue shrink-0" />
                <span className="flex flex-col">
                  <span className="text-dim text-[10px] leading-tight">{label}</span>
                  <span className="leading-tight">{value}</span>
                </span>
              </span>
              <ExternalLink
                size={12}
                className="text-dim opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
