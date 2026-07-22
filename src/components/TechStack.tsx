import { techStack } from '../data/techStack';

export default function TechStack() {
  return (
    <div className="mt-10">
      <div className="text-dim text-[11px] mb-1">&lt;!-- Tech Stack --&gt;</div>
      <div className="flex items-center gap-2 text-lg font-semibold mb-4">
        ⚡ My Tech Stack <span className="text-dim text-sm">+</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {techStack.map(({ name, icon: Icon, color }) => (
          <div
            key={name}
            className="tech-tile rounded-lg border border-border bg-panel p-4 flex flex-col items-center gap-2"
          >
            <Icon size={24} style={{ color }} />
            <div className="text-[11.5px] text-center text-main">{name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
