import { visibleItems, workSections } from '../data/work';
import type { LText } from '../lib/localize';
import LocalText, { useLocalize } from './LocalText';

interface Props {
  /** Opens the My Work page scrolled to the given category. */
  onOpenSection: (sectionId: string) => void;
}

const viewLabel: LText = { en: 'View in My Work' };

/**
 * Home-page preview of My Work: one compact tile per category, each linking to its section.
 * Project details live only on the My Work page.
 */
export default function WorkPreview({ onOpenSection }: Props) {
  const text = useLocalize();
  const sections = workSections.filter((section) => visibleItems(section).length > 0);

  return (
    <div>
      <div className="mb-1 text-[11px] text-dim">&lt;!-- My Work --&gt;</div>
      <h2 className="mb-4 text-lg font-semibold">My Work</h2>

      <div className="grid gap-4 sm:grid-cols-3">
        {sections.map((section) => (
          <div
            key={section.id}
            className={`accent-${section.accent} tint-card card-hover flex flex-col rounded-lg p-4`}
          >
            <h3 className="tint-text text-[13px] font-semibold">
              <LocalText value={section.title} />
            </h3>
            <p className="mb-3 mt-1 flex-1 text-[12px] leading-relaxed text-muted">
              <LocalText value={section.blurb} />
            </p>
            <button
              type="button"
              onClick={() => onOpenSection(section.id)}
              aria-label={`${text(viewLabel)}: ${text(section.title)}`}
              className="tint-text self-start text-[11.5px] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentBlue"
            >
              <LocalText value={viewLabel} /> →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
