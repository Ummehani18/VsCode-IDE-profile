interface WorkItem {
  title: string;
  type: 'client' | 'personal';
  description: string;
  tech: string[];
  status: 'in-progress' | 'planning' | 'review';
  updatedOn: string; // e.g. '2026-07-21'
}

// Update this array whenever you start or finish a project
const currentProjects: WorkItem[] = [
  {
    title: 'Portfolio Website',
    type: 'personal',
    description: 'Building my developer portfolio with a VS Code-inspired theme.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    status: 'in-progress',
    updatedOn: '2026-07-21',
  },
  // Example client project (uncomment or add your own):
  // {
  //   title: 'E-commerce API',
  //   type: 'client',
  //   description: 'REST API for an online store with payment integration.',
  //   tech: ['Java', 'Spring Boot', 'PostgreSQL'],
  //   status: 'in-progress',
  //   updatedOn: '2026-07-20',
  // },
];

const statusColors: Record<WorkItem['status'], string> = {
  'in-progress': 'text-accentGreen',
  planning: 'text-accentYellow',
  review: 'text-accentBlue',
};

const statusLabels: Record<WorkItem['status'], string> = {
  'in-progress': '● In Progress',
  planning: '○ Planning',
  review: '◐ In Review',
};

const typeIcons: Record<WorkItem['type'], string> = {
  client: '💼',
  personal: '🛠️',
};

export default function CurrentWork() {
  if (currentProjects.length === 0) {
    return (
      <div className="rounded-lg border border-border p-4">
        <div className="font-semibold flex items-center gap-2 mb-2">🚧 Currently Working On</div>
        <p className="text-muted text-[12px]">No active projects right now. Taking a break! ☕</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="font-semibold flex items-center gap-2 mb-3">🚧 Currently Working On</div>

      <div className="space-y-3">
        {currentProjects.map((project) => (
          <div
            key={project.title}
            className="rounded-md bg-editor border border-border p-3"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5 font-medium text-[12.5px]">
                <span>{typeIcons[project.type]}</span>
                <span>{project.title}</span>
              </div>
              <span className={`text-[10px] font-mono ${statusColors[project.status]}`}>
                {statusLabels[project.status]}
              </span>
            </div>
            <p className="text-muted text-[11.5px] leading-snug mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-1 mb-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-1.5 py-0.5 rounded text-[10px] bg-panel border border-border text-dim"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="text-dim text-[10px]">
              Updated on {new Date(project.updatedOn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
