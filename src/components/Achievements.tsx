import { useI18n, Lang } from '../i18n';
import certData from '../data/certifications.json';

type LangStr = { en: string; ja: string };
const get = (obj: LangStr, lang: Lang) => obj[lang];

export default function Achievements() {
  const { lang } = useI18n();

  return (
    <div>
      <div className="text-dim text-[11px] mb-1">&lt;!-- Achievements --&gt;</div>
      <div className="text-lg font-semibold mb-4">{get(certData.title as LangStr, lang)}</div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {certData.items.map((a) => (
          <div
            key={a.name}
            className="shrink-0 w-[220px] rounded-lg border border-border bg-panel p-4"
          >
            <div className="text-accentYellow text-[18px] mb-1">🏅</div>
            <div className="text-main text-[12.5px] font-medium leading-snug mb-1">{a.name}</div>
            <div className="text-dim text-[11px]">{a.issuer}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
