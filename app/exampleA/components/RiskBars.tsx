"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/copy";

export default function RiskBars() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setFilled(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="bg-brand-offwhite py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-6 sm:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brand-cyan-dark">
              <span className="h-px w-8 bg-brand-cyan" />
              The audit
            </span>
            <h2 className="mt-4 text-balance text-4xl font-black leading-[1.05] tracking-tighter text-brand-deep sm:text-5xl lg:text-6xl">
              4 things we look at
              <br />
              on every bill.
            </h2>
          </div>
          <p className="text-pretty text-lg text-brand-charcoal/70 sm:text-xl">
            No generic checklist. We measure the four levers that actually move the number on the bottom of your invoice.
          </p>
        </div>

        <ul className="mt-16 space-y-10">
          {copy.services.map((s, i) => (
            <li key={s.title} className="grid grid-cols-12 items-center gap-x-6 gap-y-4 border-t border-brand-deep/10 pt-6">
              <div className="col-span-12 sm:col-span-1">
                <span className="font-mono text-3xl font-black text-brand-cyan-dark sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="col-span-12 sm:col-span-4">
                <h3 className="text-xl font-bold leading-snug text-brand-deep sm:text-2xl">{s.title}</h3>
              </div>
              <div className="col-span-12 sm:col-span-5">
                <p className="mb-2 text-sm text-brand-charcoal/65 sm:text-base">{s.description}</p>
                <div className="relative h-2 overflow-hidden rounded-full bg-brand-deep/10">
                  <div
                    className="bar-fill h-full rounded-full bg-gradient-to-r from-brand-cyan-dark via-brand-cyan to-brand-cyan"
                    style={{ ["--fill" as string]: s.fill } as React.CSSProperties}
                    data-filled={filled}
                  />
                </div>
              </div>
              <div className="col-span-12 sm:col-span-2 sm:text-right">
                <p className="tnum text-2xl font-black text-brand-deep sm:text-3xl">
                  {s.metric.split(" ")[0]}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/55">
                  {s.metric.split(" ").slice(1).join(" ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
