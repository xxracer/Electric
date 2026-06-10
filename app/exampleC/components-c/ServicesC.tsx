import { copy } from "@/content/copy";

export default function ServicesC() {
  return (
    <section id="services" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-12 border-b-[3px] border-ink pb-3">
          <span className="col-span-2 font-mono text-xl font-black sm:col-span-1">04</span>
          <div className="col-span-10 sm:col-span-11">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">Four Levers</p>
            <h2 className="mt-1 text-balance text-3xl font-black uppercase leading-none tracking-tighter sm:text-5xl">
              The 4 things
              <br />
              we measure.
            </h2>
          </div>
        </div>

        <ul>
          {copy.services.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-12 items-center gap-x-6 gap-y-2 border-b-[3px] border-ink py-6 sm:py-8"
            >
              <span className="col-span-3 font-mono text-2xl font-black sm:col-span-2 sm:text-3xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="col-span-9 sm:col-span-7">
                <h3 className="text-lg font-black uppercase tracking-tight sm:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-ink/70 sm:text-base">
                  {s.description}
                </p>
                {/* Bar — just a thick rule, not animated */}
                <div className="mt-3 h-[4px] w-full bg-ink" />
              </div>
              <div className="col-span-12 sm:col-span-3 sm:text-right">
                <p className="font-mono text-lg font-black sm:text-xl">
                  {s.metric.split(" ")[0]}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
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
