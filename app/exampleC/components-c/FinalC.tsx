import CTAFormC from "./CTAFormC";

export default function FinalC() {
  return (
    <section id="audit" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-12 border-b-[3px] border-ink pb-3">
          <span className="col-span-2 font-mono text-xl font-black sm:col-span-1">06</span>
          <div className="col-span-10 sm:col-span-11">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">Final · Action required</p>
            <h2 className="mt-1 text-balance text-3xl font-black uppercase leading-none tracking-tighter sm:text-5xl">
              Submit
              <br />
              your bill.
            </h2>
          </div>
        </div>

        <div className="mt-10">
          <CTAFormC />
        </div>
      </div>
    </section>
  );
}
