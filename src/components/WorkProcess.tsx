import { useI18n, Lang } from '../i18n';
import workData from '../data/workProcess.json';

type LangStr = { en: string; ja: string };
const get = (obj: LangStr, lang: Lang) => obj[lang];

export default function WorkProcess() {
  const { lang } = useI18n();

  return (
    <div className="space-y-10">
      {/* Page title */}
      <div>
        <div className="text-dim text-[11px] mb-1">&lt;!-- howIWork.tsx --&gt;</div>
        <div className="text-xl font-bold">{get(workData.pageTitle as LangStr, lang)}</div>
      </div>

      {/* My Approach - Timeline style */}
      <div>
        <div className="text-[14px] font-semibold mb-4">{get(workData.approach.title as LangStr, lang)}</div>
        <div className="relative pl-6 border-l-2 border-accentBlue/30 space-y-6">
          {workData.approach.steps.map((step) => (
            <div key={step.step} className="relative">
              <div className="absolute -left-[calc(1.5rem+5px)] top-0.5 w-3 h-3 rounded-full bg-accentBlue border-2 border-editor" />
              <div className="flex items-center gap-2 mb-1">
                <span className="text-accentBlue text-[11px] font-mono font-bold">{step.step}.</span>
                <span className="text-main text-[13px] font-medium">{get(step.label as LangStr, lang)}</span>
              </div>
              <p className="text-muted text-[12px] leading-relaxed ml-5">
                - {get(step.description as LangStr, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* What I Value - macOS note window style */}
      <div>
        <div className="text-[14px] font-semibold mb-4">{get(workData.values.title as LangStr, lang)}</div>
        <div className="rounded-xl border border-border overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
          {/* Window title bar with traffic lights */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-panel border-b border-border">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="text-dim text-[11px] ml-2 font-mono">notes.md</span>
          </div>
          {/* Note content */}
          <div className="note-body p-5 space-y-3">
            {workData.values.items.map((item, i) => (
              <div key={i} className="flex gap-2 items-start">
                <span className="text-accentYellow shrink-0">•</span>
                <p className="text-muted text-[12.5px] leading-relaxed">{get(item as LangStr, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Availability - Time/clock theme */}
      <div>
        <div className="text-[14px] font-semibold mb-4 flex items-center gap-2">
          🕐 {get(workData.availability.title as LangStr, lang)}
        </div>

        <div className="rounded-lg border border-border bg-panel p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full border-2 border-accentGreen flex items-center justify-center text-[16px]">
              🌍
            </div>
            <div>
              <div className="text-main text-[13px] font-medium">Time Zone</div>
              <div className="text-accentGreen text-[12px] font-mono">{get(workData.availability.timezone as LangStr, lang)}</div>
            </div>
          </div>

          <div className="space-y-3">
            {workData.availability.lines.map((line, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-accentBlue shrink-0 mt-0.5">→</span>
                <p className="text-muted text-[12.5px] leading-relaxed">{get(line as LangStr, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Communication - Email/mail style */}
      <div>
        <div className="text-[14px] font-semibold mb-4 flex items-center gap-2">
          ✉️ {get(workData.communication.title as LangStr, lang)}
        </div>

        <div className="rounded-lg border border-border bg-editor overflow-hidden">
          {/* Mail header */}
          <div className="border-b border-border bg-titlebar px-4 py-2 text-[11px] space-y-1">
            <div className="flex gap-2">
              <span className="text-dim w-12">From:</span>
              <span className="text-main">Umme Hani &lt;hani@dev&gt;</span>
            </div>
            <div className="flex gap-2">
              <span className="text-dim w-12">To:</span>
              <span className="text-main">{lang === 'en' ? 'Future Collaborator' : '将来のコラボレーター'}</span>
            </div>
            <div className="flex gap-2">
              <span className="text-dim w-12">Subject:</span>
              <span className="text-accentBlue">{get(workData.communication.heading as LangStr, lang)}</span>
            </div>
          </div>

          {/* Mail body */}
          <div className="p-4">
            <p className="text-muted text-[12.5px] leading-relaxed">
              {get(workData.communication.content as LangStr, lang)}
            </p>
            <div className="mt-3 text-dim text-[11px] font-mono">
              - Hani ☕
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
