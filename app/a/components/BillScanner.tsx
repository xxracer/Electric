"use client";

import { useEffect, useRef, useState } from "react";

function ScanLine({ label, delay, width = "w-3/4", highlight = false }: { label: string; delay: number; width?: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 animate-item-reveal" style={{ animationDelay: `${delay}ms` }}>
      <span className={`block h-2 rounded ${width} ${highlight ? "bg-brand-cyan/40" : "bg-white/10"}`} />
      <span className={`font-mono text-[10px] uppercase tracking-widest ${highlight ? "text-brand-cyan" : "text-white/30"}`}>{label}</span>
    </div>
  );
}

const detections = [
  { label: "Rate mismatch", x: "left-[8%]", y: "top-[18%]", delay: 1100 },
  { label: "Auto-renewal trap", x: "right-[4%]", y: "top-[38%]", delay: 1700 },
  { label: "Demand spike", x: "left-[10%]", y: "top-[58%]", delay: 2300 },
  { label: "Hidden capacity fee", x: "right-[6%]", y: "top-[78%]", delay: 2900 },
];

function DetectionBadge({ label, pos, delay }: { label: string; pos: { x: string; y: string }; delay: number }) {
  return (
    <span className={`absolute ${pos.x} ${pos.y} z-20 inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/15 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-brand-cyan backdrop-blur-md animate-pop-in`} style={{ animationDelay: `${delay}ms` }}>
      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-live" />
      Detected · {label}
    </span>
  );
}

export default function BillScanner() {
  const [scanning, setScanning] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setScanning(false), 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="scan" className="relative bg-brand-offwhite py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-6 sm:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brand-cyan-dark">
              <span className="h-px w-8 bg-brand-cyan" />
              The scan
            </span>
            <h2 className="mt-4 text-balance text-4xl font-black leading-[1.05] tracking-tighter text-brand-deep sm:text-5xl lg:text-6xl">
              57 seconds.
              <br />
              We see what your
              <br />
              supplier won&apos;t show you.
            </h2>
          </div>
          <p className="text-pretty text-lg text-brand-charcoal/70 sm:text-xl">
            We run your bill through a 12-point audit — every line, every fee, every contract clause.
          </p>
        </div>

        <div ref={ref} className="relative mt-16 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-brand-deep p-6 shadow-2xl sm:p-10">
              {scanning && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 animate-scan-sweep" style={{ background: "linear-gradient(to bottom, transparent 0%, rgba(0,194,255,0.0) 30%, rgba(0,194,255,0.18) 50%, rgba(0,194,255,0.0) 80%, transparent 100%)" }} />
              )}
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-live" />
                  Invoice · 2026-05
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">EBA-AUDIT</span>
              </div>
              <div className="divide-y divide-white/5">
                <ScanLine label="L01" delay={0} width="w-2/3" />
                <ScanLine label="L02" delay={120} />
                <ScanLine label="L03" delay={240} />
                <ScanLine label="L04" delay={360} width="w-1/2" highlight />
                <ScanLine label="L05" delay={480} />
                <ScanLine label="L06" delay={600} />
                <ScanLine label="L07" delay={720} width="w-5/6" />
                <ScanLine label="L08" delay={840} width="w-1/3" />
                <ScanLine label="L09" delay={960} />
                <ScanLine label="L10" delay={1080} />
                <ScanLine label="L11" delay={1200} width="w-4/5" highlight />
                <ScanLine label="L12" delay={1320} width="w-2/3" />
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-widest">
                <span className="text-white/40">Subtotal</span>
                <span className="font-bold text-white">$ — — — —</span>
              </div>
            </div>
            {detections.map((d) => (
              <DetectionBadge key={d.label} label={d.label} pos={{ x: d.x, y: d.y }} delay={d.delay} />
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-brand-deep/10 bg-white p-8 shadow-sm">
              <p className="font-mono text-xs uppercase tracking-widest text-brand-cyan-dark">What we look for</p>
              <ul className="mt-6 space-y-5">
                {[
                  { k: "01", t: "How contracts lock you in", b: "Fixed vs. index, term length, early-exit fees." },
                  { k: "02", t: "How rates actually move", b: "Wholesale price exposure, pass-through clauses." },
                  { k: "03", t: "How renewals trap you", b: "Auto-rollover windows and notice-period pitfalls." },
                ].map((it) => (
                  <li key={it.k} className="flex gap-4">
                    <span className="font-mono text-2xl font-black text-brand-cyan-dark">{it.k}</span>
                    <div>
                      <p className="text-lg font-bold text-brand-deep">{it.t}</p>
                      <p className="mt-1 text-sm text-brand-charcoal/65">{it.b}</p>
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
