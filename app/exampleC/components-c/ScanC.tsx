const auditRows = [
  { n: "01", label: "Base rate", value: "12.4 ¢/kWh", status: "high", note: "Above market floor of 9.1 ¢" },
  { n: "02", label: "Contract term", value: "36 mo", status: "ok", note: "Standard length" },
  { n: "03", label: "Auto-renewal window", value: "30 days", status: "high", note: "Closes soon" },
  { n: "04", label: "Demand charge", value: "$22/kW", status: "high", note: "Above $14/kW market avg" },
  { n: "05", label: "Capacity fee", value: "0.18 ¢/kWh", status: "mid", note: "Pass-through" },
  { n: "06", label: "Index source", value: "ERCOT", status: "ok", note: "—" },
  { n: "07", label: "Notice period", value: "60 days", status: "mid", note: "Renewal trigger" },
  { n: "08", label: "Early-exit fee", value: "$2,400", status: "high", note: "Non-trivial" },
  { n: "09", label: "Off-peak rate", value: "9.1 ¢/kWh", status: "ok", note: "—" },
  { n: "10", label: "Peak rate", value: "14.8 ¢/kWh", status: "mid", note: "—" },
  { n: "11", label: "Renewal lock-in", value: "Yes", status: "high", note: "No opt-out" },
  { n: "12", label: "PPA clause", value: "Absent", status: "ok", note: "—" },
];

const statusStyles: Record<string, string> = {
  high: "bg-ink text-paper",
  mid: "bg-yellow text-ink",
  ok: "bg-paper text-ink",
};

const statusLabel: Record<string, string> = {
  high: "■ HIGH",
  mid: "▲ MID",
  ok: "□ OK",
};

export default function ScanC() {
  return (
    <section id="scan" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="grid grid-cols-12 border-b-[3px] border-ink pb-3">
          <span className="col-span-2 font-mono text-xl font-black sm:col-span-1">03</span>
          <div className="col-span-10 sm:col-span-11">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">12-Point Audit</p>
            <h2 className="mt-1 text-balance text-3xl font-black uppercase leading-none tracking-tighter sm:text-5xl">
              The 12 things we look at
              <br />
              on every bill.
            </h2>
          </div>
        </div>

        {/* Table */}
        <div className="mt-0">
          {/* Table header */}
          <div className="hidden border-b-[3px] border-ink sm:grid sm:grid-cols-12 sm:py-3 sm:font-mono sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-widest sm:text-ink/60">
            <span className="col-span-1">№</span>
            <span className="col-span-4">Item</span>
            <span className="col-span-3">Value</span>
            <span className="col-span-2">Status</span>
            <span className="col-span-2">Note</span>
          </div>

          {auditRows.map((r, i) => (
            <div
              key={r.n}
              className={`grid grid-cols-12 items-center gap-y-1 border-b-[3px] border-ink py-4 animate-row ${i % 3 === 1 ? "bg-yellow/30" : ""}`}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <span className="col-span-2 font-mono text-lg font-black sm:col-span-1">{r.n}</span>
              <span className="col-span-10 text-base font-black uppercase tracking-tight sm:col-span-4">{r.label}</span>
              <span className="col-span-12 mt-1 font-mono text-sm sm:col-span-3 sm:mt-0 sm:text-base">{r.value}</span>
              <span className="col-span-6 mt-2 sm:col-span-2 sm:mt-0">
                <span className={`inline-block border-[3px] border-ink px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest ${statusStyles[r.status]}`}>
                  {statusLabel[r.status]}
                </span>
              </span>
              <span className="col-span-6 mt-2 font-mono text-xs text-ink/70 sm:col-span-2 sm:mt-0 sm:text-sm">{r.note}</span>
            </div>
          ))}
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-ink/40">
          ⚠ Sample data. The real audit uses your bill.
        </p>
      </div>
    </section>
  );
}
