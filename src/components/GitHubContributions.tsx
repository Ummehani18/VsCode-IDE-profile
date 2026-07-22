const GITHUB_USERNAME = 'Ummehani18';

export default function GitHubContributions() {
  // Uses ghchart.rshah.org which generates a live SVG of GitHub contributions
  const chartUrl = `https://ghchart.rshah.org/${GITHUB_USERNAME}`;

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold flex items-center gap-2">📊 Contributions</div>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-dim text-[11px] hover:text-accentBlue"
        >
          GitHub Activity
        </a>
      </div>

      <div className="overflow-x-auto rounded-md bg-editor border border-border p-2">
        <img
          src={chartUrl}
          alt={`${GITHUB_USERNAME}'s GitHub contribution chart`}
          className="w-full h-auto min-w-[280px]"
          style={{ filter: 'brightness(0.9) saturate(1.2)' }}
        />
      </div>

      <div className="text-dim text-[11px] mt-2">
        Live contribution graph — updates automatically with your GitHub activity 🚀
      </div>
    </div>
  );
}
