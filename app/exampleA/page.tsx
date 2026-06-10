import Image from "next/image";
import Link from "next/link";
import LeadForm from "./LeadForm";

export default function Home() {
  return (
    <main className="exA">
      <Nav />
      <Hero />
      <LiveRate />
      <BillScan />
      <Savings />
      <Process />
      <Brief />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ----------------------------------------------------------------
   NAV — minimal data terminal feel
   ---------------------------------------------------------------- */

function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3.5">
        <Link href="/exampleA" className="flex items-center gap-2 text-[var(--color-text)]">
          <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)]">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
            </svg>
          </span>
          <span className="font-mono text-sm font-bold tracking-tight">
            watt.audit
          </span>
          <span className="label ml-1">v1.0</span>
        </Link>

        <nav className="hidden items-center gap-7 font-mono text-xs text-[var(--color-text-soft)] md:flex">
          <a href="#rate" className="transition hover:text-[var(--color-text)]">
            rate.now
          </a>
          <a href="#scan" className="transition hover:text-[var(--color-text)]">
            bill.scan
          </a>
          <a href="#savings" className="transition hover:text-[var(--color-text)]">
            savings.calc
          </a>
          <a href="#brief" className="transition hover:text-[var(--color-text)]">
            sample.brief
          </a>
        </nav>

        <a
          href="#conversation"
          className="inline-flex items-center gap-2 bg-[var(--color-accent)] px-4 py-2 font-mono text-xs font-bold text-[var(--color-bg)] transition hover:bg-[var(--color-accent-2)]"
        >
          start.audit
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------
   HERO — split screen: copy + terminal/dashboard
   ---------------------------------------------------------------- */

function Hero() {
  return (
    <section className="relative border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pb-24 pt-16 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:pb-32 lg:pt-20">
        {/* LEFT: copy */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)] live-dot" />
              <span className="absolute inset-0 inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)] pulse-soft" />
            </span>
            <span className="text-[var(--color-accent)]">system.live</span>
            <span className="text-[var(--color-text-mute)]">·</span>
            <span className="text-[var(--color-text-soft)]">
              watching 1,247 active contracts
            </span>
          </div>

          <h1 className="mt-10 font-display text-5xl font-medium leading-[0.95] text-[var(--color-text)] sm:text-6xl lg:text-[88px]">
            Your supplier is
            <br />
            <span className="text-[var(--color-accent)]">overcharging</span>
            <br />
            your business.
          </h1>

          <p className="mt-8 max-w-[60ch] text-base leading-relaxed text-[var(--color-text-soft)] sm:text-lg">
            We monitor 1,247 active commercial electricity contracts. We
            compare your rate to the live market. We flag the gap, the
            riders, and the renewal trap. Then we send you a one-page
            brief. No software. No commitment.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#conversation"
              className="group inline-flex items-center gap-3 bg-[var(--color-accent)] px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider text-[var(--color-bg)] transition hover:bg-[var(--color-accent-2)]"
            >
              <span>Run my bill.audit</span>
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#rate"
              className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-panel)] px-5 py-4 font-mono text-xs uppercase tracking-wider text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
            >
              See live rate →
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-[var(--color-border)] pt-8 font-mono">
            {[
              ["1,247", "contracts watched"],
              ["$4.2M", "saved in 2026"],
              ["23%", "avg. rate reduction"],
            ].map(([k, v]) => (
              <div
                key={v}
                className="bg-[var(--color-panel)] px-5 py-5"
              >
                <p className="text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
                  {k}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
                  {v}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: live dashboard */}
        <div className="lg:col-span-5">
          <div className="border border-[var(--color-border-strong)] bg-[var(--color-panel)]">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-panel-2)] px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                <span>dashboard.live</span>
              </div>
              <span>TX · 14:23:08</span>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <p className="label">Your rate</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold text-[var(--color-bad)]">
                    11.4¢
                  </span>
                  <span className="font-mono text-sm text-[var(--color-text-soft)]">
                    /kWh
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[var(--color-text-soft)]">
                  30% above your zone average
                </p>
              </div>

              <div className="border-t border-[var(--color-border)] pt-5">
                <p className="label">Market reference (ERCOT, last 30d)</p>
                <svg
                  viewBox="0 0 300 80"
                  className="mt-3 h-20 w-full"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,55 L20,50 L40,52 L60,42 L80,38 L100,46 L120,40 L140,32 L160,38 L180,30 L200,22 L220,28 L240,18 L260,24 L280,15 L300,12 L300,80 L0,80 Z"
                    fill="url(#grad)"
                  />
                  <path
                    className="draw-line"
                    d="M0,55 L20,50 L40,52 L60,42 L80,38 L100,46 L120,40 L140,32 L160,38 L180,30 L200,22 L220,28 L240,18 L260,24 L280,15 L300,12"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[var(--color-text-soft)]">
                  <span>30d ago · 9.2¢</span>
                  <span className="text-[var(--color-accent)]">today · 7.8¢</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[var(--color-border)] pt-5">
                <div>
                  <p className="label">Gap</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[var(--color-bad)]">
                    +3.6¢
                  </p>
                </div>
                <div>
                  <p className="label">Est. annual cost</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[var(--color-text)]">
                    $32,832
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 p-3 font-mono text-[11px] leading-relaxed text-[var(--color-text-soft)]">
                <span className="text-[var(--color-accent)]">ALERT:</span> Contract
                auto-renews in 47 days. Current market favors a 24-month fixed.
              </div>
            </div>
          </div>

          <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-mute)]">
            Sample data · dashboard preview
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   LIVE RATE — full-width strip
   ---------------------------------------------------------------- */

