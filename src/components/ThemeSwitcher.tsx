import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Moon, Sun, Flower2 } from 'lucide-react';
import { useTheme, type Theme } from '../ThemeContext';

const options: { value: Theme; label: string; icon: typeof Moon }[] = [
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'sofia', label: 'Sofia', icon: Flower2 },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const current = options.find((o) => o.value === theme)!;
  const CurrentIcon = current.icon;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 border border-border rounded px-2 py-0.5 text-dim hover:text-main hover:border-accentBlue transition-colors"
      >
        <CurrentIcon size={12} />
        Theme: {current.label}
        <ChevronDown size={12} />
      </button>

      {open && (
        <div className="absolute right-0 mt-1 w-32 rounded-md border border-border bg-panel shadow-xl overflow-hidden z-50">
          {options.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => {
                setTheme(value);
                setOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 text-left text-[12px] hover:bg-editor transition-colors ${
                value === theme ? 'text-accentBlue' : 'text-main'
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
