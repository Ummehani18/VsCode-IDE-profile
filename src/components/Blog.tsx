import { useI18n } from '../i18n';

interface BlogPost {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  link?: string;
}

// Add your blog posts / articles here
const posts: BlogPost[] = [
  {
    title: 'Getting Started with Spring Boot & Docker',
    date: '2026-07-15',
    summary:
      'A step-by-step guide on containerizing your first Spring Boot application with Docker and deploying it using docker-compose.',
    tags: ['Java', 'Spring Boot', 'Docker'],
    link: '#',
  },
  {
    title: 'CI/CD Pipelines for Backend Developers',
    date: '2026-06-20',
    summary:
      'How I set up GitHub Actions to automate testing, building, and deploying my Java microservices.',
    tags: ['CI/CD', 'GitHub Actions', 'DevOps'],
    link: '#',
  },
  {
    title: 'Understanding REST API Security Best Practices',
    date: '2026-05-10',
    summary:
      'Exploring JWT authentication, rate limiting, and input validation patterns for production APIs.',
    tags: ['Security', 'REST', 'Java'],
    link: '#',
  },
];

export default function Blog() {
  const { t } = useI18n();

  return (
    <div>
      <div className="text-dim text-[11px] mb-1">&lt;!-- blog.tsx --&gt;</div>
      <div className="text-lg font-semibold mb-4">{t('blog.title')}</div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.title} className="rounded-lg border border-border bg-panel p-4">
            <div className="flex items-baseline justify-between flex-wrap gap-1 mb-1">
              <div className="text-accentBlue text-[13px] font-medium">{post.title}</div>
              <div className="text-dim text-[11px]">
                {new Date(post.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>
            <p className="text-muted text-[12px] leading-relaxed mb-2">{post.summary}</p>
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 rounded text-[10px] bg-editor border border-border text-dim"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {post.link && (
                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accentBlue text-[11px] hover:underline"
                >
                  Read →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-dim text-[11.5px] text-center">
        {t('blog.more')}
      </div>
    </div>
  );
}
