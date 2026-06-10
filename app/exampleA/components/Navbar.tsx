export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-deep/90 backdrop-blur supports-[backdrop-filter]:bg-brand-deep/75">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 text-white" aria-label="Electric Bill Audit home">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-cyan text-brand-deep">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
            </svg>
          </span>
          <span className="text-sm font-bold tracking-tight">ELECTRIC BILL AUDIT</span>
        </a>
        <a href="#audit" className="inline-flex items-center gap-2 rounded-full bg-brand-cyan px-4 py-2 text-sm font-semibold text-brand-deep transition hover:bg-brand-cyan-dark hover:text-white">
          Audit my bill <span aria-hidden="true">→</span>
        </a>
      </nav>
    </header>
  );
}
