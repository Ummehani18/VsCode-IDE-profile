import { useI18n } from '../i18n';
import {
  Coffee,
  Leaf,
  Shield,
  Database,
  Cloud,
  Container,
  Boxes,
  Atom,
  Wind,
  Code2,
  FileJson,
  Braces,
  Server,
  Terminal as TerminalIcon,
  GitBranch,
  Layout,
  Figma,
  Layers,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface PrimaryCategory {
  category: string;
  items: { name: string; icon: LucideIcon; color: string }[];
}

const primaryStack: PrimaryCategory[] = [
  {
    category: 'Backend',
    items: [
      { name: 'Java', icon: Coffee, color: '#e3b341' },
      { name: 'Spring Boot', icon: Leaf, color: '#3fb950' },
      { name: 'Spring Security', icon: Shield, color: '#3fb950' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MySQL', icon: Database, color: '#4fa3ff' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: Cloud, color: '#e3b341' },
      { name: 'Docker', icon: Container, color: '#4fa3ff' },
      { name: 'Kubernetes', icon: Boxes, color: '#bc8cff' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: Atom, color: '#4fa3ff' },
      { name: 'Tailwind CSS', icon: Wind, color: '#3fd6c9' },
    ],
  },
];

const alsoWorkingWith: { name: string; icon: LucideIcon; color: string }[] = [
  { name: 'Python', icon: Code2, color: '#e3b341' },
  { name: 'JavaScript', icon: FileJson, color: '#e3b341' },
  { name: 'MongoDB', icon: Database, color: '#3fb950' },
  { name: 'Postman', icon: Braces, color: '#f85149' },
  { name: 'Jenkins', icon: Layers, color: '#c9d1d9' },
  { name: 'Nginx', icon: Server, color: '#3fb950' },
  { name: 'Linux', icon: TerminalIcon, color: '#c9d1d9' },
  { name: 'GitLab', icon: GitBranch, color: '#f85149' },
  { name: 'HTML5/CSS3', icon: Layout, color: '#f85149' },
  { name: 'Figma', icon: Figma, color: '#bc8cff' },
];

export default function TechStack() {
  const { t } = useI18n();

  return (
    <div>
      <div className="text-dim text-[11px] mb-1">&lt;!-- Tech Stack --&gt;</div>
      <div className="text-lg font-semibold mb-6">{t('skills.title')}</div>

      {/* Primary Stack */}
      <div className="mb-6">
        <div className="text-[13px] font-medium text-main mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          My Primary Tech Stack
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {primaryStack.flatMap((cat) =>
            cat.items.map((item) => (
              <div
                key={item.name}
                className="tech-tile rounded-lg border border-border bg-panel p-4 flex flex-col items-center gap-2"
              >
                <item.icon size={24} style={{ color: item.color }} />
                <div className="text-[11.5px] text-center text-main">{item.name}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Also Working With */}
      <div>
        <div className="text-[13px] font-medium text-main mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accentBlue" />
          Also Working With
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {alsoWorkingWith.map((item) => (
            <div
              key={item.name}
              className="tech-tile rounded-lg border border-border bg-panel p-4 flex flex-col items-center gap-2"
            >
              <item.icon size={24} style={{ color: item.color }} />
              <div className="text-[11.5px] text-center text-main">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
