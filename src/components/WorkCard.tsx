import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { WorkItem } from '../data/work';
import type { LText } from '../lib/localize';
import LocalText from './LocalText';
import WorkLinks from './WorkLinks';

const MAX_COLLAPSED_TAGS = 4;

const ui = {
  showDetails: { en: 'Show details' } as LText,
  hideDetails: { en: 'Hide details' } as LText,
  keyFeatures: { en: 'Key features' } as LText,
  technology: { en: 'Technology' } as LText,
  notes: { en: 'Scope and notes' } as LText,
  projectsInGroup: { en: 'Projects in this group' } as LText,
};

function StatusChip({ value }: { value: LText }) {
  return (
    <span className="tint-chip inline-block rounded px-2 py-0.5 font-mono text-[10px] leading-tight">
      <LocalText value={value} />
    </span>
  );
}

function StackTags({ stack, limit }: { stack: string[]; limit?: number }) {
  const shown = limit ? stack.slice(0, limit) : stack;
  const hidden = limit ? stack.length - shown.length : 0;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
      {shown.map((tag) => (
        <li key={tag} className="rounded border border-border px-2 py-0.5 text-[10.5px] text-muted">
          {tag}
        </li>
      ))}
      {hidden > 0 && (
        <li className="rounded border border-border px-2 py-0.5 text-[10.5px] text-dim">+{hidden}</li>
      )}
    </ul>
  );
}

/** Expanded detail for one project: full stack, features and notes. */
function Details({ item, headingLevel }: { item: WorkItem; headingLevel: 'h4' | 'h5' }) {
  const Heading = headingLevel;
  return (
    <div className="space-y-4">
      {item.stack && item.stack.length > 0 && (
        <div>
          <Heading className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-dim">
            <LocalText value={ui.technology} />
          </Heading>
          <StackTags stack={item.stack} />
        </div>
      )}
      {item.features && item.features.length > 0 && (
        <div>
          <Heading className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-dim">
            <LocalText value={item.featuresTitle ?? ui.keyFeatures} />
          </Heading>
          <ul className="space-y-1.5 text-[12px] text-muted">
            {item.features.map((feature, i) => (
              <li key={i} className="flex gap-2">
                <span className="tint-text shrink-0" aria-hidden="true">
                  ●
                </span>
                <LocalText value={feature} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {item.notes && item.notes.length > 0 && (
        <div>
          <Heading className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-dim">
            <LocalText value={ui.notes} />
          </Heading>
          <ul className="space-y-1.5 text-[12px] text-muted">
            {item.notes.map((note, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-dim shrink-0" aria-hidden="true">
                  –
                </span>
                <LocalText value={note} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function hasDetails(item: WorkItem): boolean {
  return Boolean(
    (item.features && item.features.length > 0) ||
      (item.notes && item.notes.length > 0) ||
      (item.stack && item.stack.length > MAX_COLLAPSED_TAGS) ||
      (item.children && item.children.length > 0)
  );
}

/**
 * One project card. Collapsed: name, status, summary, a few stack tags and the links.
 * Expanded in place: full stack, features and notes (or, for a grouped card, each sub-project in full).
 */
export default function WorkCard({ item }: { item: WorkItem }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const isGroup = Boolean(item.children && item.children.length > 0);
  const expandable = hasDetails(item);

  return (
    <article className={`tint-card rounded-lg p-4 ${isGroup || open ? 'sm:col-span-2' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-[14px] font-semibold text-main">{item.name}</h3>
          {item.alias && <p className="text-[11px] text-dim">{item.alias}</p>}
        </div>
        {item.status && <StatusChip value={item.status} />}
      </div>

      {item.role && (
        <p className="mt-1 text-[11.5px] text-dim">
          <LocalText value={item.role} />
        </p>
      )}

      <p className="mt-2 text-[12px] leading-relaxed text-muted">
        <LocalText value={item.summary} />
      </p>

      {isGroup ? (
        <ul className="mt-3 space-y-3" aria-label={item.name}>
          {item.children!.map((child) => (
            <li key={child.id}>
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-main">
                <span className="tint-text" aria-hidden="true">
                  ▸
                </span>
                <span>{child.name}</span>
                {child.status && (
                  <span className="text-[10.5px] text-dim">
                    (<LocalText value={child.status} />)
                  </span>
                )}
              </div>
              <WorkLinks links={child.links} projectName={child.name} className="mt-1.5 ml-4" />
            </li>
          ))}
        </ul>
      ) : (
        item.stack &&
        item.stack.length > 0 && (
          <div className="mt-3">
            <StackTags stack={item.stack} limit={MAX_COLLAPSED_TAGS} />
          </div>
        )
      )}

      {!isGroup && <WorkLinks links={item.links} projectName={item.name} />}

      {expandable && (
        <>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className="tint-text mt-3 inline-flex items-center gap-1 text-[11.5px] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentBlue"
          >
            <LocalText value={open ? ui.hideDetails : ui.showDetails} />
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
            />
          </button>

          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
              open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div
              id={panelId}
              className={`min-h-0 overflow-hidden transition-[visibility] duration-300 motion-reduce:transition-none ${
                open ? '' : 'invisible'
              }`}
            >
              <div className="mt-4 border-t border-border pt-4">
                {isGroup ? (
                  <div className="space-y-5">
                    <h4 className="sr-only">
                      <LocalText value={ui.projectsInGroup} />
                    </h4>
                    {item.children!.map((child) => (
                      <section
                        key={child.id}
                        aria-label={child.name}
                        className="rounded-md border border-border bg-editor p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h4 className="text-[13px] font-semibold text-main">{child.name}</h4>
                          {child.status && <StatusChip value={child.status} />}
                        </div>
                        <p className="mt-2 text-[12px] leading-relaxed text-muted">
                          <LocalText value={child.summary} />
                        </p>
                        <div className="mt-3">
                          <Details item={child} headingLevel="h5" />
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <Details item={item} headingLevel="h4" />
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </article>
  );
}
