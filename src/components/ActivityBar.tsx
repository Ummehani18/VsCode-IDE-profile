import { Files, Search, GitBranch, Play, LayoutGrid, UserCircle2 } from 'lucide-react';

interface Props {
  onProfileClick: () => void;
}

export default function ActivityBar({ onProfileClick }: Props) {
  return (
    <div className="w-11 shrink-0 flex flex-col items-center gap-5 py-3 border-r border-border bg-titlebar">
      <Files size={18} />
      <Search size={18} className="text-dim" />
      <GitBranch size={18} className="text-dim" />
      <Play size={18} className="text-dim" />
      <LayoutGrid size={18} className="text-dim" />
      <button
        onClick={onProfileClick}
        className="mt-auto text-dim hover:text-main transition-colors"
        aria-label="Toggle profile panel"
        title="Profile"
      >
        <UserCircle2 size={18} />
      </button>
    </div>
  );
}
