const achievements = [
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS' },
  { name: 'Microservices with Spring Boot', issuer: 'IBM' },
  { name: 'Application Security', issuer: 'IBM' },
];

export default function Achievements() {
  return (
    <div className="mt-12">
      <div className="text-dim text-[11px] mb-1">&lt;!-- Achievements --&gt;</div>
      <div className="text-lg font-semibold mb-4">🏆 Achievements &amp; Certifications</div>
      <div className="grid sm:grid-cols-3 gap-3">
        {achievements.map((a) => (
          <div key={a.name} className="rounded-lg border border-border bg-panel p-4">
            <div className="text-accentYellow text-[18px] mb-1">🏅</div>
            <div className="text-main text-[12.5px] font-medium leading-snug mb-1">{a.name}</div>
            <div className="text-dim text-[11px]">{a.issuer}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
