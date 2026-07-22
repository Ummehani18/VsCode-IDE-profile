const experience = [
  {
    role: 'Freelance Frontend Developer',
    org: '3Q Cybersecurity',
    period: 'Contract',
    points: [
      'Rebuilt the hero section and CTF banner in React and Tailwind CSS.',
      'Delivered a pixel-art animated banner and gamified MCQ lab UI.',
    ],
  },
  {
    role: 'Backend Engineer — actively seeking',
    org: 'Open to entry-level roles',
    period: '2026',
    points: [
      'Focused on Java, Spring Boot, PostgreSQL, and containerized deployments.',
      'Building portfolio projects around secure APIs and CI/CD pipelines.',
    ],
  },
];

export default function Experience() {
  return (
    <div className="mt-12">
      <div className="text-dim text-[11px] mb-1">&lt;!-- Experience --&gt;</div>
      <div className="text-lg font-semibold mb-4">💼 Experience</div>
      <div className="space-y-4">
        {experience.map((e) => (
          <div key={e.role} className="rounded-lg border border-border bg-panel p-4">
            <div className="flex items-baseline justify-between flex-wrap gap-1">
              <div className="text-accentBlue text-[13px] font-medium">{e.role}</div>
              <div className="text-dim text-[11px]">{e.period}</div>
            </div>
            <div className="text-muted text-[12px] mb-2">{e.org}</div>
            <ul className="list-disc list-inside text-muted text-[12px] space-y-1">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
