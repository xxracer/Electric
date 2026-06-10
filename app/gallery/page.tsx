export default function Gallery() {
  const models = [
    {
      href: "/exampleA",
      label: "Example A",
      code: "01",
      name: "Command Center",
      desc: "Data dashboard · Live counters · Sparklines · Ticker",
      palette: ["#0a2540", "#00c2ff", "#f5f7fa", "#ffb547"],
      font: "Inter + JetBrains Mono",
      surface: "bg-brand-deep text-white",
    },
    {
      href: "/exampleB",
      label: "Example B",
      code: "02",
      name: "Bold Bento",
      desc: "Bento grid · Solid color blocks · Duotone photo · Counter",
      palette: ["#fff8e7", "#0d0d0d", "#d4ff00", "#ff5e3a"],
      font: "Space Grotesk",
      surface: "bg-cream text-ink",
    },
    {
      href: "/exampleC",
      label: "Example C",
      code: "03",
      name: "Swiss / Brutalist",
      desc: "Strict grid · Thick rules · Tabular data · No shadows",
      palette: ["#fafaf5", "#000000", "#dc2626", "#facc15"],
      font: "Inter Black + JetBrains Mono",
      surface: "bg-paper text-ink",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0e14] text-white">
      <header className="border-b border-white/10 px-6 py-6 sm:px-10 sm:py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            EBA · Design Study · 2026
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            3 directions · Same brief
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="grid grid-cols-12 gap-6">
          <h1 className="col-span-12 text-balance text-5xl font-black leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl sm:col-span-9">
            Three directions
            <br />
            for the same brief.
          </h1>
          <div className="col-span-12 mt-4 sm:col-span-3 sm:mt-0 sm:self-end sm:text-right">
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">
              Pick one
            </p>
          </div>
        </div>

        <p className="mt-8 max-w-2xl text-lg text-white/70">
          The same electricity-bill-review service, three visual languages.
          Each model keeps the same copy, the same form, the same data —
          but the way you see it is completely different.
        </p>

        <ul className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {models.map((m) => (
            <li key={m.href}>
              <a
                href={m.href}
                className="group block overflow-hidden border border-white/10 transition hover:border-white/40"
              >
                {/* Mini-preview surface */}
                <div className={`relative aspect-[4/3] overflow-hidden ${m.surface}`}>
                  {/* Simulated page structure */}
                  <div className="absolute inset-0 flex flex-col p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                        {m.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                        {m.code}
                      </span>
                    </div>
                    <div className="mt-4 grid flex-1 grid-cols-3 gap-2">
                      <div className="col-span-2 rounded-sm bg-current/5 p-2">
                        <div className="h-3 w-3/4 rounded-sm bg-current/30" />
                        <div className="mt-1.5 h-3 w-1/2 rounded-sm bg-current/30" />
                        <div className="mt-1.5 h-3 w-2/3 rounded-sm bg-current/30" />
                      </div>
                      <div className="rounded-sm bg-current/10" />
                      <div className="col-span-2 rounded-sm bg-current/10" />
                      <div className="rounded-sm bg-current/20" />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="h-2 w-1/3 rounded-sm bg-current/20" />
                      <div className="h-6 w-20 rounded-sm bg-current/30" />
                    </div>
                  </div>
                </div>

                {/* Meta */}
                <div className="border-t border-white/10 bg-black/40 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                      {m.code} · Open
                    </p>
                    <span
                      aria-hidden="true"
                      className="inline-block text-white/50 transition group-hover:translate-x-1 group-hover:text-white"
                    >
                      →
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-black tracking-tighter">
                    {m.name}
                  </h2>
                  <p className="mt-1 text-sm text-white/60">{m.desc}</p>

                  <div className="mt-5">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                      Palette
                    </p>
                    <ul className="mt-2 flex gap-1.5">
                      {m.palette.map((c) => (
                        <li
                          key={c}
                          className="h-6 w-6 border border-white/10"
                          style={{ background: c }}
                          title={c}
                        />
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                      Typeface
                    </p>
                    <p className="mt-1 text-xs text-white/70">{m.font}</p>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t border-white/10 pt-8 font-mono text-[10px] uppercase tracking-widest text-white/40">
          All three models share the same <code className="text-white/70">/api/lead</code> backend and the same <code className="text-white/70">content/copy.ts</code> source of truth.
        </div>
      </section>
    </main>
  );
}
