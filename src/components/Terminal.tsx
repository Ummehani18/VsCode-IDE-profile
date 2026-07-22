export default function Terminal() {
  return (
    <div className="rounded-lg border border-border p-4 flex-1">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">Terminal</div>
        <span className="text-dim text-[11px]">zsh</span>
      </div>
      <div className="text-[12px] leading-relaxed font-mono">
        <div>
          <span className="text-accentGreen">hani@portfolio:~$</span> ls skills
        </div>
        <div className="text-accentBlue mb-2">backend&nbsp;&nbsp;devops&nbsp;&nbsp;database&nbsp;&nbsp;frontend&nbsp;&nbsp;tools</div>
        <div>
          <span className="text-accentGreen">hani@portfolio:~$</span> cat skills/backend.txt
        </div>
        <div className="text-main">
          Java
          <br />
          Spring Boot
          <br />
          PostgreSQL
          <br />
          REST APIs
          <br />
          JWT / Spring Security
        </div>
        <div className="mt-1">
          <span className="text-accentGreen">hani@portfolio:~$</span> <span className="caret" />
        </div>
      </div>
    </div>
  );
}
