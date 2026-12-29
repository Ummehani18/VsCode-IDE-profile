import { useState } from 'react';
import { useI18n } from '../i18n';

type CodeLang = 'js' | 'java' | 'yml';

function JsCode() {
  return (
    <>
      <Line n={1}><Kw>const</Kw> <Var>developer</Var> <Op>=</Op> {'{'}</Line>
      <Line n={2}>  <Prop>name</Prop><Op>:</Op> <Str>"Umme Hani"</Str>,</Line>
      <Line n={3}>  <Prop>role</Prop><Op>:</Op> <Str>"CS & Engineering Graduate"</Str>,</Line>
      <Line n={4}>  <Prop>location</Prop><Op>:</Op> <Str>"Bengaluru, India"</Str>,</Line>
      <Line n={5}>  <Prop>graduationYear</Prop><Op>:</Op> <Num>2025</Num>,</Line>
      <Line n={6}>  <Prop>interests</Prop><Op>:</Op> [</Line>
      <Line n={7}>    <Str>"Frontend"</Str>,</Line>
      <Line n={8}>    <Str>"Backend Systems"</Str>,</Line>
      <Line n={9}>    <Str>"Cloud Infrastructure"</Str></Line>
      <Line n={10}>  ],</Line>
      <Line n={11}>  <Prop>status</Prop><Op>:</Op> <Str>"Building a strong foundation</Str></Line>
      <Line n={12}>    <Str>in software engineering"</Str></Line>
      <Line n={13}>{'}'};</Line>
    </>
  );
}

function JavaCode() {
  return (
    <>
      <Line n={1}><Kw>public class</Kw> <Type>Developer</Type> {'{'}</Line>
      <Line n={2}>  <Type>String</Type> <Var>name</Var> <Op>=</Op> <Str>"Umme Hani"</Str>;</Line>
      <Line n={3}>  <Type>String</Type> <Var>role</Var> <Op>=</Op> <Str>"CS & Eng Graduate"</Str>;</Line>
      <Line n={4}>  <Type>String</Type> <Var>location</Var> <Op>=</Op> <Str>"Bengaluru, India"</Str>;</Line>
      <Line n={5}>  <Type>int</Type> <Var>gradYear</Var> <Op>=</Op> <Num>2025</Num>;</Line>
      <Line n={6}>  <Type>String[]</Type> <Var>interests</Var> <Op>=</Op> {'{'}</Line>
      <Line n={7}>    <Str>"Frontend"</Str>,</Line>
      <Line n={8}>    <Str>"Backend Systems"</Str>,</Line>
      <Line n={9}>    <Str>"Cloud Infrastructure"</Str></Line>
      <Line n={10}>  {'}'};</Line>
      <Line n={11}>  <Type>String</Type> <Var>status</Var> <Op>=</Op></Line>
      <Line n={12}>    <Str>"Building a strong foundation"</Str>;</Line>
      <Line n={13}>{'}'}</Line>
    </>
  );
}

function YmlCode() {
  return (
    <>
      <Line n={1}><Prop>developer</Prop><Op>:</Op></Line>
      <Line n={2}>  <Prop>name</Prop><Op>:</Op> <Str>Umme Hani</Str></Line>
      <Line n={3}>  <Prop>role</Prop><Op>:</Op> <Str>CS & Engineering Graduate</Str></Line>
      <Line n={4}>  <Prop>location</Prop><Op>:</Op> <Str>Bengaluru, India</Str></Line>
      <Line n={5}>  <Prop>graduation_year</Prop><Op>:</Op> <Num>2025</Num></Line>
      <Line n={6}>  <Prop>interests</Prop><Op>:</Op></Line>
      <Line n={7}>    <Op>-</Op> <Str>Frontend</Str></Line>
      <Line n={8}>    <Op>-</Op> <Str>Backend Systems</Str></Line>
      <Line n={9}>    <Op>-</Op> <Str>Cloud Infrastructure</Str></Line>
      <Line n={10}>  <Prop>status</Prop><Op>:</Op> <Op>&gt;</Op></Line>
      <Line n={11}>    <Str>Building a strong foundation</Str></Line>
      <Line n={12}>    <Str>in software engineering</Str></Line>
    </>
  );
}

// Syntax highlight helpers
function Line({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="whitespace-pre">
      <span className="text-dim inline-block w-5 text-right mr-3 select-none text-[10px]">{n}</span>
      {children}
    </div>
  );
}
function Kw({ children }: { children: React.ReactNode }) {
  return <span className="text-accentPurple">{children}</span>;
}
function Var({ children }: { children: React.ReactNode }) {
  return <span className="text-accentBlue">{children}</span>;
}
function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-accentGreen">{children}</span>;
}
function Num({ children }: { children: React.ReactNode }) {
  return <span className="text-accentYellow">{children}</span>;
}
function Prop({ children }: { children: React.ReactNode }) {
  return <span className="text-accentRed">{children}</span>;
}
function Op({ children }: { children: React.ReactNode }) {
  return <span className="text-main">{children}</span>;
}
function Type({ children }: { children: React.ReactNode }) {
  return <span className="text-accentYellow">{children}</span>;
}

