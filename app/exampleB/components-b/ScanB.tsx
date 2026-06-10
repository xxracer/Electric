import { copy } from "@/content/copy";

const issues = [
  {
    border: "border-lime",
    badge: "bg-lime text-ink",
    code: "R-01",
    title: "Rate mismatch detected",
    body: "12.4¢ per kWh vs. market floor of 9.1¢. Overpayment on base rate only.",
  },
  {
    border: "border-coral",
    badge: "bg-coral text-ink",
    code: "R-02",
    title: "Auto-renewal in 30 days",
    body: "Notice window closes soon. Lock-in period triggers if no action is taken.",
  },
  {
    border: "border-ink",
    badge: "bg-ink text-cream",
    code: "R-03",
    title: "Demand charge spike",
    body: "Peak demand at 412 kW. Current contract bills $22/kW for everything above 350 kW.",
  },
  {
    border: "border-ink",
    badge: "bg-cream text-ink",
    code: "R-04",
    title: "Hidden capacity fee",
    body: "A 0.18¢/kWh line item is being added for transmission infrastructure.",
  },
];

export default function ScanB() {
  return (
    <section id="scan" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-6 sm:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              <span className="h-2 w-2 bg-coral" />
              12-point audit
            </span>
            <h2 className="mt-4 text-balance text-4xl font-bold leading-[1.02] tracking-tighter sm:text-5xl lg:text-7xl">
              57 seconds.
              <br />
              We see what your
              <br />
              <span className="bg-ink px-2 text-lime">supplier</span> won't.
            </h2>
          </div>
          <p className="text-pretty text-lg text-ink/70 sm:text-xl">
            Every bill gets the same 12-point scan. Below: a sample of what
            the audit typically surfaces in the first pass.
          </p>
        </div>

        <div className="mt-12 grid gap-3 lg:grid-cols-12 lg:gap-4">
          {/* Issue cards column */}
          <div className="space-y-3 lg:col-span-7 lg:space-y-4">
            {issues.map((it, i) => (
              <article
                key={it.code}
                className={`group relative flex flex-col gap-2 border-l-[6px] ${it.border} bg-cream-2 p-5 transition hover:-translate-y-1 sm:p-6 animate-card-stamp`}
                style={{ animationDelay: `${i * 100 + 200}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className={`inline-flex w-fit items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ${it.badge}`}>
                    {it.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink/40">DETECTED</span>
                </div>
                <h3 className="text-xl font-bold leading-snug text-ink sm:text-2xl">{it.title}</h3>
                <p className="text-sm text-ink/70 sm:text-base">{it.body}</p>
              </article>
            ))}
          </div>

          {/* Right rail: 3 pillars */}
          <div className="lg:col-span-5">
            <div className="bg-ink p-6 text-cream sm:p-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime">What we look at</p>
              <ul className="mt-6 space-y-6">
                {copy.about.pillars.map((p) => (
                  <li key={p.k} className="flex gap-4">
                    <span className="grid h-9 w-9 flex-none place-items-center bg-coral font-mono text-sm font-bold text-ink">
                      {p.k}
                    </span>
                    <div>
                      <p className="text-lg font-bold text-cream">{p.t}</p>
                      <p className="mt-1 text-sm text-cream/65">{p.b}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
