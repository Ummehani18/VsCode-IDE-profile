import { useI18n } from '../i18n';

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
          href="https://drive.google.com/file/d/11TOBFfM5j3-L7K4bn7Tfhoz47vIdWBDM/view?usp=sharing"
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
          <div className="text-[28px] sm:text-[36px] font-bold text-accentYellow leading-tight">2</div>
          <div className="text-dim text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">{t('hero.years')}</div>
        </div>
        <div className="rounded-lg border border-border bg-panel p-4 text-center card-hover">
          <div className="text-[28px] sm:text-[36px] font-bold text-accentYellow leading-tight">8+</div>
          <div className="text-dim text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">{t('hero.tools')}</div>
        </div>
        <div className="rounded-lg border border-border bg-panel p-4 text-center card-hover">
          <div className="text-[28px] sm:text-[36px] font-bold text-accentYellow leading-tight">3</div>
          <div className="text-dim text-[9px] sm:text-[10px] tracking-wider uppercase mt-1">{t('hero.layers')}</div>
          <div className="text-dim text-[8px] sm:text-[9px] mt-0.5">UI, API & Infra</div>
        </div>
      </div>
    </div>
  );
}
