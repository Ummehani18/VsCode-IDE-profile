export default function Hero() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center animate-fadeUp">
      <div>
        <div className="text-accentGreen text-[12px] mb-3">
          // Backend Engineer | Java · Spring Boot | Problem Solver
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-1 text-main">Hi, I'm</h1>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-5 text-accentBlue glow-text">
          Umme Hani <span className="caret" />
        </h1>
        <p className="text-muted text-[15px] mb-6 max-w-md">
          I build reliable backend systems and cloud-native services — from secure APIs to
          containerized deployments that actually ship.
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 rounded text-white text-[13px] font-medium bg-accentBlue">
            &gt;_ View My Work
          </button>
          <button className="px-4 py-2 rounded border border-border text-[13px]">
            ⬇ Download Resume
          </button>
          <button className="px-4 py-2 rounded border border-border text-[13px]">
            ✉ Contact Me
          </button>
        </div>
      </div>

      <div className="hidden md:flex justify-center">
        <svg width="260" height="300" viewBox="0 0 260 300" fill="none">
          <circle cx="130" cy="95" r="55" stroke="#3a4250" strokeWidth="2" strokeDasharray="4 4" />
          <path
            d="M55 260 Q55 175 130 175 Q205 175 205 260"
            stroke="#3a4250"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <rect
            x="90"
            y="205"
            width="80"
            height="55"
            rx="4"
            stroke="#3a4250"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text x="130" y="238" textAnchor="middle" fill="#4fa3ff" fontSize="14" fontFamily="monospace">
            &lt;/&gt;
          </text>
          <g fill="#1f6feb" opacity={0.35} fontSize="10" fontFamily="monospace">
            <text x="10" y="30">01</text>
            <text x="30" y="60">10</text>
            <text x="15" y="100">11</text>
            <text x="230" y="40">10</text>
            <text x="215" y="80">01</text>
            <text x="240" y="120">11</text>
            <text x="20" y="150">01</text>
            <text x="235" y="160">10</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
