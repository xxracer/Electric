"use client";

import { useEffect, useRef, useState } from "react";
import GridBackground from "./GridBackground";

function Counter({
  to,
  decimals = 1,
  duration = 1800,
  prefix = "",
  suffix = "",
  startDelay = 0,
}: {
  to: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  startDelay?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setValue(to);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now() + startDelay;
            const tick = (now: number) => {
              const t = Math.min(1, Math.max(0, (now - start) / duration));
              const eased = 1 - Math.pow(1 - t, 3);
              setValue(eased * to);
              if (t < 1) requestAnimationFrame(tick);
              else setValue(to);
            };
            requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration, startDelay]);

  return (
    <span ref={ref} className="tnum">
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Sparkline() {
  const points = [4, 6, 5, 8, 7, 9, 11, 10, 13, 12, 16, 18, 22, 26, 31, 38];
  const max = Math.max(...points);
  const w = 220;
  const h = 56;
  const stepX = w / (points.length - 1);
  const path = points
    .map((p, i) => {
      const x = i * stepX;
      const y = h - (p / max) * h;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const areaPath = `${path} L ${w} ${h} L 0 ${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-14 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="spark-grad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#00c2ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#00c2ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#spark-grad)" />
      <path d={path} fill="none" stroke="#00c2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={(points.length - 1) * stepX} cy={h - (points[points.length - 1] / max) * h} r="3.5" fill="#00c2ff" />
    </svg>
  );
}

const tickerItems = ["ERCOT LOAD", "TX COMMERCIAL DEMAND", "NAT GAS SPOT", "PJM CAPACITY", "CAISO FORWARD", "MISO PEAK", "NYISO REAL-TIME", "ISONE DAY-AHEAD"];

function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="relative overflow-hidden border-y border-brand-grid bg-brand-deep-2/60 py-3">
      <div className="flex w-max gap-10 animate-ticker whitespace-nowrap font-mono text-xs uppercase tracking-widest text-white/60">
        {items.map((it, i) => (
          <span key={i} className="flex items-center gap-3">
            <span className="text-brand-cyan">▾</span>
            {it}
            <span className="text-brand-warn">▲</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-deep to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-deep to-transparent" />
    </div>
  );
}

export default function LiveRate() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-brand-deep text-white">
      <GridBackground />
      <div className="bg-glow-radial absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-20 sm:pt-28 lg:grid-cols-12 lg:gap-12 lg:pb-32 lg:pt-32">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-brand-cyan">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan animate-pulse-live" />
            </span>
            <span>Live grid status</span>
            <span className="text-white/30">/</span>
            <span className="text-white/40">v.audit.01</span>
          </div>

          <h1 className="mt-8 text-balance text-5xl font-black leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl xl:text-9xl">
            Your power
            <br />
            bill is
            <br />
            <span className="relative inline-block text-brand-cyan">
              bleeding
              <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-brand-cyan" aria-hidden="true">
                <path d="M2 9 C 60 2, 120 2, 180 6 S 280 10, 298 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{" "}
            cash.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">
            A live audit of your commercial electricity contract. We surface the
            rate traps, the auto-renewals, and the demand charges hiding in the
            fine print.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a href="#audit" className="group inline-flex items-center gap-3 rounded-full bg-brand-cyan px-8 py-4 text-base font-bold text-brand-deep transition hover:bg-brand-cyan-dark hover:text-white">
              Audit my bill
              <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
            </a>
            <span className="font-mono text-xs uppercase tracking-widest text-white/40">
              Free · No commitment · Reply in 24h
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl border border-brand-cyan/30 bg-brand-deep-2/80 p-6 shadow-2xl shadow-brand-cyan/10 backdrop-blur sm:p-8">
            <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-brand-cyan" />
            <span className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-brand-cyan" />
            <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-brand-cyan" />
            <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-brand-cyan" />

            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/50">
              <span>Current avg commercial rate</span>
              <span className="flex items-center gap-1.5 text-brand-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-live" />
                live
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-7xl font-black leading-none tracking-tighter text-white sm:text-8xl">
                <Counter to={12.4} decimals={1} />
              </span>
              <span className="text-3xl font-bold text-brand-cyan sm:text-4xl">¢</span>
              <span className="ml-1 text-sm font-medium text-white/50">/kWh</span>
            </div>

            <div className="mt-1 flex items-center gap-3 font-mono text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-warn/15 px-2 py-0.5 font-bold text-brand-warn">
                ▲ +18.2%
              </span>
              <span className="text-white/50">YoY · trailing 12 months</span>
            </div>

            <div className="mt-6">
              <Sparkline />
            </div>

            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-brand-grid pt-5 text-left">
              {[
                { k: "Peak", v: "14.8", u: "¢" },
                { k: "Off-peak", v: "9.1", u: "¢" },
                { k: "Demand", v: "$22", u: "/kW" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-white/40">{s.k}</dt>
                  <dd className="mt-1 tnum text-xl font-bold text-white sm:text-2xl">
                    {s.v}
                    <span className="ml-0.5 text-sm text-brand-cyan">{s.u}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-white/30">
              ⚠ Display values are placeholders. The audit uses your real bill.
            </p>
          </div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}
