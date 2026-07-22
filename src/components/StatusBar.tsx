export default function StatusBar() {
  return (
    <div className="h-6 shrink-0 flex items-center justify-between px-3 text-[11px] border-t border-border bg-accentBlue text-onAccent">
      <div className="flex items-center gap-4">
        <span>⑂ main</span>
        <span>◆ 0</span>
        <span>⚠ 0</span>
        <span>Live Share</span>
      </div>
      <div className="flex items-center gap-4">
        <span>© 2026 Umme Hani. Built with ❤ and lots of ☕</span>
        <span>Ln 1, Col 1</span>
        <span>Spaces: 2</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
