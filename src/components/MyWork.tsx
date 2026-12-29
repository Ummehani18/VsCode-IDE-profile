import { visibleItems, workSections } from '../data/work';
import LocalText from './LocalText';
import WorkSection from './WorkSection';

interface Props {
  registerRef: (id: string) => (el: HTMLDivElement | null) => void;
}

function jumpTo(sectionId: string) {
  const el = document.getElementById(`work-${sectionId}`);
  if (!el) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

/** The My Work page: every category with its project cards. */
export default function MyWork({ registerRef }: Props) {
  const sections = workSections.filter((section) => visibleItems(section).length > 0);

  return (
    <div className="space-y-10">
      <div>
        <div className="mb-1 text-[11px] text-dim">&lt;!-- myWork.tsx --&gt;</div>
        <h1 className="text-xl font-bold">My Work</h1>

        <nav aria-label="My Work sections" className="mt-4 flex flex-wrap gap-2">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => jumpTo(section.id)}
              className={`accent-${section.accent} tint-chip rounded-full px-3 py-1 text-[11.5px] transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentBlue`}
            >
              <LocalText value={section.title} />
            </button>
          ))}
        </nav>
      </div>

      {sections.map((section) => (
        <WorkSection key={section.id} section={section} registerRef={registerRef} />
      ))}
    </div>
  );
}
