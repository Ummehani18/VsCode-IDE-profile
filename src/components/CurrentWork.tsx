import { useI18n, Lang } from '../i18n';
import workData from '../data/currentWork.json';

type LangStr = { en: string; ja: string };
const get = (obj: LangStr, lang: Lang) => obj[lang];

const statusColors: Record<string, string> = {
  'in-progress': 'text-accentGreen',
  planning: 'text-accentYellow',
  review: 'text-accentBlue',
};

const statusLabels: Record<string, string> = {
  'in-progress': '● In Progress',
  planning: '○ Planning',
  review: '◐ In Review',
};

const typeIcons: Record<string, string> = {
  client: '💼',
  personal: '🛠️',
  product: '🚀',
};

type Project = {
  title: string;
  type: string;
  description: string;
  tech: string[];
  status: string;
  /** ISO date; the "Updated on" line is shown only when set. */
  updatedOn?: string;
};
const projects = workData.projects as Project[];

export default function CurrentWork() {
  const { lang } = useI18n();

  if (projects.length === 0) {
    return (
      <div className="rounded-lg border border-border p-4">
        <div className="font-semibold flex items-center gap-2 mb-2">{get(workData.title as LangStr, lang)}</div>
        <p className="text-muted text-[12px]">{get(workData.empty as LangStr, lang)}</p>
      </div>
    );
  }

  return (
    <div className="shrink-0 rounded-lg border border-border p-4">
      <div className="font-semibold flex items-center gap-2 mb-3">{get(workData.title as LangStr, lang)}</div>

      {/* Internal scrolling: the heading stays put and the project list scrolls inside the card.
          tabIndex makes it keyboard-scrollable, since the entries contain no focusable elements. */}
      <div
        className="space-y-3 max-h-[280px] overflow-y-auto overscroll-contain pr-1 rounded-md focus:outline-none focus-visible:ring-1 focus-visible:ring-accentBlue"
        role="region"
        aria-label={get(workData.title as LangStr, lang)}
        tabIndex={0}
      >
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-md bg-editor border border-border p-3"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5 font-medium text-[12.5px]">
                <span>{typeIcons[project.type] || '📁'}</span>
                <span>{project.title}</span>
              </div>
              <span className={`text-[10px] font-mono ${statusColors[project.status] || 'text-dim'}`}>
                {statusLabels[project.status] || project.status}
              </span>
            </div>
            <p className="text-muted text-[11.5px] leading-snug">{project.description}</p>
            {project.tech.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-1.5 py-0.5 rounded text-[10px] bg-panel border border-border text-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            {project.updatedOn && (
              <div className="text-dim text-[10px] mt-2">
                Updated on {new Date(project.updatedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
