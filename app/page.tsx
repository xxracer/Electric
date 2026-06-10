import Image from "next/image";
import Link from "next/link";
import LeadForm from "./LeadForm";

export default function Home() {
  return (
    <main className="home">
      <Nav />
      <Hero />
      <BillAnatomy />
      <Proof />
      <Method />
      <Brief />
      <Conversation />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ----------------------------------------------------------------
   NAV
   ---------------------------------------------------------------- */

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-baseline gap-2 text-[var(--color-ink)]">
          <span className="font-display text-2xl font-semibold tracking-tight">
            Watt
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-soft)]">
            Audit
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[var(--color-text-soft)] md:flex">
          <a href="#anatomy" className="transition hover:text-[var(--color-ink)]">
            The bill
          </a>
          <a href="#method" className="transition hover:text-[var(--color-ink)]">
            Method
          </a>
          <a href="#brief" className="transition hover:text-[var(--color-ink)]">
            Sample brief
          </a>
          <a href="#conversation" className="transition hover:text-[var(--color-ink)]">
            Talk to us
          </a>
        </nav>

        <a
          href="#conversation"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink)] bg-transparent px-4 py-2 text-sm font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
        >
          Request a review
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------
   HERO — editorial split, magazine-feel
   ---------------------------------------------------------------- */

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* LEFT: copy */}
        <div className="lg:col-span-7">
          <p className="eyebrow text-[var(--color-gold-deep)]">
            <span aria-hidden="true">—</span> An independent review of your commercial electricity bill
          </p>

          <h1 className="display mt-8 text-[64px] font-light text-[var(--color-ink)] sm:text-[88px] lg:text-[120px]">
            <span className="block">Stop</span>
            <span className="block">
              <span className="display-italic font-normal text-[var(--color-gold-deep)]">overpaying</span>
            </span>
            <span className="block">the power company.</span>
          </h1>

          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-[var(--color-text-soft)]">
            We read the contracts, the rate pages, and the rider clauses your
            supplier hopes you never open. Then we write a one-page brief
            telling you exactly what to do next. No sales pitch. No software
            to install.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#conversation"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-ink)] px-7 py-4 text-sm font-semibold text-[var(--color-paper)] transition hover:bg-[var(--color-gold-deep)]"
            >
              Get my bill reviewed
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#anatomy"
              className="link-gold inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)]"
            >
              See what we look at
            </a>
          </div>

          <dl className="mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-[var(--color-rule-on-paper)] pt-8">
            <div>
              <dt className="eyebrow text-[var(--color-text-soft)]">Free</dt>
              <dd className="mt-2 text-sm text-[var(--color-ink)]">
                No cost. No commitment.
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-[var(--color-text-soft)]">57 seconds</dt>
              <dd className="mt-2 text-sm text-[var(--color-ink)]">
                Short video, no fluff.
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-[var(--color-text-soft)]">1 day</dt>
              <dd className="mt-2 text-sm text-[var(--color-ink)]">
                Reply from a real person.
              </dd>
            </div>
          </dl>
        </div>

        {/* RIGHT: photo + caption */}
        <div className="relative lg:col-span-5">
          <div className="grain-photo relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-ink-2)]">
            <Image
              src="/images/hero-meeting.jpg"
              alt="A specialist sitting across from a business owner at a desk, going over a printed electricity bill."
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/40 via-transparent to-transparent" />
          </div>

          <figcaption className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-[var(--color-text-soft)]">
            <span className="numeral text-2xl font-light text-[var(--color-gold-deep)]">
              01
            </span>
            <span className="pt-1">
              A 20-minute call is usually enough. Bring a recent bill and a
              rough sense of when your contract renews. We do the rest.
            </span>
          </figcaption>
        </div>
      </div>

      {/* Issue line — magazine feel */}
      <div className="mx-auto mt-20 max-w-[1400px] border-t border-b border-[var(--color-rule-on-paper)] px-6 py-4 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
          <span>Vol. 01 — Bill Review Service</span>
          <span>For U.S. businesses spending $1k–$50k / month on power</span>
          <span>Independent. Not affiliated with any supplier.</span>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   BILL ANATOMY  — what we actually look at
   ---------------------------------------------------------------- */

