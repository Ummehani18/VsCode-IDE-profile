import { projects } from '../data/projects';

export default function ProjectsGrid() {
  return (
    <div>
      <div className="text-dim text-[11px] mb-1">&lt;!-- Featured Projects --&gt;</div>
      <div className="text-lg font-semibold mb-4">Featured Projects</div>

      {/* Horizontal scrollable row with spacing */}
      <div className="flex gap-5 overflow-x-auto pb-3 px-1">
        {projects.map((p) => (
          <div
            key={p.name}
            className="shrink-0 w-[300px] rounded-lg border border-border bg-panel p-5 card-hover"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-accentBlue text-[13px] font-medium">&gt;_ {p.name}</div>
            </div>
            <div className="mb-2">
              <span className="inline-block px-2 py-0.5 rounded text-[9px] font-mono border border-accentGreen/40 text-accentGreen bg-accentGreen/5">
                {p.status}
              </span>
            </div>
            <p className="text-muted text-[12px] mb-3 leading-relaxed">{p.description}</p>
            <div className="text-dim text-[11px] mb-3 italic">
              Demonstrates: {p.demonstrates}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[10px] border border-border text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
