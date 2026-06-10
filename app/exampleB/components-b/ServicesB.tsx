"use client";

import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/copy";

const cardColors = ["bg-cream text-ink", "bg-ink text-cream", "bg-lime text-ink", "bg-coral text-ink"];

export default function ServicesB() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="bg-cream-2 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              <span className="h-2 w-2 bg-ink" />
              Four levers
            </span>
            <h2 className="mt-4 text-balance text-4xl font-bold leading-[1.02] tracking-tighter sm:text-5xl lg:text-7xl">
              4 things
              <br />
              we look at.
            </h2>
          </div>
          <p className="max-w-md text-pretty text-lg text-ink/70">
            The four levers that actually move the number at the bottom of
            your invoice. Nothing else.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {copy.services.map((s, i) => (
            <article
              key={s.title}
              className={`group relative flex h-full flex-col justify-between p-6 transition hover:-rotate-1 sm:p-8 ${cardColors[i % cardColors.length]} ${visible ? "animate-bento-in" : "opacity-0"}`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-7xl font-bold leading-none tracking-tighter sm:text-8xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-right font-mono text-[10px] font-bold uppercase tracking-widest opacity-60">
                  {s.metric}
                </span>
              </div>
              <div className="mt-12">
                <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-md text-sm opacity-80 sm:text-base">{s.description}</p>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                Read more
                <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
              </div>
            </article>
          ))}
        </div>

        {/* Full-width banner */}
        <a
          href="#audit"
          className="group mt-6 flex flex-col items-start gap-4 bg-ink p-8 text-cream transition hover:bg-coral hover:text-ink sm:flex-row sm:items-center sm:justify-between sm:p-10"
        >
          <p className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            All four, in <span className="text-lime group-hover:text-cream">one</span> audit.
          </p>
          <span className="inline-flex items-center gap-3 bg-cream px-5 py-3 text-sm font-bold text-ink group-hover:bg-ink group-hover:text-cream">
            Get my review
            <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>
  );
}
