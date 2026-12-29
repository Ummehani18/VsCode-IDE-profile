import { Files, Play, UserCircle2 } from 'lucide-react';

export type SidebarView = 'explorer' | null;

interface Props {
  activeView: SidebarView;
  onViewClick: (view: SidebarView) => void;
  onProfileClick: () => void;
  onPlayClick: () => void;
}

export default function ActivityBar({ activeView, onViewClick, onProfileClick, onPlayClick }: Props) {
  return (
    <div className="w-11 shrink-0 hidden md:flex flex-col items-center gap-1 py-3 border-r border-border bg-titlebar">
      <button
        onClick={() => onViewClick('explorer')}
        className={`p-2 rounded transition-colors ${
          activeView === 'explorer'
            ? 'text-main border-l-2 border-accentBlue'
            : 'text-dim hover:text-main'
        }`}
        aria-label="Explorer"
        aria-expanded={activeView === 'explorer'}
        title="Explorer"
      >
        <Files size={18} />
      </button>

      <button
        onClick={onPlayClick}
        className="p-2 text-dim hover:text-main transition-colors"
        aria-label="Hear from me"
        title="Hear from me"
      >
        <Play size={18} />
      </button>

      <button
        onClick={onProfileClick}
        className="mt-auto p-2 text-dim hover:text-main transition-colors"
        aria-label="Toggle profile panel"
        title="Profile"
      >
        <UserCircle2 size={18} />
      </button>
    </div>
  );
}
