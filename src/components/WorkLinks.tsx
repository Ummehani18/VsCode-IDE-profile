import { Github, Globe, Rocket, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { LinkKind, WorkLink } from '../data/work';
import LocalText, { useLocalize } from './LocalText';

const icons: Record<LinkKind, LucideIcon> = {
  github: Github,
  live: Globe,
  launch: Rocket,
  apk: Smartphone,
};

interface Props {
  links?: WorkLink[];
  projectName: string;
  /** Spacing classes for the list (default: a margin above). */
  className?: string;
}

/** Link buttons for a project. Renders nothing when there are no confirmed links. */
export default function WorkLinks({ links, projectName, className = 'mt-3' }: Props) {
  const text = useLocalize();
  if (!links || links.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={`${projectName} links`}>
      {links.map((link) => {
        const Icon = icons[link.kind];
        return (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${text(link.label)}: ${projectName} (opens in a new tab)`}
              className="inline-flex items-center gap-1.5 rounded border border-border bg-editor px-2.5 py-1 text-[11.5px] text-main transition-colors hover:border-accentBlue hover:text-accentBlue focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentBlue"
            >
              <Icon size={13} aria-hidden="true" />
              <LocalText value={link.label} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
