import { useState } from 'react';

export type PageId = 'home' | 'my-work' | 'how-i-work';

export interface SectionItem {
  id: string;
  label: string;
  icon: string;
}

export const homeSections: SectionItem[] = [
  { id: 'hero', label: 'hero.tsx', icon: '🏠' },
  { id: 'about', label: 'about.tsx', icon: '📄' },
  { id: 'skills', label: 'techStack.tsx', icon: '🛠️' },
  { id: 'experience', label: 'experience.tsx', icon: '💼' },
  { id: 'education', label: 'education.tsx', icon: '🎓' },
  { id: 'achievements', label: 'achievements.tsx', icon: '🏆' },
  { id: 'projects', label: 'projects.tsx', icon: '📦' },
];

interface Props {
  activePage: PageId;
  activeSection: string;
  onPageChange: (page: PageId) => void;
  onSectionNavigate: (sectionId: string) => void;
  onClose?: () => void;
}

export default function ExplorerSidebar({
  activePage,
  activeSection,
  onPageChange,
  onSectionNavigate,
  onClose,
}: Props) {
  const [srcOpen, setSrcOpen] = useState(true);
  const [homeOpen, setHomeOpen] = useState(true);

  const handleSectionClick = (sectionId: string) => {
    onSectionNavigate(sectionId);
    if (window.innerWidth < 768 && onClose) {
      onClose();
    }
  };

  const handlePageClick = (page: PageId) => {
    onPageChange(page);
    if (window.innerWidth < 768 && onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-9 bottom-0 w-60 z-50 md:relative md:left-auto md:top-auto md:bottom-auto md:z-auto shrink-0 border-r border-border bg-sidebar overflow-y-auto">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-[11px] tracking-wider text-dim">EXPLORER</span>
          <button
            onClick={onClose}
            className="md:hidden text-dim hover:text-main text-[14px]"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <div className="px-2 text-[12px] select-none">
          <div className="px-1 py-0.5 font-medium">▾ HANI-PORTFOLIO</div>
          <div className="pl-3">
            {/* src folder */}
            <div
              className="py-0.5 cursor-pointer hover:text-main"
              onClick={() => setSrcOpen(!srcOpen)}
            >
              {srcOpen ? '▾' : '▸'} src
            </div>

            {srcOpen && (
              <div className="pl-3 text-dim space-y-0.5">
                {/* Home page folder */}
                <div
                  className="py-0.5 cursor-pointer hover:text-main flex items-center gap-1"
                  onClick={() => setHomeOpen(!homeOpen)}
                >
                  <span>{homeOpen ? '▾' : '▸'}</span>
                  <span
                    className={`cursor-pointer ${activePage === 'home' ? 'text-main font-medium' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePageClick('home');
                    }}
                  >
                    📁 home
                  </span>
                </div>

                {homeOpen && (
                  <div className="pl-5 space-y-0.5">
                    {homeSections.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => handleSectionClick(s.id)}
                        className={`file-item rounded px-1.5 py-1 -ml-1.5 cursor-pointer flex items-center gap-1.5 ${
                          activePage === 'home' && activeSection === s.id ? 'active' : ''
                        }`}
                      >
                        <span className="text-[10px]">{s.icon}</span>
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* My Work page */}
                <div
                  onClick={() => handlePageClick('my-work')}
                  className={`file-item rounded px-1.5 py-1 -ml-1.5 cursor-pointer flex items-center gap-1.5 ${
                    activePage === 'my-work' ? 'active' : ''
                  }`}
                >
                  <span className="text-[10px]">🗂️</span>
                  <span>myWork.tsx</span>
                </div>

                {/* How I Work page */}
                <div
                  onClick={() => handlePageClick('how-i-work')}
                  className={`file-item rounded px-1.5 py-1 -ml-1.5 cursor-pointer flex items-center gap-1.5 ${
                    activePage === 'how-i-work' ? 'active' : ''
                  }`}
                >
                  <span className="text-[10px]">⚡</span>
                  <span>howIWork.tsx</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
