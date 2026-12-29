import { visibleItems } from '../data/work';
import type { WorkSection as WorkSectionData } from '../data/work';
import LocalText from './LocalText';
import WorkCard from './WorkCard';

interface Props {
  section: WorkSectionData;
  /** Registers the section element so the app can scroll to it (also while the page is still loading). */
  registerRef: (id: string) => (el: HTMLDivElement | null) => void;
}

/** One category on the My Work page: heading, blurb and its project cards. */
export default function WorkSection({ section, registerRef }: Props) {
  const items = visibleItems(section);
  if (items.length === 0) return null;

  const domId = `work-${section.id}`;
  const headingId = `${domId}-heading`;

  return (
    <div id={domId} ref={registerRef(domId)} className={`accent-${section.accent} scroll-mt-4`}>
      <section aria-labelledby={headingId}>
        <div className="mb-1 text-[11px] text-dim">&lt;!-- {section.id} --&gt;</div>
        <h2 id={headingId} className="tint-text text-lg font-semibold">
          <LocalText value={section.title} />
        </h2>
        <p className="mb-4 mt-1 text-[12.5px] text-muted">
          <LocalText value={section.blurb} />
        </p>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <WorkCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
