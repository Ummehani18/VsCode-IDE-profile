import { useI18n } from '../i18n';
import type { LText } from '../lib/localize';
import LocalText from './LocalText';
import { countProjects, workSections } from '../data/work';
import { countPrs, GITHUB_PROFILE_URL } from '../data/openSource';

// English only until a reviewed Japanese translation is supplied (LocalText falls back to English).
const PROJECTS_LABEL: LText = { en: 'Projects' };
const MERGED_PRS_LABEL: LText = { en: 'Merged OSS PRs' };
const OPEN_PR_LABEL: LText = { en: 'Open PR' };
const OPEN_PRS_LABEL: LText = { en: 'Open PRs' };

// Breakdown shown under the Projects count, in this order; ids match the sections in work.ts.
const PROJECT_BREAKDOWN: { sectionId: string; label: LText }[] = [
  { sectionId: 'client', label: { en: 'Client' } },
  { sectionId: 'self-driven', label: { en: 'Personal' } },
  { sectionId: 'products', label: { en: 'Product' } },
];

const projectCount = countProjects();
const projectBreakdown = PROJECT_BREAKDOWN.map(({ sectionId, label }) => ({
  sectionId,
  label,
  count: countProjects(workSections.filter((section) => section.id === sectionId)),
})).filter((entry) => entry.count > 0);
const mergedPrs = countPrs('merged');
const openPrs = countPrs('open');

export default function Hero() {
  const { t } = useI18n();

  return (
    <div>
      {/* Tagline */}
      <div className="text-accentGreen text-[12px] mb-3 leading-relaxed">
        {t('hero.tagline1')}
        <br />
        {t('hero.tagline2')}
      </div>

      {/* Name */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 text-main">{t('hero.greeting')}</h1>
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 sm:mb-5 text-accentBlue glow-text">
        {t('hero.name')}
      </h1>

      {/* Intro - full width */}
      <p className="text-muted text-[13px] sm:text-[14px] mb-6 leading-relaxed">
        {t('hero.intro')}
      </p>

      {/* Download CV */}
      <div className="mb-6">
        <a
          href="https://drive.google.com/file/d/1mwlb6FySCtdsIwEp0KWPBwTtDfGTdiYH/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded border border-border text-[13px] hover:border-accentBlue hover:text-accentBlue transition-colors inline-block"
        >
          ⬇ Download My CV
        </a>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-lg border border-border bg-panel p-4 text-center card-hover">
          <div className="text-[28px] sm:text-[36px] font-bold text-accentYellow leading-tight">2.5+</div>
          <div className="text-dim text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">{t('hero.years')}</div>
        </div>
        <div className="rounded-lg border border-border bg-panel p-4 text-center card-hover">
          <div className="text-[28px] sm:text-[36px] font-bold text-accentYellow leading-tight">{projectCount}</div>
          <div className="text-dim text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">
            <LocalText value={PROJECTS_LABEL} />
          </div>
          <div className="text-dim text-[8px] sm:text-[9px] mt-0.5 leading-snug">
            {projectBreakdown.map((entry, index) => (
              <span key={entry.sectionId} className="inline-block whitespace-nowrap">
                {index > 0 && <span aria-hidden="true">&nbsp;·&nbsp;</span>}
                {entry.count} <LocalText value={entry.label} />
              </span>
            ))}
          </div>
        </div>
        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-border bg-panel p-4 text-center card-hover block"
        >
          <div className="text-[28px] sm:text-[36px] font-bold text-accentYellow leading-tight">{mergedPrs}</div>
          <div className="text-dim text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">
            <LocalText value={MERGED_PRS_LABEL} />
          </div>
          {openPrs > 0 && (
            <div className="text-dim text-[8px] sm:text-[9px] mt-0.5">
              {openPrs} <LocalText value={openPrs === 1 ? OPEN_PR_LABEL : OPEN_PRS_LABEL} />
            </div>
          )}
        </a>
      </div>
    </div>
  );
}
