const stats = [
  { value: '8.5', label: 'CGPA', color: 'text-accentBlue' },
  { value: '4+', label: 'Projects', color: 'text-accentGreen' },
  { value: '4', label: 'Certifications', color: 'text-accentYellow' },
  { value: '100%', label: 'Shipped', color: 'text-accentRed' },
];

export default function AboutCard() {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold flex items-center gap-2">👤 About Me</div>
        <span className="text-dim text-[11px]">{'{..}'}</span>
      </div>
      <p className="text-muted text-[12.5px] leading-relaxed mb-4">
        I'm a recent CSE graduate turned backend engineer, focused on building secure, scalable
        services with Java and Spring Boot — and the DevOps pipelines that carry them to
        production.
      </p>
      <div className="grid grid-cols-4 gap-2 text-center mb-4">
        {stats.map((s) => (
          <div key={s.label}>
            <div className={`font-bold text-[15px] ${s.color}`}>{s.value}</div>
            <div className="text-dim text-[10px]">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded-md p-3 text-[11.5px] font-mono bg-editor border border-border">
        <div>
          <span className="text-dim">1</span> <span className="text-accentPurple">const</span>{' '}
          hani = {'{'}
        </div>
        <div>
          <span className="text-dim">2</span> &nbsp;&nbsp;code: [<span className="text-[#a5d6ff]">'Java'</span>,{' '}
          <span className="text-[#a5d6ff]">'SQL'</span>, <span className="text-[#a5d6ff]">'JS'</span>],
        </div>
        <div>
          <span className="text-dim">3</span> &nbsp;&nbsp;tools: [<span className="text-[#a5d6ff]">'Spring'</span>,{' '}
          <span className="text-[#a5d6ff]">'Docker'</span>, <span className="text-[#a5d6ff]">'K8s'</span>],
        </div>
        <div>
          <span className="text-dim">4</span> &nbsp;&nbsp;focus:{' '}
          <span className="text-[#a5d6ff]">'Clean APIs &amp; CI/CD'</span>,
        </div>
        <div>
          <span className="text-dim">5</span> {'}'};
        </div>
      </div>
    </div>
  );
}
