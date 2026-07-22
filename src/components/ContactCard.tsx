import { Mail, Github, Linkedin, Link2, ExternalLink } from 'lucide-react';
import { contactLinks } from '../data/contact';

const iconMap: Record<string, typeof Mail> = {
  Email: Mail,
  GitHub: Github,
  LinkedIn: Linkedin,
};

export default function ContactCard() {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold flex items-center gap-2">✉ Contact &amp; Socials</div>
        <span className="text-dim text-[11px]">say hi</span>
      </div>
      <div className="space-y-2">
        {contactLinks.map(({ label, value, href }) => {
          const Icon = iconMap[label] ?? Link2;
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
