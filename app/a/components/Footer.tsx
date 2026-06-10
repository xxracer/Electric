export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-deep-2 text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Electric Bill Audit</p>
        <p className="font-mono uppercase tracking-widest">Built for businesses that read the fine print.</p>
      </div>
    </footer>
  );
}
