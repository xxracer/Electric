"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function Counter({ to, prefix = "", suffix = "", duration = 1800 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (now: number) => {
              const t = Math.min(1, Math.max(0, (now - start) / duration));
              const eased = 1 - Math.pow(1 - t, 3);
              setValue(eased * to);
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className="tnum">
      {prefix}
      {Math.round(value).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function HeroB() {
  return (
    <section id="top" className="bg-cream pb-12 pt-12 sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Eyebrow tag */}
        <div className="mb-6 flex flex-wrap items-center gap-3 animate-bento-in" style={{ animationDelay: "50ms" }}>
          <span className="inline-flex items-center gap-2 bg-ink px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-cream">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Bill Review
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
            Model B · Bento · Bold
          </span>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {/* Cell 1: HUGE TITLE — 3 cols on desktop */}
          <div
            className="relative col-span-1 overflow-hidden bg-ink p-6 text-cream sm:col-span-2 sm:p-10 lg:col-span-3 animate-bento-in"
            style={{ animationDelay: "100ms" }}
          >
            <h1 className="text-balance text-5xl font-bold leading-[0.92] tracking-tighter sm:text-7xl lg:text-[7.5rem]">
              Stop
              <br />
              overpaying
              <br />
              <span className="text-lime">on</span>{" "}
              <span className="text-coral">power.</span>
            </h1>

            {/* Corner sticker */}
            <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
              <div className="grid h-16 w-16 -rotate-12 place-items-center bg-lime text-[10px] font-bold uppercase tracking-widest text-ink sm:h-20 sm:w-20 animate-marker">
                Free
                <br />
                Audit
              </div>
            </div>
          </div>

          {/* Cell 2: COUNTER — 1 col, lime background */}
          <div
            className="relative col-span-1 flex flex-col justify-between bg-lime p-6 text-ink sm:p-8 lg:col-span-1 animate-bento-in"
            style={{ animationDelay: "180ms" }}
          >
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
              Avg. annual savings
            </span>
            <div>
              <p className="text-5xl font-bold leading-none tracking-tighter sm:text-6xl">
                <Counter to={48200} prefix="$" />
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest">
                for a typical mid-size business
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1 bg-ink px-2 py-0.5 text-[10px] font-bold uppercase text-lime">
              ▲ +18% YoY
            </span>
          </div>

          {/* Cell 3: PHOTO with duotone treatment — full row */}
          <div
            className="relative col-span-1 aspect-[16/9] overflow-hidden sm:col-span-2 sm:aspect-[21/9] lg:col-span-2 animate-bento-in"
            style={{ animationDelay: "260ms" }}
          >
            <Image
              src="/images/hero-meeting.jpg"
              alt="Business owner in a meeting"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ filter: "grayscale(1) contrast(1.1)" }}
            />
            <div
              className="absolute inset-0 mix-blend-multiply"
              style={{ background: "linear-gradient(135deg, rgba(212,255,0,0.55), rgba(255,94,58,0.45))" }}
            />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink">
              <span className="bg-cream px-2 py-0.5">Real businesses · Real bills</span>
              <span className="bg-ink px-2 py-0.5 text-lime">Photo · 2026</span>
            </div>
          </div>

          {/* Cell 4: COPY + CTA — 2 cols */}
          <div
            className="col-span-1 flex flex-col justify-between bg-coral p-6 text-ink sm:col-span-2 sm:p-10 lg:col-span-2 animate-bento-in"
            style={{ animationDelay: "340ms" }}
          >
            <p className="text-lg leading-snug sm:text-xl">
              A personalized bill review to help your business{" "}
              <span className="bg-ink px-1.5 text-cream">avoid overpaying</span>{" "}
              and protect against rising electricity rates.
            </p>

            <a
              href="#audit"
              className="group mt-6 inline-flex w-fit items-center gap-3 bg-ink px-6 py-4 text-base font-bold text-cream transition hover:bg-lime hover:text-ink"
            >
              Get my bill reviewed
              <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
