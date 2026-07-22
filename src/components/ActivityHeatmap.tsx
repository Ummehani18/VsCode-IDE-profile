import { useMemo } from 'react';

function randomLevel(): number {
  const r = Math.random();
  if (r > 0.75) return 4;
  if (r > 0.55) return 3;
  if (r > 0.35) return 2;
  if (r > 0.2) return 1;
  return 0;
}

export default function ActivityHeatmap() {
  const cells = useMemo(() => Array.from({ length: 112 }, randomLevel), []);

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold flex items-center gap-2">📊 My Activity</div>
        <span className="text-dim text-[11px]">GitHub Contributions</span>
      </div>
      <div className="grid grid-rows-4 grid-flow-col gap-[3px]">
        {cells.map((level, i) => (
          <div key={i} className={`w-[10px] h-[10px] rounded-[2px] heat-${level}`} />
        ))}
      </div>
      <div className="text-dim text-[11px] mt-3">Always shipping 🚀</div>
    </div>
  );
}
