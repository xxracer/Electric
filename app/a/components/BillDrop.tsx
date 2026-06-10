import LeadForm from "./LeadForm";
import GridBackground from "./GridBackground";

export default function BillDrop() {
  return (
    <section id="audit" className="relative isolate overflow-hidden bg-brand-deep text-white">
      <GridBackground />
      <div className="bg-glow-radial absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="grid items-end gap-6 sm:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brand-cyan">
              <span className="h-px w-8 bg-brand-cyan" />
              Send the bill
            </span>
            <h2 className="mt-4 text-balance text-5xl font-black leading-[1.02] tracking-tighter sm:text-6xl lg:text-7xl">
              Audit
              <br />
              my bill.
            </h2>
          </div>
          <p className="text-pretty text-lg text-white/70 sm:text-xl">
            Drop a recent bill or fill the form below. We&apos;ll show you exactly where the money&apos;s going — and where it shouldn&apos;t.
          </p>
        </div>

        <div className="mt-12">
          <label htmlFor="bill-drop" className="group relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-brand-cyan/40 bg-brand-deep-2/40 px-6 py-12 text-center transition hover:border-brand-cyan hover:bg-brand-deep-2/60">
            <div className="grid h-14 w-14 place-items-center rounded-full border border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12" />
              </svg>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-brand-cyan">Drop your bill here</p>
            <p className="text-sm text-white/60">PDF, JPG, or PNG · or just fill the form below</p>
            <input id="bill-drop" type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" />
          </label>
        </div>

        <div className="mt-10">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