function BillAnatomy() {
  const items = [
    {
      n: "01",
      title: "The headline rate.",
      body: "We pull the kWh price out of your contract and compare it to the current market. If the gap is over 15%, that is money leaving the building every month.",
    },
    {
      n: "02",
      title: "The hidden riders.",
      body: "Capacity charges, demand ratchets, transmission riders, ancillary services. Most owners sign these without reading them. We read them.",
    },
    {
      n: "03",
      title: "The renewal trap.",
      body: "Auto-renewal clauses can lock you in for 12 to 36 months past your end date. We check the date and the language.",
    },
    {
      n: "04",
      title: "The right window.",
      body: "Even when the rate looks bad, the timing of a switch matters. We tell you when to wait and when to move.",
    },
  ];

  return (
    <section id="anatomy" className="bg-[var(--color-paper-2)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-[var(--color-gold-deep)]">
              — What we look at
            </p>
            <h2 className="display mt-6 text-5xl font-light text-[var(--color-ink)] sm:text-6xl">
              Four things on every bill that cost the most.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-soft)]">
              Commercial electricity invoices are not one number. They are a
              stack of charges, riders, and contractual traps. We focus on
              the four that move real money.
            </p>
          </div>

          <ul className="lg:col-span-8">
            {items.map((it, i) => (
              <li
                key={it.n}
                className="grid grid-cols-12 gap-6 border-t border-[var(--color-rule-on-paper)] py-8 first:border-t-0"
              >
                <span className="numeral col-span-2 text-3xl font-light text-[var(--color-gold-deep)] sm:text-4xl">
                  {it.n}
                </span>
                <div className="col-span-10">
                  <h3 className="font-display text-2xl font-medium text-[var(--color-ink)] sm:text-3xl">
                    {it.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--color-text-soft)]">
                    {it.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   PROOF — pull-quote, photo, attribution
   ---------------------------------------------------------------- */

function Proof() {
  return (
    <section className="bg-[var(--color-ink)] py-24 text-[var(--color-text-on-dark)] lg:py-32 on-dark">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="relative lg:col-span-7">
          <span className="font-display text-[120px] leading-none text-[var(--color-gold)] sm:text-[180px]">
            &ldquo;
          </span>
          <blockquote className="-mt-12 max-w-[44ch] font-display text-3xl font-light leading-[1.15] text-[var(--color-text-on-dark)] sm:text-4xl lg:text-5xl">
            They flagged a renewal clause our rep never mentioned. The
            renegotiation alone paid for the review <em className="font-normal italic text-[var(--color-gold)]">eight&nbsp;times over</em> the first year.
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[var(--color-gold)] font-display text-lg font-semibold text-[var(--color-ink)]">
              MR
            </div>
            <div>
              <p className="font-medium text-[var(--color-text-on-dark)]">
                Marcus Reyes
              </p>
              <p className="text-sm text-[var(--color-text-on-dark-soft)]">
                Owner, Reyes Sheet Metal, Houston TX
              </p>
            </div>
          </figcaption>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/reviewing-bill.jpg"
              alt="Two people leaning over a printed electricity bill with a highlighter and a coffee cup."
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--color-text-on-dark-soft)]">
            A 45-minute call. A 1-page brief. No follow-up sales call.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   METHOD — magazine-style 3-step spread
   ---------------------------------------------------------------- */

function Method() {
  const steps = [
    {
      k: "Step one",
      t: "You send a bill.",
      b: "Email or upload a recent invoice. Five minutes of your time, max. We sign an NDA first if you want one.",
    },
    {
      k: "Step two",
      t: "We read the contract.",
      b: "A specialist pulls the rate, the riders, and the renewal language. We compare to the current market and your usage history.",
    },
    {
      k: "Step three",
      t: "You get a one-page brief.",
      b: "Plain English. Specific actions, with dates. If the answer is 'wait six months', we tell you that. We do not sell you a switch.",
    },
  ];

  return (
    <section id="method" className="bg-[var(--color-paper)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[var(--color-gold-deep)]">
              — The method
            </p>
            <h2 className="display mt-6 text-5xl font-light text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
              Three steps.
              <br />
              <span className="display-italic font-normal text-[var(--color-gold-deep)]">
                No software.
              </span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[var(--color-text-soft)] lg:col-span-4 lg:col-start-9 lg:text-lg">
            This is a service, not a product. You are not signing up for a
            dashboard you have to log into. You get a person on the phone
            and a page of paper at the end.
          </p>
        </div>

        <ol className="mt-20 grid gap-12 border-t border-[var(--color-rule-on-paper)] pt-12 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.k}>
              <span className="numeral block text-7xl font-light text-[var(--color-gold-deep)] lg:text-8xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="eyebrow mt-6 text-[var(--color-text-soft)]">{s.k}</p>
              <h3 className="mt-3 font-display text-3xl font-medium text-[var(--color-ink)]">
                {s.t}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-text-soft)]">
                {s.b}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   BRIEF — what you actually receive
   ---------------------------------------------------------------- */

function Brief() {
  const rows = [
    ["Current kWh rate", "What you are paying today"],
    ["Market reference", "What the same load is going for this week"],
    ["Hidden charges", "Capacity, demand, ancillary, transmission"],
    ["Renewal date", "When auto-renewal would lock you in"],
    ["Recommended action", "Wait, renegotiate, or switch — with timing"],
  ];

  return (
    <section id="brief" className="bg-[var(--color-paper-2)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[var(--color-gold-deep)]">
              — Sample brief
            </p>
            <h2 className="display mt-6 text-5xl font-light text-[var(--color-ink)] sm:text-6xl">
              One page. <br />
              <span className="display-italic font-normal text-[var(--color-gold-deep)]">No dashboard.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-soft)]">
              The brief you receive is a single page, formatted to read in
              under three minutes. It is written by a person, signed by a
              person, and never sent to your supplier.
            </p>
            <a
              href="#conversation"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)] link-gold"
            >
              Get one for your bill →
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[var(--color-paper)] p-8 shadow-[0_1px_0_rgba(0,0,0,0.04),0_24px_60px_-24px_rgba(11,31,42,0.18)] sm:p-10">
              <div className="flex items-center justify-between border-b border-[var(--color-rule-on-paper)] pb-4">
                <span className="eyebrow text-[var(--color-text-soft)]">
                  Bill Review · Sample
                </span>
                <span className="eyebrow text-[var(--color-gold-deep)]">
                  Confidential
                </span>
              </div>

              <h3 className="mt-8 font-display text-3xl font-medium text-[var(--color-ink)]">
                Acme Sheet Metal — 240,000 kWh / month
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text-soft)]">
                Reviewed by W. Aldana · Issued 12 May
              </p>

              <dl className="mt-8 divide-y divide-[var(--color-rule-on-paper)] border-t border-[var(--color-rule-on-paper)]">
                {rows.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-12 gap-4 py-4 text-sm"
                  >
                    <dt className="col-span-5 font-medium text-[var(--color-ink)]">
                      {k}
                    </dt>
                    <dd className="col-span-7 text-[var(--color-text-soft)]">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-t border-[var(--color-rule-on-paper)] pt-6">
                <p className="eyebrow text-[var(--color-gold-deep)]">
                  Recommendation
                </p>
                <p className="mt-3 font-display text-xl text-[var(--color-ink)]">
                  Renegotiate before 30 June. Market is at a 4-year low and
                  your auto-renewal triggers on 14 July. Target rate:{" "}
                  <span className="font-semibold text-[var(--color-gold-deep)]">
                    8.4¢ / kWh
                  </span>
                  .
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
   CONVERSATION — the form
   ---------------------------------------------------------------- */

function Conversation() {
  return (
    <section
      id="conversation"
      className="bg-[var(--color-paper)] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <p className="eyebrow text-[var(--color-gold-deep)]">
            — Start the conversation
          </p>
          <h2 className="display mt-6 text-5xl font-light text-[var(--color-ink)] sm:text-6xl">
            Send the bill. <br />
            <span className="display-italic font-normal text-[var(--color-gold-deep)]">
              We will take it from there.
            </span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[var(--color-text-soft)]">
            A specialist reads every submission. You will hear back within
            one business day. If we are not the right fit, we will tell
            you.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-[var(--color-text-soft)]">
            {[
              "Free. No card. No commitment.",
              "Reviewed by a real human, not a bot.",
              "We never share your data. We never sell you a switch.",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1 text-[var(--color-gold-deep)]">
                  ✦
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

/* ----------------------------------------------------------------
   FINAL CTA — pre-footer
   ---------------------------------------------------------------- */

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-20 text-[var(--color-text-on-dark)] on-dark lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <p className="eyebrow text-[var(--color-gold)]">— Closing note</p>
        <p className="display mt-6 max-w-[18ch] text-4xl font-light sm:text-5xl lg:text-6xl">
          Put an end to the uncertainty around your{" "}
          <span className="display-italic font-normal text-[var(--color-gold)]">
            electricity bill.
          </span>
        </p>
        <a
          href="#conversation"
          className="mt-10 inline-flex items-center gap-3 rounded-full border border-[var(--color-gold)] px-7 py-4 text-sm font-semibold text-[var(--color-gold)] transition hover:bg-[var(--color-gold)] hover:text-[var(--color-ink)]"
        >
          Request a review
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   FOOTER
   ---------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] pb-10 text-[var(--color-text-on-dark-soft)] on-dark">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 border-t border-[var(--color-rule)] py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl font-semibold tracking-tight text-[var(--color-text-on-dark)]">
              Watt Audit
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-text-on-dark-soft)]">
              Vol. 01
            </span>
          </Link>
          <p className="max-w-md">
            An independent review service for U.S. businesses. Not a retail
            electricity provider. Not affiliated with any utility or
            supplier.
          </p>
        </div>
        <p className="text-xs text-[var(--color-text-on-dark-soft)]">
          © {new Date().getFullYear()} Watt Audit. Reviewed by humans in
          Texas and Oregon.
        </p>
      </div>
    </footer>
  );
}
