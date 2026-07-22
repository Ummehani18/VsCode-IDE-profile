import {
  Coffee,
  Leaf,
  Database,
  Container,
  Boxes,
  Cloud,
  Atom,
  Wind,
  Settings,
  GitBranch,
  Terminal as TerminalIcon,
  Braces,
  type LucideIcon,
} from 'lucide-react';

export interface TechItem {
  name: string;
  icon: LucideIcon;
  color: string;
}

export const techStack: TechItem[] = [
  { name: 'Java', icon: Coffee, color: '#e3b341' },
  { name: 'Spring Boot', icon: Leaf, color: '#3fb950' },
  { name: 'PostgreSQL', icon: Database, color: '#4fa3ff' },
  { name: 'Docker', icon: Container, color: '#4fa3ff' },
  { name: 'Kubernetes', icon: Boxes, color: '#bc8cff' },
  { name: 'AWS', icon: Cloud, color: '#e3b341' },
  { name: 'React', icon: Atom, color: '#4fa3ff' },
  { name: 'Tailwind', icon: Wind, color: '#3fd6c9' },
  { name: 'GitHub Actions', icon: Settings, color: '#c9d1d9' },
  { name: 'Git', icon: GitBranch, color: '#f85149' },
  { name: 'Linux', icon: TerminalIcon, color: '#c9d1d9' },
  { name: 'REST APIs', icon: Braces, color: '#4fa3ff' },
];
