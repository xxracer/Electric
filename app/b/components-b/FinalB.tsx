import CTAFormB from "./CTAFormB";

export default function FinalB() {
  return (
    <section id="audit" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-10 sm:grid-cols-12 sm:gap-12">
          <div className="sm:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-ink">
              <span className="h-2 w-2 bg-coral" />
              Final step
            </span>
            <h2 className="mt-4 text-balance text-4xl font-bold leading-[1.02] tracking-tighter sm:text-5xl lg:text-6xl">
              Send
              <br />
              the bill.
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              Drop a recent invoice or fill the form. We&apos;ll show you
              exactly where the money&apos;s going — and where it shouldn&apos;t.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-ink/80">
              {["No cost, no obligation", "Reply in 1 business day", "Reviewed by a real human", "Your data stays confidential"].map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center bg-ink text-[10px] font-bold text-lime">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-7">
            <CTAFormB />
          </div>
        </div>
      </div>
    </section>
  );
}
