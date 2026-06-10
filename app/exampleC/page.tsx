import Image from "next/image";
import Link from "next/link";
import LeadForm from "./LeadForm";

export default function Home() {
  return (
    <main className="exC paper-tex">
      <Nav />
      <Masthead />
      <Hero />
      <hr className="hair mx-auto max-w-[1200px]" />
      <Practice />
      <hr className="hair mx-auto max-w-[1200px]" />
      <Method />
      <hr className="hair mx-auto max-w-[1200px]" />
      <Brief />
      <hr className="hair mx-auto max-w-[1200px]" />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ----------------------------------------------------------------
   NAV — restrained, like a firm's site
   ---------------------------------------------------------------- */

function Nav() {
  return (
    <header className="border-b border-[var(--color-rule)] bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-8 py-5">
        <Link href="/exampleC" className="flex items-baseline gap-3 text-[var(--color-text)]">
          <span className="font-display text-2xl font-medium tracking-tight" style={{ fontVariationSettings: '"opsz" 144' }}>
            Watt &amp; Howe
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
            Energy Counsel
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-sm text-[var(--color-text-soft)] md:flex">
          <a href="#practice" className="transition hover:text-[var(--color-text)]">
            Practice
          </a>
          <a href="#method" className="transition hover:text-[var(--color-text)]">
            Method
          </a>
          <a href="#brief" className="transition hover:text-[var(--color-text)]">
            Sample brief
          </a>
          <a href="#contact" className="transition hover:text-[var(--color-text)]">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 border border-[var(--color-ink)] bg-transparent px-4 py-2 text-sm font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
        >
          Open a matter
          <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------
   MASTHEAD — small announcement line
   ---------------------------------------------------------------- */

function Masthead() {
  return (
    <div className="border-b border-[var(--color-rule)] bg-[var(--color-bg-2)]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-8 py-2 text-[11px] text-[var(--color-text-soft)]">
        <p className="font-mono uppercase tracking-[0.18em]">
          Established 2019 · Texas &amp; Oregon
        </p>
        <p className="font-mono uppercase tracking-[0.18em] text-[var(--color-text-mute)]">
          Independent · Not affiliated with any utility
        </p>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   HERO — editorial split
   ---------------------------------------------------------------- */

function Hero() {
  return (
    <section className="border-b border-[var(--color-rule)]">
      <div className="mx-auto grid max-w-[1200px] gap-16 px-8 py-24 lg:grid-cols-12 lg:gap-20 lg:py-32">
        <div className="lg:col-span-7">
          <p className="label">
            A Practice Note on Commercial Electricity Costs
            <span className="ref">i</span>
          </p>

          <h1 className="display mt-10 text-5xl text-[var(--color-text)] sm:text-6xl lg:text-7xl xl:text-[88px]">
            We read your contract
            <br />
            <span className="display-roman text-[var(--color-accent)]">line by line.</span>
          </h1>

          <p className="mt-10 max-w-[58ch] text-lg leading-relaxed text-[var(--color-text-soft)]">
            Watt &amp; Howe is a small energy practice. We audit
            commercial electricity bills, compare the rate to the live
            market in your zone, and deliver a written opinion with
            specific actions, specific dates, and specific savings
            estimates. No software. No ongoing relationship. One
            document, signed by the specialist who did the work.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 bg-[var(--color-ink)] px-6 py-3.5 text-sm font-medium tracking-wide text-[var(--color-paper)] transition hover:bg-[var(--color-ink-2)]"
            >
              Submit a bill for review
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href="#method"
              className="text-sm text-[var(--color-text-soft)] underline decoration-[var(--color-rule-strong)] decoration-1 underline-offset-4 transition hover:text-[var(--color-text)] hover:decoration-[var(--color-ink)]"
            >
              Read about the method
            </a>
          </div>

          <dl className="mt-20 grid max-w-xl grid-cols-3 gap-8 border-t border-[var(--color-rule)] pt-8">
            {[
              ["$4.2M", "recovered for clients in 2025"],
              ["23%", "average rate reduction"],
              ["1 day", "median brief turnaround"],
            ].map(([k, v], i) => (
              <div key={k}>
                <dt className="display-roman text-2xl text-[var(--color-ink)] sm:text-3xl">
                  {k}
                </dt>
                <dd className="mt-2 text-xs leading-relaxed text-[var(--color-text-soft)]">
                  <span className="ref">{["i", "ii", "iii"][i]}</span> {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/hero-meeting.jpg"
                alt="A specialist reviewing a printed commercial electricity bill with a small business owner."
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <figure className="mt-4 border-t border-[var(--color-rule)] pt-3">
            <blockquote className="display-roman text-base italic text-[var(--color-text-soft)]" style={{ fontVariationSettings: '"opsz" 24' }}>
              &ldquo;The savings were real, the brief was one page,
              and they did not try to sell us a new supplier.&rdquo;
            </blockquote>
            <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-mute)]">
              — Reyes Sheet Metal · Houston TX · reviewed 2025
            </figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   PRACTICE — what we do, in a list
   ---------------------------------------------------------------- */

function Practice() {
  const items = [
    {
      n: "I.",
      t: "Headline rate review.",
      b: "Your contracted kWh price compared to the current market in your ISO or utility zone. If the gap exceeds fifteen percent, that is money leaving the building every month, and we will say so in writing.",
    },
    {
      n: "II.",
      t: "Rider and pass-through audit.",
      b: "Capacity charges, demand ratchets, transmission riders, ancillary services, and the line items your supplier added to your invoice without explaining. We pull each one, name it, and tell you whether it belongs on your bill.",
    },
    {
      n: "III.",
      t: "Renewal and termination review.",
      b: "Auto-renewal clauses can lock you in for twelve to thirty-six months past your stated contract end date. We check the date, the language, and the notice window. If you can leave, we tell you when.",
    },
  ];

  return (
    <section id="practice" className="border-b border-[var(--color-rule)]">
      <div className="mx-auto max-w-[1200px] px-8 py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <p className="label">Scope of the Practice</p>
            <h2 className="display mt-6 text-4xl text-[var(--color-text)] sm:text-5xl">
              Three things
              <br />
              on every bill.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-[var(--color-text-soft)]">
              The findings go in a written brief, not a thirty-page
              report. If the best move is to wait, we tell you. We do
              not sell electricity, we are not paid by any supplier,
              and we will not introduce you to one.
            </p>
          </div>

          <ol className="lg:col-span-8 space-y-12">
            {items.map((it) => (
              <li key={it.n} className="grid grid-cols-12 gap-8">
                <span className="display-roman col-span-2 text-3xl text-[var(--color-accent)] sm:text-4xl">
                  {it.n}
                </span>
                <div className="col-span-10">
                  <h3 className="display-roman text-2xl text-[var(--color-text)] sm:text-3xl">
                    {it.t}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-text-soft)]">
                    {it.b}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   METHOD — how we work
   ---------------------------------------------------------------- */

function Method() {
  const steps = [
    {
      n: "01",
      t: "Send the bill.",
      b: "Email a PDF or photograph. Five minutes, no more. We will sign a mutual NDA first if you would like one. The conversation is between us and you, not us and your supplier.",
    },
    {
      n: "02",
      t: "We read it.",
      b: "A specialist pulls the rate, the riders, the renewal language, and the market reference. About twenty-four hours of work for a typical commercial account. We do not use software, we use a calculator and a phone.",
    },
    {
      n: "03",
      t: "You get the brief.",
      b: "One page. Plain English. Specific dates, specific target rates, specific dollar amounts. Signed by the specialist who did the work. Free for accounts averaging one thousand dollars a month or more.",
    },
  ];

  return (
    <section id="method" className="border-b border-[var(--color-rule)] bg-[var(--color-bg-2)]">
      <div className="mx-auto max-w-[1200px] px-8 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label">Method</p>
            <h2 className="display mt-6 text-4xl text-[var(--color-text)] sm:text-5xl">
              Three steps,
              <br />
              one business day.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-[var(--color-text-soft)]">
              The work is small in scope, careful in execution, and
              concluded quickly. We do not enroll clients in ongoing
              engagements and we do not bill by the hour. Each matter
              ends with a written opinion.
            </p>
          </div>

          <ol className="lg:col-span-7 space-y-10">
            {steps.map((s) => (
              <li key={s.n} className="border-t border-[var(--color-rule-strong)] pt-6">
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    Step {s.n}
                  </span>
                  <h3 className="display-roman text-2xl text-[var(--color-text)] sm:text-3xl">
                    {s.t}
                  </h3>
                </div>
                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--color-text-soft)]">
                  {s.b}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   BRIEF — sample of what you receive
   ---------------------------------------------------------------- */

function Brief() {
  return (
    <section id="brief" className="border-b border-[var(--color-rule)]">
      <div className="mx-auto max-w-[1200px] px-8 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label">Sample Brief</p>
            <h2 className="display mt-6 text-4xl text-[var(--color-text)] sm:text-5xl">
              One page.
              <br />
              Specific dates.
            </h2>
            <p className="mt-8 text-base leading-relaxed text-[var(--color-text-soft)]">
              Every matter concludes with a one-page written opinion.
              Below is a redacted sample from a 2024 commercial
              account. The full document, signed and dated, is yours
              to act on.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-10 sm:p-14">
              <div className="flex items-baseline justify-between border-b border-[var(--color-rule)] pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
                    Matter No.
                  </p>
                  <p className="display-roman mt-1 text-xl text-[var(--color-text)]">
                    WA-2024-0418
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
                    Date
                  </p>
                  <p className="display-roman mt-1 text-xl text-[var(--color-text)]">
                    18 April 2024
                  </p>
                </div>
              </div>

              <p className="mt-10 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Findings
              </p>

              <ul className="mt-4 space-y-5">
                <li className="grid grid-cols-12 gap-4 border-b border-[var(--color-rule)] pb-5">
                  <span className="font-mono text-xs text-[var(--color-text-mute)] sm:col-span-2">01</span>
                  <div className="sm:col-span-10">
                    <p className="display-roman text-lg text-[var(--color-text)]">
                      Headline rate 22% above market.
                    </p>
                    <p className="mt-2 text-sm text-[var(--color-text-soft)]">
                      Current contracted kWh at <span className="font-mono">$0.118</span>{" "}
                      vs. ERCOT zone average of <span className="font-mono">$0.097</span>{" "}
                      over the trailing ninety days. Estimated annual overpayment,{" "}
                      <span className="font-mono">$41,200</span>.
                    </p>
                  </div>
                </li>
                <li className="grid grid-cols-12 gap-4 border-b border-[var(--color-rule)] pb-5">
                  <span className="font-mono text-xs text-[var(--color-text-mute)] sm:col-span-2">02</span>
                  <div className="sm:col-span-10">
                    <p className="display-roman text-lg text-[var(--color-text)]">
                      Unauthorized capacity rider.
                    </p>
                    <p className="mt-2 text-sm text-[var(--color-text-soft)]">
                      A <span className="font-mono">$3.40/kW</span> capacity charge
                      appears on invoices from January 2024 forward with no corresponding
                      amendment to the supply agreement. Recoverable, estimated{" "}
                      <span className="font-mono">$11,800</span>.
                    </p>
                  </div>
                </li>
                <li className="grid grid-cols-12 gap-4">
                  <span className="font-mono text-xs text-[var(--color-text-mute)] sm:col-span-2">03</span>
                  <div className="sm:col-span-10">
                    <p className="display-roman text-lg text-[var(--color-text)]">
                      Renewal window closes 30 June 2024.
                    </p>
                    <p className="mt-2 text-sm text-[var(--color-text-soft)]">
                      A sixty-day notice is required to exit without auto-renewal
                      into a twenty-four month extension. Recommend action by{" "}
                      <span className="font-mono">15 May 2024</span>.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 border-t border-[var(--color-rule)] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
                  Opinion
                </p>
                <p className="display-roman mt-2 text-xl italic text-[var(--color-text)]" style={{ fontVariationSettings: '"opsz" 24' }}>
                  Estimated recoverable, year one:{" "}
                  <span className="font-mono not-italic text-[var(--color-accent)]">$53,000</span>.
                </p>
              </div>
            </div>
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
    <section id="contact" className="border-b border-[var(--color-rule)] bg-[var(--color-bg-2)]">
      <div className="mx-auto grid max-w-[1200px] gap-16 px-8 py-24 lg:grid-cols-12 lg:gap-20 lg:py-32">
        <div className="lg:col-span-5">
          <p className="label">Open a Matter</p>
          <h2 className="display mt-6 text-4xl text-[var(--color-text)] sm:text-5xl">
            Send the bill.
            <br />
            We will read it.
          </h2>
          <p className="mt-8 text-base leading-relaxed text-[var(--color-text-soft)]">
            A specialist reads every submission personally. You will
            hear back within one business day. Free for commercial
            accounts averaging one thousand dollars a month or more.
          </p>
          <ul className="mt-10 space-y-4 text-sm text-[var(--color-text-soft)]">
            {[
              "No cost, no card, no commitment.",
              "Reviewed by a member of the practice, not a bot.",
              "Your information stays with us. We do not share, sell, or introduce.",
            ].map((p, i) => (
              <li key={p} className="flex items-baseline gap-3">
                <span className="font-display text-base text-[var(--color-accent)]" style={{ fontVariationSettings: '"opsz" 144' }}>
                  {["i", "ii", "iii"][i]}
                </span>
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
    <footer className="bg-[var(--color-ink)] py-12 text-[var(--color-paper)]">
      <div className="mx-auto max-w-[1200px] px-8">
        <div className="grid gap-10 border-b border-[var(--color-ink-2)] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display-roman text-2xl tracking-tight" style={{ fontVariationSettings: '"opsz" 144' }}>
              Watt &amp; Howe
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
              Energy Counsel · Est. 2019
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--color-text-soft)]">
              A small independent practice serving commercial
              electricity customers in Texas and Oregon. Not
              affiliated with any utility, supplier, or retail
              electricity provider.
            </p>
          </div>
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
              Office
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-soft)]">
              412 Austin Avenue
              <br />
              Waco, Texas 76701
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
              Contact
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-soft)]">
              matters@watthowe.energy
              <br />
              (254) 555-0184
            </p>
          </div>
        </div>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
          © {new Date().getFullYear()} Watt &amp; Howe, PLLC · Waco TX · Portland OR
        </p>
      </div>
    </footer>
  );
}
