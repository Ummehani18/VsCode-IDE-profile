import { projects } from '../data/projects';

export default function ProjectsGrid() {
  return (
    <div className="mt-12 mb-10">
      <div className="text-dim text-[11px] mb-1">&lt;!-- Featured Projects --&gt;</div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold flex items-center gap-2">
          Featured Projects <span className="text-dim text-sm">+</span>
        </div>
        <a className="text-accentBlue text-[12px]" href="#projects">
          View all projects →
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div
            key={p.name}
            className="card-hover rounded-lg border border-border bg-panel p-4"
          >
            <div className="text-accentBlue text-[13px] mb-2">&gt;_ {p.name}</div>
            <p className="text-muted text-[12px] mb-3 leading-relaxed">{p.description}</p>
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
