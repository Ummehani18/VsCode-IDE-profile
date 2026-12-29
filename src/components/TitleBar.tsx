import { Files, Play } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';
import { useI18n } from '../i18n';

interface Props {
  onPlayClick?: () => void;
  onExplorerClick?: () => void;
  explorerOpen?: boolean;
}

export default function TitleBar({ onPlayClick, onExplorerClick, explorerOpen = false }: Props) {
  const { lang, toggleLang } = useI18n();

  return (
    <div className="flex items-center justify-between px-3 h-9 shrink-0 border-b border-border bg-titlebar text-[12px]">
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5 ml-1">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        {/* Mobile-only: the Explorer is an overlay below 768px, so give it a labelled entry point */}
        <button
          type="button"
          onClick={onExplorerClick}
          className="md:hidden flex items-center gap-1.5 px-2 py-0.5 rounded border border-border text-[11px] text-dim hover:text-main hover:border-accentBlue transition-colors"
          aria-label="Toggle Explorer navigation"
          aria-expanded={explorerOpen}
        >
          <Files size={13} />
          <span className="max-[399px]:sr-only">Explorer</span>
        </button>
      </div>



      <div className="flex items-center gap-3 text-dim">
        <button
          onClick={toggleLang}
          className="px-2 py-0.5 rounded border border-border text-[11px] font-medium hover:text-main hover:border-accentBlue transition-colors"
          title={lang === 'en' ? 'Switch to Japanese' : 'Switch to English'}
        >
          {lang === 'en' ? '日本語' : 'English'}
        </button>
        <button
          onClick={onPlayClick}
          className="hidden md:inline-flex hover:text-main transition-colors"
          aria-label="Hear from me"
          title="Hear from me"
        >
          <Play size={13} />
        </button>
        <ThemeSwitcher />
      </div>
    </div>
  );
}
