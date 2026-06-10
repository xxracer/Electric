export default function NavC() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-[3px] border-ink bg-paper">
      <nav className="mx-auto grid max-w-7xl grid-cols-12 items-center px-6 py-4">
        <a href="#top" className="col-span-4 font-mono text-[10px] font-bold uppercase tracking-widest text-ink sm:col-span-3">
          EBA/2026
        </a>
        <a href="#top" className="col-span-4 text-center text-xl font-black uppercase tracking-tighter text-ink sm:col-span-6">
          Electric Bill Audit
        </a>
        <div className="col-span-4 flex items-center justify-end gap-3 sm:col-span-3">
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-ink/60 sm:inline">Case 01</span>
          <a href="#audit" className="inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-4 py-2 text-xs font-black uppercase tracking-widest text-paper transition hover:bg-yellow hover:text-ink">
            Submit
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