export default function About() {
  const { t } = useI18n();
  const [codeLang, setCodeLang] = useState<CodeLang>('js');

  return (
    <div>
      <div className="text-dim text-[11px] mb-1">&lt;!-- about.tsx --&gt;</div>
      <div className="text-lg font-semibold mb-4">{t('about.title')}</div>

      {/* Side-by-side: paragraph + code */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Left - paragraph (no border) */}
        <div>
          <p className="text-muted text-[13px] leading-relaxed mb-4">
            {t('about.intro')}
          </p>
          <a
            href="https://drive.google.com/file/d/1mwlb6FySCtdsIwEp0KWPBwTtDfGTdiYH/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accentBlue text-[12px] hover:underline"
          >
            📄 View my full resume →
          </a>
        </div>

        {/* Right - colorful code snippet with language tabs */}
        <div className="rounded-lg border border-border bg-editor overflow-hidden">
          {/* Language tabs */}
          <div className="flex border-b border-border bg-titlebar">
            {(['js', 'java', 'yml'] as CodeLang[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setCodeLang(lang)}
                className={`px-3 py-1.5 text-[11px] border-r border-border transition-colors ${
                  codeLang === lang
                    ? 'bg-editor text-main border-t-2 border-t-accentBlue'
                    : 'text-dim hover:text-main'
                }`}
              >
                {lang === 'js' ? 'JavaScript' : lang === 'java' ? 'Java' : 'YAML'}
              </button>
            ))}
          </div>

          {/* Code */}
          <div className="p-4 text-[11.5px] font-mono leading-relaxed overflow-x-auto">
            {codeLang === 'js' && <JsCode />}
            {codeLang === 'java' && <JavaCode />}
            {codeLang === 'yml' && <YmlCode />}
          </div>
        </div>
      </div>

      {/* Tech Journey - card-based layout */}
      <div className="mb-8">
        <div className="text-[14px] font-semibold mb-6 flex items-center gap-2">
          🗺️ {t('about.journey.title')}
        </div>

        {/* Journey cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="rounded-xl border border-accentBlue/30 bg-accentBlue/5 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[24px]">🎨</div>
              <span className="text-accentBlue text-[20px] font-bold opacity-30">01</span>
            </div>
            <div className="text-accentBlue text-[12px] font-bold mb-2">Academic Years</div>
            <p className="text-muted text-[11.5px] leading-relaxed">
              {t('about.journey.step1')}
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border border-accentPurple/30 bg-accentPurple/5 p-4 sm:mt-8 lg:mt-8">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[24px]">🤖</div>
              <span className="text-accentPurple text-[20px] font-bold opacity-30">02</span>
            </div>
            <div className="text-accentPurple text-[12px] font-bold mb-2">Post-College Shift</div>
            <p className="text-muted text-[11.5px] leading-relaxed">
              {t('about.journey.step2')}
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border border-accentGreen/30 bg-accentGreen/5 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[24px]">☁️</div>
              <span className="text-accentGreen text-[20px] font-bold opacity-30">03</span>
            </div>
            <div className="text-accentGreen text-[12px] font-bold mb-2">Backend & Cloud</div>
            <p className="text-muted text-[11.5px] leading-relaxed">
              {t('about.journey.step3')}
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-xl border border-accentYellow/30 bg-accentYellow/5 p-4 sm:mt-8 lg:mt-8 relative">
            <div className="flex items-center justify-between mb-2">
              <div className="text-[24px]">🚀</div>
              <span className="text-accentYellow text-[20px] font-bold opacity-30">04</span>
            </div>
            <div className="text-accentYellow text-[12px] font-bold mb-2">Today</div>
            <p className="text-muted text-[11.5px] leading-relaxed">
              {t('about.journey.step4')}
            </p>
            {/* Current indicator */}
            <div className="absolute top-3 right-3 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-accentGreen animate-pulse" />
              <span className="text-accentGreen text-[9px] font-mono">now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Beyond Code */}
      <div className="rounded-lg border border-border bg-panel p-5">
        <div className="flex items-start gap-4">
          {/* Animated character */}
          <div className="hidden sm:block shrink-0 text-[40px] animate-bounce" style={{ animationDuration: '2s' }}>
            🧑‍💻
          </div>

          <div className="flex-1">
            <div className="text-[14px] font-semibold mb-2 flex items-center gap-2">
              ✨ {t('about.beyond.title')}
            </div>
            <p className="text-muted text-[12.5px] leading-relaxed mb-3">
              {t('about.beyond.content')}
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded-full text-[10px] bg-editor border border-border text-accentBlue">✍️ Tech Writing</span>
              <span className="px-2 py-1 rounded-full text-[10px] bg-editor border border-border text-accentPurple">🎨 UI Challenges</span>
              <span className="px-2 py-1 rounded-full text-[10px] bg-editor border border-border text-accentGreen">🤝 Networking</span>
              <span className="px-2 py-1 rounded-full text-[10px] bg-editor border border-border text-accentYellow">🎤 Tech Events</span>
              <span className="px-2 py-1 rounded-full text-[10px] bg-editor border border-border text-accentRed">🇹🇷 Learning Turkish</span>
              <span className="px-2 py-1 rounded-full text-[10px] bg-editor border border-border text-accentPink">🇯🇵 Learning Japanese</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
