export default function FooterC() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 sm:col-span-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-yellow">EBA / 2026</p>
            <p className="mt-2 text-2xl font-black uppercase tracking-tighter text-paper">Electric Bill Audit</p>
          </div>
          <div className="col-span-6 sm:col-span-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-yellow">Docs</p>
            <ul className="mt-2 space-y-1 font-mono text-sm">
              <li><a href="#scan" className="hover:text-yellow">/scan</a></li>
              <li><a href="#services" className="hover:text-yellow">/services</a></li>
              <li><a href="#audit" className="hover:text-yellow">/audit</a></li>
            </ul>
          </div>
          <div className="col-span-6 sm:col-span-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-yellow">Contact</p>
            <p className="mt-2 font-mono text-sm">audit@eba.example</p>
            <p className="font-mono text-sm">+1 (555) 555-0123</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t-[3px] border-paper/20 pt-4 font-mono text-[10px] uppercase tracking-widest sm:flex-row sm:items-center">
          <p>© {year} EBA</p>
          <p>Strict. Mathematical. Not marketing.</p>
        </div>
      </div>
    </footer>
  );
}
