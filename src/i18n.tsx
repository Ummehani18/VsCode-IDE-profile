import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Lang = 'en' | 'ja';

interface I18nContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Hero
  'hero.tagline1': {
    en: '// Full-Stack Developer | React · Spring Boot · AWS · Docker',
    ja: '// フルスタック開発者 | React · Spring Boot · AWS · Docker',
  },
  'hero.tagline2': {
    en: '// Building complete systems - from interface to infrastructure.',
    ja: '// インターフェースからインフラまで — 完全なシステムを構築。',
  },
  'hero.greeting': {
    en: "Hi, I'm",
    ja: 'こんにちは、です',
  },
  'hero.name': {
    en: 'Umme Hani',
    ja: 'ウンメ・ハニ',
  },
  'hero.intro': {
    en: 'A full-stack engineer who builds cloud-native systems end-to-end, from Spring Boot APIs to React interfaces, deployed on AWS with proper CI/CD. I enjoy collaborating on projects beyond my day-to-day work. Always open to interesting collaborations and side projects.',
    ja: 'Spring Boot APIからReactインターフェースまで、AWS上にCI/CDでデプロイするクラウドネイティブシステムをエンドツーエンドで構築するフルスタックエンジニアです。日常業務を超えたプロジェクトでのコラボレーションを楽しんでいます。面白いコラボやサイドプロジェクトにいつでもオープンです。',
  },
  'hero.downloadCv': {
    en: '⬇ Download My CV',
    ja: '⬇ 履歴書をダウンロード',
  },
  'hero.years': { en: 'Years', ja: '年' },
  'hero.tools': { en: 'Tools', ja: 'ツール' },
  'hero.layers': { en: 'Layers', ja: 'レイヤー' },

  // About
  'about.title': { en: '👤 About Me', ja: '👤 自己紹介' },
  'about.intro': {
    en: "I'm Umme Hani, a Computer Science and Engineering graduate based in Bengaluru, India. I completed my degree in 2025, building a strong foundation in software engineering while developing a particular interest in Frontend, backend systems and cloud infrastructure.",
    ja: '私はウンメ・ハニです。インドのベンガルールを拠点とするコンピュータサイエンス＆エンジニアリングの卒業生です。2025年に学位を取得し、ソフトウェアエンジニアリングの強固な基盤を築きながら、フロントエンド、バックエンドシステム、クラウドインフラに特に興味を持つようになりました。',
  },

  // About - Tech Journey
  'about.journey.title': { en: 'My Tech Journey', ja: '私の技術の旅' },
  'about.journey.step1': {
    en: 'During my academic years, I focused heavily on UI development — design systems, layouts, and building interfaces that felt intentional rather than templated.',
    ja: '学生時代、UIデベロップメントに集中しました — デザインシステム、レイアウト、テンプレートではなく意図的に感じられるインターフェースの構築。',
  },
  'about.journey.step2': {
    en: "As AI tools started taking over a lot of routine UI generation after college, I found myself redesigning and refining interfaces to make sure they didn't blend into the increasingly generic, AI-generated look flooding the space. That pushed me to think more critically about design decisions rather than just implementing them.",
    ja: '大学卒業後、AIツールが多くのルーティンUI生成を引き継ぎ始めたとき、ますますジェネリックでAI生成された見た目に溶け込まないようにインターフェースを再設計・改良していました。それが、単に実装するのではなく、デザインの決定についてより批判的に考えるよう促しました。',
  },
  'about.journey.step3': {
    en: "That experience naturally pulled me toward backend and cloud — I wanted to understand and take ownership of systems end-to-end, not just the layer users see. I started building with Spring Boot, PostgreSQL, and deploying with Docker and Kubernetes on AWS, which is where my focus has stayed since.",
    ja: 'その経験は自然と私をバックエンドとクラウドに引き寄せました — ユーザーに見えるレイヤーだけでなく、システム全体をエンドツーエンドで理解し所有したかったのです。Spring Boot、PostgreSQLで構築し、AWS上でDockerとKubernetesでデプロイし始め、それ以来そこに焦点を当てています。',
  },
  'about.journey.step4': {
    en: 'Today, I contribute to open source, collaborate on projects beyond my day-to-day work, and take on freelance engagements — continuing to work across the full stack while leaning into backend and cloud as my core strength.',
    ja: '今日、オープンソースに貢献し、日常業務を超えたプロジェクトでコラボレーションし、フリーランスの仕事を引き受けています — バックエンドとクラウドをコアの強みとしながら、フルスタック全体で働き続けています。',
  },

  // About - Beyond Code
  'about.beyond.title': { en: 'Beyond Code', ja: 'コーディング以外' },
  'about.beyond.content': {
    en: 'Outside of building systems, I write about tech on Medium, take part in UI design challenges to keep my design instincts sharp, and enjoy networking and attending tech events/meetups whenever I can. I also invest time in learning spoken languages — currently Turkish and Japanese — to communicate more effectively in both local and international workplaces.',
    ja: 'システム構築以外では、Mediumで技術について執筆し、デザインの感覚を鋭く保つためにUIデザインチャレンジに参加し、できる限りネットワーキングやテックイベント/ミートアップへの参加を楽しんでいます。また、ローカルおよび国際的な職場でより効果的にコミュニケーションするために、話す言語の学習にも時間を投資しています — 現在トルコ語と日本語を学習中です。',
  },

  // Tech Stack
  'skills.title': { en: '⚡ My Tech Stack', ja: '⚡ 技術スタック' },

  // Experience
  'experience.title': { en: '💼 Experience', ja: '💼 経験' },
  'experience.role1': { en: 'Freelance Frontend Developer', ja: 'フリーランス フロントエンド開発者' },
  'experience.role1.point1': {
    en: 'Delivered a frontend redesign for a cybersecurity services client, rebuilding key sections in React.js and Tailwind CSS to improve visual consistency and responsiveness across devices.',
    ja: 'サイバーセキュリティサービスのクライアント向けにフロントエンドの再設計を実施し、React.jsとTailwind CSSで主要セクションを再構築し、デバイス間での視覚的一貫性とレスポンシブ性を改善。',
  },
  'experience.role1.point2': {
    en: 'Handled ongoing website management for an agency client, including feature updates, bug fixes, and performance improvements on a live site.',
    ja: 'エージェンシークライアント向けのウェブサイト管理を担当し、機能アップデート、バグ修正、本番サイトのパフォーマンス改善を実施。',
  },
  'experience.role1.link': {
    en: 'https://crucible-mbw5.onrender.com/',
    ja: 'https://crucible-mbw5.onrender.com/',
  },
  'experience.role2': { en: 'Full-Stack Engineer — Open to Roles', ja: 'フルスタックエンジニア — ポジション探し中' },
  'experience.role2.org': { en: 'Freelance + Job Search', ja: 'フリーランス + 求職中' },
  'experience.role2.point1': {
    en: 'Currently balancing freelance client work with an active search for full-time backend/software engineering roles.',
    ja: '現在、フリーランスのクライアントワークとフルタイムのバックエンド/ソフトウェアエンジニアリングポジションの積極的な探索をバランスよく行っています。',
  },
  'experience.role2.point2': {
    en: '',
    ja: '',
  },

  // Education
  'education.title': { en: '🎓 Education', ja: '🎓 学歴' },
  'education.degree': { en: 'B.E. Computer Science & Engineering', ja: 'コンピュータサイエンス＆エンジニアリング学士' },

  // Achievements
  'achievements.title': { en: '🏆 Achievements & Certifications', ja: '🏆 実績・認定資格' },

  // Blog
  'blog.title': { en: '📝 Blog & Articles', ja: '📝 ブログ＆記事' },
  'blog.more': { en: 'More posts coming soon... ✍️', ja: 'さらなる記事を準備中... ✍️' },

  // Work Process
  'workprocess.title': { en: '⚡ My Work Process', ja: '⚡ 仕事の進め方' },
  'workprocess.step1.title': { en: 'Understand & Plan', ja: '理解＆計画' },
  'workprocess.step1.desc': {
    en: 'I start by deeply understanding the problem — gathering requirements, defining scope, and breaking the work into small deliverables.',
    ja: '問題を深く理解することから始めます — 要件を収集し、スコープを定義し、作業を小さな成果物に分割します。',
  },
  'workprocess.step2.title': { en: 'Design & Architect', ja: '設計＆アーキテクチャ' },
  'workprocess.step2.desc': {
    en: 'I design the system architecture, database schema, and API contracts before writing any code. Clean design = clean code.',
    ja: 'コードを書く前にシステムアーキテクチャ、データベーススキーマ、APIコントラクトを設計します。きれいな設計 = きれいなコード。',
  },
  'workprocess.step3.title': { en: 'Build & Iterate', ja: '構築＆イテレーション' },
  'workprocess.step3.desc': {
    en: 'I code in short, focused sprints. Each feature gets built, tested, and committed. Small PRs, fast feedback loops.',
    ja: '短く集中したスプリントでコーディングします。各機能は構築、テスト、コミットされます。小さなPR、素早いフィードバックループ。',
  },
  'workprocess.step4.title': { en: 'Test & Validate', ja: 'テスト＆検証' },
  'workprocess.step4.desc': {
    en: 'Unit tests, integration tests, and manual QA. I make sure the code works correctly and handles edge cases before moving on.',
    ja: 'ユニットテスト、結合テスト、手動QA。先に進む前にコードが正しく動作し、エッジケースを処理することを確認します。',
  },
  'workprocess.step5.title': { en: 'Deploy & Monitor', ja: 'デプロイ＆監視' },
  'workprocess.step5.desc': {
    en: 'Containerize with Docker, push through CI/CD pipelines, and monitor in production. Ship with confidence.',
    ja: 'Dockerでコンテナ化し、CI/CDパイプラインを通し、本番環境を監視します。自信を持ってリリース。',
  },

  // Currently card
  'currently.title': { en: 'Currently', ja: '現在' },
  'currently.line1': { en: 'Building distributed backend systems', ja: '分散バックエンドシステムを構築中' },
  'currently.line2': { en: 'Exploring cloud-native architecture', ja: 'クラウドネイティブアーキテクチャを探求中' },
  'currently.line3': { en: 'Open to collaborations & side projects', ja: 'コラボ＆サイドプロジェクト歓迎' },

  // Current Work
  'currentwork.title': { en: '🚧 Currently Working On', ja: '🚧 現在取り組み中' },
  'currentwork.empty': { en: 'No active projects right now. Taking a break! ☕', ja: '現在アクティブなプロジェクトはありません。休憩中！☕' },

  // Explorer
  'explorer.title': { en: 'EXPLORER', ja: 'エクスプローラー' },
};

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  toggleLang: () => {},
  t: (key: string) => key,
});

const LANG_STORAGE_KEY = 'hani-portfolio-lang';

function getInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'ja') return stored;
  } catch {
    // Storage can be unavailable (privacy mode, blocked cookies); fall back to default.
  }
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore: the language still applies for this session.
    }
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ja' : 'en'));
  };

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
