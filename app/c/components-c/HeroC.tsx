export default function HeroC() {
  return (
    <section id="top" className="bg-paper pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Index header line */}
        <div className="grid grid-cols-12 border-b-[3px] border-ink pb-3 font-mono text-[10px] font-bold uppercase tracking-widest">
          <span className="col-span-6 sm:col-span-3">Index · 01/01</span>
          <span className="col-span-6 hidden text-center sm:col-span-6 sm:block">12-Point Audit · Energy Contracts</span>
          <span className="col-span-6 text-right sm:col-span-3">Rev. 2026-05</span>
        </div>

        {/* Section 01: H1 */}
        <div className="mt-10 grid grid-cols-12 items-start gap-y-6">
          <span className="col-span-2 font-mono text-xl font-black text-ink sm:col-span-1">01</span>
          <div className="col-span-10 sm:col-span-11">
            <h1 className="text-balance text-6xl font-black uppercase leading-[0.9] tracking-tighter text-ink sm:text-8xl lg:text-[10rem]">
              Avoid
              <br />
              Overpaying.
            </h1>
            <div className="mt-6 grid grid-cols-12 gap-x-6">
              <p className="col-span-12 text-lg leading-relaxed text-ink/80 sm:col-span-8 sm:text-xl">
                A personalized bill review to help your business avoid
                overpaying and protect against rising electricity rates.
              </p>
              <div className="col-span-12 mt-4 sm:col-span-4 sm:mt-0 sm:text-right">
                <a
                  href="#audit"
                  className="inline-flex items-center gap-3 border-[3px] border-ink bg-ink px-6 py-4 text-base font-black uppercase tracking-tight text-paper transition hover:bg-yellow hover:text-ink"
                >
                  Submit for audit
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Section 02: stat panel */}
        <div className="mt-12 grid grid-cols-12 items-center border-y-[3px] border-ink py-6">
          <span className="col-span-2 font-mono text-xl font-black text-ink sm:col-span-1">02</span>
          <div className="col-span-10 grid grid-cols-12 items-center gap-4 sm:col-span-11">
            <div className="col-span-12 sm:col-span-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">Avg. annual savings</p>
              <p className="tnum mt-1 text-5xl font-black tracking-tighter text-ink sm:text-6xl">$48,200</p>
            </div>
            <div className="col-span-6 sm:col-span-3 sm:border-l-[3px] sm:border-ink sm:pl-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">YoY trend</p>
              <p className="mt-1 inline-flex items-center gap-2 border-[3px] border-ink bg-yellow px-2 py-0.5 font-mono text-sm font-black uppercase">
                ▲ +18.2%
              </p>
            </div>
            <div className="col-span-6 sm:col-span-4 sm:border-l-[3px] sm:border-ink sm:pl-6">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">Methodology</p>
              <p className="mt-1 font-mono text-sm font-bold text-ink">12-point line-by-line audit</p>
            </div>
          </div>
        </div>

        {/* Section 03: meta footer */}
        <div className="mt-6 grid grid-cols-12 items-center font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">
          <span className="col-span-6 sm:col-span-4">Free · No commitment</span>
          <span className="col-span-6 hidden text-center sm:col-span-4 sm:block">Reply in 24h</span>
          <span className="col-span-6 text-right sm:col-span-4 sm:text-right">3 / 3 sections</span>
        </div>
      </div>
    </section>
  );
}
