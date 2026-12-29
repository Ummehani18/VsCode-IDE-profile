import { useI18n, Lang } from '../i18n';
import expData from '../data/experience.json';

// `ja` is optional: where no reviewed Japanese exists yet, the English text is shown.
type LangStr = { en: string; ja?: string };
const get = (obj: LangStr | string, lang: Lang): string =>
  typeof obj === 'string' ? obj : obj[lang] || obj.en;

interface RoleData {
  role: LangStr;
  org: LangStr | string;
  period: string;
  points: LangStr[];
  link?: string;
  isCurrent: boolean;
}
const roles: RoleData[] = expData.roles;

export default function Experience() {
  const { lang } = useI18n();

  return (
    <div>
      <div className="text-dim text-[11px] mb-1">&lt;!-- Experience --&gt;</div>
      <div className="text-lg font-semibold mb-6">{get(expData.title as LangStr, lang)}</div>

      <div className="relative">
        <div className="absolute top-8 left-[20px] right-[20px] h-0 border-t-2 border-dashed border-border hidden sm:block" />

        <div className="grid sm:grid-cols-2 gap-8 relative">
          {roles.map((role, idx) => (
            <div key={idx} className="relative">
              {/* Pin marker */}
              <div className="flex items-center gap-2 mb-3">
                <div className={`relative w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  role.isCurrent
                    ? 'bg-accentGreen/10 border-2 border-accentGreen'
                    : 'bg-accentBlue/10 border-2 border-accentBlue'
                }`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={role.isCurrent ? 'text-accentGreen' : 'text-accentBlue'}>
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  {role.isCurrent && <span className="absolute inset-0 rounded-full border-2 border-accentGreen animate-ping opacity-20" />}
                </div>
                <div className={`text-[10px] font-mono tracking-wider uppercase ${role.isCurrent ? 'text-accentGreen' : 'text-dim'}`}>
                  {role.isCurrent ? 'Current' : 'Start'}
                </div>
              </div>

              {/* Card */}
              <div className={`rounded-lg border bg-panel p-4 ml-1 ${role.isCurrent ? 'border-accentGreen/30' : 'border-border'}`}>
                <div className="flex items-baseline justify-between flex-wrap gap-1 mb-1">
                  <div className={`text-[13px] font-medium ${role.isCurrent ? 'text-accentGreen' : 'text-accentBlue'}`}>
                    {get(role.role as LangStr, lang)}
                  </div>
                  <div className="text-dim text-[11px]">{role.period}</div>
                </div>
                <div className="text-muted text-[12px] mb-3">{get(role.org as LangStr | string, lang)}</div>

                {role.points.length === 1 ? (
                  <p className="text-muted text-[12px] leading-relaxed">{get(role.points[0] as LangStr, lang)}</p>
                ) : (
                  <ul className="text-muted text-[12px] space-y-2">
                    {role.points.map((point, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-accentGreen shrink-0">●</span>
                        <span>
                          {get(point as LangStr, lang)}
                          {i === 0 && role.link && (
                            <>
                              {' '}
                              <a href={role.link} target="_blank" rel="noopener noreferrer" className="text-accentBlue hover:underline">
                                View live →
                              </a>
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
