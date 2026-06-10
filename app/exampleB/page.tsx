import Image from "next/image";
import Link from "next/link";
import LeadForm from "./LeadForm";

export default function Home() {
  return (
    <main className="exB">
      <Nav />
      <Hero />
      <About />
      <Specialists />
      <HowItWorks />
      <Story />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ----------------------------------------------------------------
   NAV — handwritten feel
   ---------------------------------------------------------------- */

function Nav() {
  return (
    <header className="bg-[var(--color-bg)]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/exampleB" className="flex items-center gap-2 text-[var(--color-ink)]">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-paper)]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
              <path d="M12 21s-7-4.5-7-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-7 11-7 11h-4z" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-display text-2xl font-semibold tracking-tight">
            Watts &amp; Co.
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[var(--color-ink-soft)] md:flex">
          <a href="#about" className="transition hover:text-[var(--color-ink)]">
            Who we are
          </a>
          <a href="#how" className="transition hover:text-text-[var(--color-ink)]">
            How it works
          </a>
          <a href="#story" className="transition hover:text-[var(--color-ink)]">
            Client stories
          </a>
          <a href="#talk" className="transition hover:text-[var(--color-ink)]">
            Talk to us
          </a>
        </nav>

        <a
          href="#talk"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ink)] bg-[var(--color-ink)] px-5 py-2.5 text-sm font-medium text-[var(--color-paper)] transition hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)]"
        >
          Send us a bill
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}

/* ----------------------------------------------------------------
   HERO — big photo of a person, soft headline, hand-underline
   ---------------------------------------------------------------- */

function Hero() {
  return (
    <section className="bg-[var(--color-bg)]">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-20 lg:px-10 lg:pt-16 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-display text-base italic text-[var(--color-warm)]">
              Hello. We&apos;re glad you found us.
            </p>
            <h1 className="display mt-6 text-5xl font-light text-[var(--color-ink)] sm:text-6xl lg:text-[88px]">
              We help small businesses
              <br />
              <span className="hand-underline font-normal italic text-[var(--color-accent)]">
                stop overpaying
              </span>
              <br />
              on their power bill.
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-[var(--color-ink-soft)]">
              We&apos;re a small team of energy specialists based in Texas
              and Oregon. We read your contract line by line, flag what
              your supplier won&apos;t tell you, and call you on a Tuesday
              afternoon to walk through it.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#talk"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-accent)] px-7 py-4 text-base font-medium text-[var(--color-paper)] transition hover:bg-[var(--color-accent-2)]"
              >
                Send us your bill
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-paper)] px-6 py-4 text-base font-medium text-[var(--color-ink)] transition hover:border-[var(--color-ink)]"
              >
                How the call works
              </a>
            </div>
            <p className="mt-8 font-display text-sm italic text-[var(--color-ink-soft)]">
              No sales pitch. No software. No auto-renewing contracts with us.
            </p>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-tl-[80px] rounded-br-[80px] soft-in photo-warm">
              <Image
                src="/images/helping-client.jpg"
                alt="A specialist sitting with a small business owner at a wooden table, going over a printed bill together."
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 max-w-[240px] rounded-2xl bg-[var(--color-paper)] p-4 shadow-[0_24px_60px_-20px_rgba(26,43,34,0.25)]">
              <p className="font-display text-2xl font-semibold text-[var(--color-accent)]">
                $18,420
              </p>
              <p className="mt-1 text-xs text-[var(--color-ink-soft)]">
                saved in the first year for one of our clients in Waco, TX.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   ABOUT — what we actually do, in plain language
   ---------------------------------------------------------------- */

