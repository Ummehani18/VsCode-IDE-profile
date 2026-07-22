interface FileEntry {
  label: string;
  sectionId: string;
}

const files: FileEntry[] = [
  { label: 'Hero.tsx', sectionId: 'hero' },
  { label: 'GitHubCard.tsx', sectionId: 'github' },
  { label: 'TechStack.tsx', sectionId: 'skills' },
  { label: 'Experience.tsx', sectionId: 'experience' },
  { label: 'Education.tsx', sectionId: 'education' },
  { label: 'Achievements.tsx', sectionId: 'achievements' },
  { label: 'ProjectCard.tsx', sectionId: 'projects' },
  { label: 'CurrentWork.tsx', sectionId: 'current-work' },
  { label: 'ContactCard.tsx', sectionId: 'contact' },
];

const outline: FileEntry[] = [
  { label: 'Hero', sectionId: 'hero' },
  { label: 'GitHub', sectionId: 'github' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Education', sectionId: 'education' },
  { label: 'Achievements', sectionId: 'achievements' },
  { label: 'Current Work', sectionId: 'current-work' },
  { label: 'Contact', sectionId: 'contact' },
];

interface Props {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function ExplorerSidebar({ activeSection, onNavigate }: Props) {
  return (
    <div className="w-64 shrink-0 border-r border-border bg-sidebar overflow-y-auto hidden lg:block">
      <div className="px-3 py-2 text-[11px] tracking-wider text-dim">EXPLORER</div>

      <div className="px-2 text-[12px] select-none">
        <div className="px-1 py-0.5">▾ HANI-PORTFOLIO</div>
        <div className="pl-3">
          <div className="py-0.5">▾ src</div>
          <div className="pl-3 text-dim space-y-0.5">
            <div>▸ assets</div>
            <div>▾ components</div>
            <div className="pl-3 space-y-0.5">
              {files.map((f) => (
                <div
                  key={f.label}
                  onClick={() => onNavigate(f.sectionId)}
                  className={`file-item rounded px-1.5 py-0.5 -ml-1.5 ${
                    activeSection === f.sectionId ? 'active' : ''
                  }`}
                >
                  {f.label}
                </div>
              ))}
            </div>
            <div>▸ data</div>
            <div className="text-main">App.tsx</div>
            <div className="text-main">main.tsx</div>
            <div># styles.css</div>
          </div>
          <div className="py-0.5">▸ public</div>
          <div className="py-0.5 text-dim">.gitignore</div>
          <div className="py-0.5 text-dim">README.md</div>
          <div className="py-0.5 text-dim">vite.config.ts</div>
          <div className="py-0.5 text-dim">tailwind.config.ts</div>
          <div className="py-0.5 text-dim">tsconfig.json</div>
          <div className="py-0.5 text-dim">package.json</div>
        </div>
      </div>

      <div className="mt-4 px-3 py-2 text-[11px] tracking-wider text-dim border-t border-border">
        OUTLINE
      </div>
      <div className="px-3 pb-6 text-[12px] space-y-0.5">
        {outline.map((item) => (
          <div
            key={item.label}
            onClick={() => onNavigate(item.sectionId)}
            className={`file-item rounded px-1.5 py-1 -ml-1.5 ${
              activeSection === item.sectionId ? 'active' : 'text-dim'
            }`}
          >
            ▸ {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