function LiveRate() {
  return (
    <section
      id="rate"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg-2)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-10 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs font-bold">
              01
            </span>
            <h2 className="font-display text-xl font-bold text-[var(--color-text)]">
              rate.feed
            </h2>
            <span className="font-mono text-[10px] text-[var(--color-text-soft)]">
              · ERCOT · PJM · CAISO · MISO
            </span>
          </div>
          <span className="font-mono text-[10px] text-[var(--color-text-soft)]">
            Updated 14:23:08 CST
          </span>
        </div>

        <div className="mt-6 grid gap-px border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-4 font-mono">
          {[
            { iso: "ERCOT", price: "7.8¢", delta: "-0.4¢", dir: "down", zone: "Houston, TX" },
            { iso: "PJM", price: "9.1¢", delta: "+0.2¢", dir: "up", zone: "Mid-Atlantic" },
            { iso: "CAISO", price: "12.4¢", delta: "-1.1¢", dir: "down", zone: "California" },
            { iso: "MISO", price: "8.3¢", delta: "+0.1¢", dir: "up", zone: "Midwest" },
          ].map((r) => (
            <div key={r.iso} className="bg-[var(--color-panel)] p-5">
              <div className="flex items-baseline justify-between">
                <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
                  {r.iso}
                </p>
                <span
                  className={
                    "text-[10px] font-bold " +
                    (r.dir === "down"
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-warn)]")
                  }
                >
                  {r.delta}
                </span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold text-[var(--color-text)]">
                {r.price}
                <span className="ml-1 text-sm font-normal text-[var(--color-text-soft)]">
                  /kWh
                </span>
              </p>
              <p className="mt-2 text-[10px] text-[var(--color-text-soft)]">
                {r.zone}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 font-mono text-[10px] text-[var(--color-text-mute)]">
          // We track the same indices your supplier watches. If the gap
          between your rate and these widens, the audit pays for itself.
        </p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   BILL SCAN — what we look at (terminal-style checklist)
   ---------------------------------------------------------------- */

function BillScan() {
  const items = [
    { ok: true, k: "Headline kWh rate", v: "11.4¢ vs market 7.8¢ → gap 3.6¢" },
    { ok: false, k: "Capacity charge", v: "Rate locked at summer peak · $4,200/mo overpay" },
    { ok: true, k: "Demand ratchet", v: "Within 90% of summer peak · OK" },
    { ok: false, k: "Auto-renewal clause", v: "Triggers in 47 days · 24-month extension" },
    { ok: true, k: "Transmission rider", v: "Within market range · OK" },
    { ok: false, k: "Ancillary services", v: "Bundled at non-commodity markup · request unbundled" },
  ];

  return (
    <section
      id="scan"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs font-bold">
                02
              </span>
              <h2 className="font-display text-xl font-bold text-[var(--color-text)]">
                bill.scan
              </h2>
            </div>
            <h3 className="mt-6 font-display text-4xl font-medium leading-tight text-[var(--color-text)] sm:text-5xl">
              Six checks.
              <br />
              <span className="text-[var(--color-accent)]">Three flags.</span>
            </h3>
            <p className="mt-6 font-mono text-sm leading-relaxed text-[var(--color-text-soft)]">
              This is what a real audit looks like. Every line on your bill
              is run against the same checks. Findings are returned in your
              brief, not a 30-page report.
            </p>
            <a
              href="#conversation"
              className="mt-8 inline-flex items-center gap-2 border border-[var(--color-accent)] bg-transparent px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] transition hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)]"
            >
              Run this on my bill →
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-[var(--color-border-strong)] bg-[var(--color-panel)] font-mono">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-panel-2)] px-4 py-2.5 text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
                <span>$ bill.audit --customer acme-steel</span>
                <span>checks: 6 / 6</span>
              </div>
              <ul>
                {items.map((it, i) => (
                  <li
                    key={it.k}
                    className={
                      "grid grid-cols-12 items-center gap-3 border-t border-[var(--color-border)] px-4 py-3 text-sm " +
                      (i === 0 ? "border-t-0" : "")
                    }
                  >
                    <span className="col-span-1 text-center">
                      {it.ok ? (
                        <span className="text-[var(--color-accent)]">[OK]</span>
                      ) : (
                        <span className="text-[var(--color-bad)]">[FLG]</span>
                      )}
                    </span>
                    <span className="col-span-4 text-[var(--color-text)]">
                      {it.k}
                    </span>
                    <span className="col-span-7 text-[var(--color-text-soft)]">
                      {it.v}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-[var(--color-accent)]/40 bg-[var(--color-accent)]/5 px-4 py-3 text-[11px] text-[var(--color-text-soft)]">
                <span className="text-[var(--color-accent)]">→</span> 3 of 6 checks
                flagged. Estimated recoverable:{" "}
                <span className="text-[var(--color-accent)]">
                  $32,832 / year
                </span>
                . Brief delivered in 1 business day.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SAVINGS CALCULATOR — live calc with sliders? Just static for now
   ---------------------------------------------------------------- */

function Savings() {
  return (
    <section
      id="savings"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg-2)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs font-bold">
                03
              </span>
              <h2 className="font-display text-xl font-bold text-[var(--color-text)]">
                savings.calc
              </h2>
            </div>
            <h3 className="mt-6 font-display text-4xl font-medium leading-tight text-[var(--color-text)] sm:text-5xl">
              What is your bill
              <br />
              actually worth?
            </h3>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-soft)] sm:text-lg">
              Two numbers determine almost everything: your monthly kWh
              and the market rate in your zone. The rest is contractual
              and negotiable.
            </p>
          </div>

          <div className="lg:col-span-7">
            <table className="w-full border-collapse font-mono">
              <thead>
                <tr className="text-left text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
                  <th className="border-b border-[var(--color-border)] py-3 font-normal">
                    Monthly kWh
                  </th>
                  <th className="border-b border-[var(--color-border)] py-3 font-normal">
                    At 11.4¢ (avg)
                  </th>
                  <th className="border-b border-[var(--color-border)] py-3 font-normal">
                    At 7.8¢ (market)
                  </th>
                  <th className="border-b border-[var(--color-border)] py-3 font-normal text-right text-[var(--color-accent)]">
                    You save
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ["10,000", "$1,140", "$780", "$360"],
                  ["50,000", "$5,700", "$3,900", "$1,800"],
                  ["100,000", "$11,400", "$7,800", "$3,600"],
                  ["240,000", "$27,360", "$18,720", "$8,640"],
                  ["500,000", "$57,000", "$39,000", "$18,000"],
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-[var(--color-border)] text-[var(--color-text)]"
                  >
                    <td className="py-3">{row[0]}</td>
                    <td className="py-3 text-[var(--color-text-soft)]">
                      {row[1]}
                    </td>
                    <td className="py-3 text-[var(--color-text-soft)]">
                      {row[2]}
                    </td>
                    <td className="py-3 text-right font-bold text-[var(--color-accent)]">
                      {row[3]} / mo
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 font-mono text-[10px] text-[var(--color-text-mute)]">
              // Actual savings vary by zone, usage shape, and contract
              terms. The brief includes a number specific to your bill.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   PROCESS — terminal style numbered
   ---------------------------------------------------------------- */

function Process() {
  const steps = [
    ["01", "submit.bill", "Email a PDF or photo. Five minutes, max."],
    ["02", "analyze", "Specialist pulls rate, riders, renewal, market."],
    ["03", "deliver", "One-page brief. Specific. Actionable. In 1 day."],
  ];

  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs font-bold">
            04
          </span>
          <h2 className="font-display text-xl font-bold text-[var(--color-text)]">
            process
          </h2>
        </div>
        <h3 className="mt-6 max-w-2xl text-3xl font-medium leading-tight text-[var(--color-text)] sm:text-4xl">
          Three steps. No software to log into. No dashboard to learn.
        </h3>

        <div className="mt-12 grid gap-px border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-3 font-mono">
          {steps.map(([n, k, b]) => (
            <div key={n} className="bg-[var(--color-panel)] p-8">
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
                step {n}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-[var(--color-accent)]">
                $ {k}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-soft)]">
                {b}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SAMPLE BRIEF — terminal block
   ---------------------------------------------------------------- */

function Brief() {
  return (
    <section
      id="brief"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg-2)]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs font-bold">
                05
              </span>
              <h2 className="font-display text-xl font-bold text-[var(--color-text)]">
                sample.brief
              </h2>
            </div>
            <h3 className="mt-6 font-display text-3xl font-medium leading-tight text-[var(--color-text)] sm:text-4xl">
              What you receive, exactly.
            </h3>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-soft)] sm:text-lg">
              One page. Plain text. Signed by a specialist. You can act on
              it the same day, or sit on it. Either way, you have a
              reference number for your next call with your supplier.
            </p>
          </div>

          <div className="lg:col-span-7">
            <pre className="overflow-x-auto border border-[var(--color-border-strong)] bg-[var(--color-panel)] p-6 font-mono text-[12px] leading-relaxed text-[var(--color-text)]">
{`$ cat brief--acme-steel-2026-05-12.txt

CUSTOMER          Acme Steel — 240,000 kWh/mo
REVIEWED BY       W. Aldana, Senior Specialist
ISSUED            2026-05-12 14:23:08 CST
STATUS            Review complete · 3 findings

────────────────────────────────────────────────
1. HEADLINE RATE
   Yours         11.4¢ / kWh
   Market        7.8¢  / kWh
   Gap           3.6¢  (30% above market)

2. RENEWAL CLAUSE
   Auto-renews   2026-07-14
   Lock-in       24 months at 11.4¢ + CPI escalator
   Action        Renegotiate before 2026-06-30

3. ESTIMATED RECOVERABLE
   $32,832 / year
   8.4¢ / kWh target with 24-month fixed term
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   FINAL CTA + FORM
   ---------------------------------------------------------------- */

function FinalCTA() {
  return (
    <section
      id="conversation"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg)]"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-24 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-32">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)] font-mono text-xs font-bold">
              06
            </span>
            <h2 className="font-display text-xl font-bold text-[var(--color-text)]">
              submit.bill
            </h2>
          </div>
          <h3 className="mt-6 text-3xl font-medium leading-tight text-[var(--color-text)] sm:text-4xl">
            Send a bill.
            <br />
            Get a brief.
          </h3>
          <p className="mt-6 text-base leading-relaxed text-[var(--color-text-soft)] sm:text-lg">
            A real specialist reads every submission. You will hear back
            within one business day. No automated sales sequence.
          </p>
          <ul className="mt-8 space-y-3 font-mono text-xs text-[var(--color-text-soft)]">
            {[
              "Free. No card. No commitment.",
              "Reviewed by a real human, not a bot.",
              "We never share your data. Never.",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="text-[var(--color-accent)]">→</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--color-bg-2)] font-mono text-xs text-[var(--color-text-soft)]">
      <div className="mx-auto max-w-[1400px] px-6 py-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div className="flex items-center gap-2">
            <span className="grid h-5 w-5 place-items-center bg-[var(--color-accent)] text-[var(--color-bg)]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
                <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
              </svg>
            </span>
            <span className="font-bold text-[var(--color-text)]">watt.audit</span>
            <span>v1.0.4</span>
          </div>
          <p>Independent. Not affiliated with any utility or supplier.</p>
        </div>
        <p className="mt-4 text-[10px] text-[var(--color-text-mute)]">
          © {new Date().getFullYear()} watt.audit. Reviewed by humans in
          Texas and Oregon.
        </p>
      </div>
    </footer>
  );
}