function About() {
  return (
    <section id="about" className="bg-[var(--color-paper)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
              About us
            </p>
            <h2 className="display mt-4 text-4xl font-light text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
              We do one thing,
              <br />
              and we do it well.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-[var(--color-ink-soft)]">
              We review commercial electricity contracts. Not gas, not
              water, not solar quotes. Just electricity. The reason most
              small businesses overpay on power is the same reason most
              people overpay on car insurance: they never had someone
              read the fine print and explain it in plain English.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              That is what we do. We read the bill, the contract, the
              riders, and the renewal language. Then we get on the
              phone with you and walk through what we found. Sometimes
              the answer is to switch. Sometimes the answer is to
              wait. We will tell you either way, because we do not
              sell electricity.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              We are not a software platform. We are not an AI. We are
              three people in two cities who know this corner of the
              market very well.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SPECIALISTS — who you will talk to (real-feel)
   ---------------------------------------------------------------- */

function Specialists() {
  const people = [
    {
      n: "Wendy Aldana",
      r: "Senior Specialist · 11 years in commercial energy",
      img: "/images/helping-client.jpg",
      blurb:
        "Wendy used to sit on the supplier side. She knows which contract clauses they hope you skip.",
    },
    {
      n: "Tomás Reyes",
      r: "Pricing Analyst · 7 years",
      img: "/images/reviewing-bill.jpg",
      blurb:
        "Tomás watches the daily market. He is the one who knows when to wait and when to move.",
    },
    {
      n: "June Park",
      r: "Client Lead · 5 years",
      img: "/images/booth-meeting.jpg",
      blurb:
        "June is your point of contact. She answers the phone, replies to your emails, and keeps the brief moving.",
    },
  ];

  return (
    <section className="bg-[var(--color-bg-2)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
            The team
          </p>
          <h2 className="display mt-4 text-4xl font-light text-[var(--color-ink)] sm:text-5xl">
            You will talk to one of us.
          </h2>
          <p className="mt-5 text-lg text-[var(--color-ink-soft)]">
            We are a small team on purpose. No offshore call centers. No
            chat bots. Three people, two time zones.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((p) => (
            <article key={p.n} className="card-soft overflow-hidden">
              <div className="relative aspect-[4/5] w-full photo-warm">
                <Image
                  src={p.img}
                  alt={p.n}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                  {p.n}
                </h3>
                <p className="mt-1 text-sm italic text-[var(--color-warm)]">
                  {p.r}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                  {p.blurb}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   HOW IT WORKS — friendly, photo-driven steps
   ---------------------------------------------------------------- */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Send us the bill.",
      b: "A PDF, a photo, or a paper copy mailed to our office in Waco. We sign a confidentiality agreement first if you would like.",
    },
    {
      n: "02",
      t: "We read the contract.",
      b: "Within 24 hours, a specialist has the rate, the riders, the renewal date, and a comparison to your zone's market. We call you to walk through it.",
    },
    {
      n: "03",
      t: "You get a one-page brief.",
      b: "Plain English. Specific dates. If the best move is to wait, we say so. If it is to switch, we tell you who, when, and at what rate.",
    },
  ];

  return (
    <section id="how" className="bg-[var(--color-bg)] py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
              How the call works
            </p>
            <h2 className="display mt-4 text-4xl font-light text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
              A 30-minute call.
              <br />
              One page of paper.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              That is the entire service. We have done this for bakeries,
              sheet metal shops, restaurants, dental offices, and a
              regional trucking company. Every business runs on power.
              Very few know if they are paying the right rate.
            </p>
            <div className="mt-8 relative aspect-[4/3] w-full overflow-hidden rounded-tr-[60px] rounded-bl-[60px] photo-warm">
              <Image
                src="/images/reviewing-bill.jpg"
                alt="Two people leaning over a printed electricity bill, with a highlighter and notes in the margin."
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <ol className="lg:col-span-7 space-y-8">
            {steps.map((s) => (
              <li key={s.n} className="card-soft flex flex-col gap-5 p-8 sm:flex-row sm:items-start">
                <span className="font-display text-5xl font-light text-[var(--color-warm)] sm:text-6xl">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-[var(--color-ink)] sm:text-3xl">
                    {s.t}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)]">
                    {s.b}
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
   STORY — long-form client story, magazine spread
   ---------------------------------------------------------------- */

function Story() {
  return (
    <section
      id="story"
      className="bg-[var(--color-paper)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
              A client story
            </p>
            <h2 className="display mt-4 text-4xl font-light text-[var(--color-ink)] sm:text-5xl">
              How a bakery in
              <br />
              Waco, Texas
              <br />
              <span className="hand-underline font-normal italic text-[var(--color-accent)]">
                cut $9,200
              </span>
              <br />
              from a single bill.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-ink-soft)]">
              Ana runs the kind of bakery that opens at 4 a.m. Her
              ovens run on timers, her walk-ins run on power, and her
              bill had crept up over three years without her noticing.
              We caught it on a Tuesday in March. The savings are now
              permanent.
            </p>
            <p className="mt-4 font-display text-base italic text-[var(--color-warm)]">
              — Ana M., owner of Casa de Pan, Waco TX
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-tl-[60px] rounded-br-[60px] photo-warm">
              <Image
                src="/images/booth-meeting.jpg"
                alt="A small business owner at a community booth, talking with a specialist."
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[var(--color-rule-soft)] pt-8">
              {[
                ["Before", "$11.4¢", "/ kWh"],
                ["After", "$8.2¢", "/ kWh"],
                ["Saved", "$9,200", "year one"],
              ].map(([k, v, u], i) => (
                <div
                  key={k}
                  className={
                    "border-t-2 pt-4 " +
                    (i === 2
                      ? "border-[var(--color-warm)]"
                      : "border-[var(--color-rule)]")
                  }
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-soft)]">
                    {k}
                  </p>
                  <p className="mt-2 font-display text-3xl font-medium text-[var(--color-ink)] sm:text-4xl">
                    {v}
                  </p>
                  <p className="text-xs text-[var(--color-ink-soft)]">{u}</p>
                </div>
              ))}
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
    <section
      id="talk"
      className="bg-[var(--color-bg-2)] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
            Send us a bill
          </p>
          <h2 className="display mt-4 text-4xl font-light text-[var(--color-ink)] sm:text-5xl">
            Let&apos;s read it together.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-ink-soft)]">
            One of us will personally read your submission and call you
            back within one business day. No automated sequence. No
            sales pitch.
          </p>
          <ul className="mt-8 space-y-3 text-base text-[var(--color-ink-soft)]">
            {[
              "Free. We mean that.",
              "Reviewed by a real person, not a bot.",
              "Your information never leaves our office.",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1 text-[var(--color-warm)]">
                  ✿
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-10 font-display text-base italic text-[var(--color-ink-soft)]">
            — The team at Watts &amp; Co.
          </p>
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
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-paper)]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                <path d="M12 21s-7-4.5-7-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-7 11-7 11h-4z" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-display text-xl font-semibold">
              Watts &amp; Co.
            </span>
          </div>
          <p className="max-w-md text-sm text-[var(--color-paper)]/70">
            Independent energy specialists. Not affiliated with any
            utility, supplier, or retail electricity provider. We do not
            sell electricity.
          </p>
        </div>
        <p className="mt-8 text-xs text-[var(--color-paper)]/50">
          © {new Date().getFullYear()} Watts &amp; Co. — Waco, Texas and
          Portland, Oregon.
        </p>
      </div>
    </footer>
  );
}
