export default function NavB() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-[2px] border-ink bg-cream">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-2xl font-bold tracking-tighter text-ink">
          EBA<span className="text-coral">.</span>
        </a>
        <a
          href="#audit"
          className="group inline-flex items-center gap-2 bg-lime px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-coral hover:text-cream"
        >
          Audit my bill
          <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
        </a>
      </nav>
    </header>
  );
}
