export default function FooterB() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-[18vw] font-bold leading-none tracking-tighter text-cream sm:text-[12vw]">
          EBA<span className="text-coral">.</span>
        </p>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t-2 border-cream/20 pt-6 text-xs uppercase tracking-widest sm:flex-row sm:items-center">
          <p>© {year} Electric Bill Audit</p>
          <p>Built for businesses that read the fine print.</p>
        </div>
      </div>
    </footer>
  );
}
