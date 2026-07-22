import { Atom, Play, SplitSquareHorizontal, MoreHorizontal } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

export default function TitleBar() {
  return (
    <div className="flex items-center justify-between px-3 h-9 shrink-0 border-b border-border bg-titlebar text-[12px]">
      <div className="flex items-center gap-3">
        <span className="text-accentBlue">◆</span>
        <div className="flex gap-1.5 ml-1">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
      </div>

      <div className="flex items-center gap-2 px-3 py-1 rounded-t border-x border-t border-border bg-editor">
        <Atom size={14} className="text-accentBlue" />
        <span>hani.tsx</span>
        <span className="text-dim ml-2 cursor-pointer">✕</span>
      </div>

      <div className="flex items-center gap-3 text-dim">
        <Play size={13} />
        <SplitSquareHorizontal size={13} />
        <MoreHorizontal size={13} />
        <ThemeSwitcher />
      </div>
    </div>
  );
}
