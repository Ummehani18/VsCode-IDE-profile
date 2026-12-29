import { Briefcase, Headphones, Home, Mail, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PageId } from './ExplorerSidebar';
import type { LText } from '../lib/localize';
import LocalText from './LocalText';

interface Props {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
  onIntroClick: () => void;
  onContactClick: () => void;
  /** Whether the contact/profile panel is currently open. */
  contactOpen: boolean;
}

interface PageItem {
  page: PageId;
  label: LText;
  icon: LucideIcon;
}

const itemBase =
  'relative flex min-h-[56px] w-full flex-col items-center justify-center gap-0.5 px-1 text-[11px] leading-tight transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accentBlue';

// Order on screen: Home, My Work, Intro (centre), How I Work, Contact
const leftItems: PageItem[] = [
  { page: 'home', label: { en: 'Home' }, icon: Home },
  { page: 'my-work', label: { en: 'My Work' }, icon: Briefcase },
];
const rightItems: PageItem[] = [{ page: 'how-i-work', label: { en: 'How I Work' }, icon: Workflow }];

/**
 * Fixed bottom navigation for small screens (hidden from md upwards, where the Explorer and
 * Activity Bar are used). Sits below overlays (Explorer, profile panel, audio dialog).
 */
export default function MobileNav({ activePage, onPageChange, onIntroClick, onContactClick, contactOpen }: Props) {
  const renderPageItem = ({ page, label, icon: Icon }: PageItem) => {
    const active = activePage === page;
    return (
      <li key={page}>
        <button
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={active ? 'page' : undefined}
          className={`${itemBase} ${active ? 'text-main' : 'text-dim hover:text-main'}`}
        >
          {active && (
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-0.5 w-8 -translate-x-1/2 rounded-full bg-accentBlue"
            />
          )}
          <Icon size={20} aria-hidden="true" />
          <span>
            <LocalText value={label} />
          </span>
        </button>
      </li>
    );
  };

  return (
    <nav
      aria-label="Primary"
      className="glass-bar fixed inset-x-0 bottom-0 z-30 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {leftItems.map(renderPageItem)}

        {/* Intro: same footprint as the others, set apart by an accent-tinted icon */}
        <li className="accent-blue">
          <button
            type="button"
            onClick={onIntroClick}
            aria-haspopup="dialog"
            aria-label="Intro, hear from me"
            className={`${itemBase} text-dim hover:text-main`}
          >
            <span className="tint-chip flex h-7 w-7 items-center justify-center rounded-full">
              <Headphones size={16} aria-hidden="true" />
            </span>
            <span className="tint-text">Intro</span>
          </button>
        </li>

        {rightItems.map(renderPageItem)}

        <li>
          <button
            type="button"
            onClick={onContactClick}
            aria-expanded={contactOpen}
            className={`${itemBase} ${contactOpen ? 'text-main' : 'text-dim hover:text-main'}`}
          >
            <Mail size={20} aria-hidden="true" />
            <span>
              <LocalText value={{ en: 'Contact' }} />
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
