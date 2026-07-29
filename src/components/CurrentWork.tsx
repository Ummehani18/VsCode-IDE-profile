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
};

export default function CurrentWork() {
  const { lang } = useI18n();

  if (workData.projects.length === 0) {
    return (
      <div className="rounded-lg border border-border p-4">
        <div className="font-semibold flex items-center gap-2 mb-2">{get(workData.title as LangStr, lang)}</div>
        <p className="text-muted text-[12px]">{get(workData.empty as LangStr, lang)}</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="font-semibold flex items-center gap-2 mb-3">{get(workData.title as LangStr, lang)}</div>

      <div className="space-y-3">
        {workData.projects.map((project) => (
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
            <p className="text-muted text-[11.5px] leading-snug mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-1.5 py-0.5 rounded text-[10px] bg-panel border border-border text-dim"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="text-dim text-[10px]">
              Updated on {new Date(project.updatedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
