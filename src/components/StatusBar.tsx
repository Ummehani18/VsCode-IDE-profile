import { useI18n } from '../i18n';

interface Props {
  activePage: string;
  activeSection: string;
}

export default function StatusBar({ activePage, activeSection }: Props) {
  const { lang } = useI18n();

  const copyright = lang === 'en'
    ? '© 2026 Umme Hani. Built with ❤ and lots of ☕'
    : '© 2026 ウンメ・ハニ ❤ と ☕ で構築';

  return (
    <div className="h-7 shrink-0 hidden md:flex items-center justify-between px-2 sm:px-4 text-[10px] sm:text-[12px] border-t border-border bg-accentBlue text-onAccent overflow-hidden">
      <div className="truncate">
        <span className="hidden sm:inline">{copyright}</span>
        <span className="sm:hidden">© 2026 Umme Hani</span>
      </div>
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <span className="hidden sm:inline">{activePage} / {activeSection}</span>
        <span>{lang === 'en' ? 'Lang: 2' : '言語: 2'}</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
