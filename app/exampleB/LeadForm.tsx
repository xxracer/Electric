"use client";

import { useState } from "react";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  monthlyBill: string;
  message: string;
};

const initial: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  monthlyBill: "",
  message: "",
};

export default function LeadForm() {
  const [data, setData] = useState<FormState>(initial);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const update =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setData((d) => ({ ...d, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!data.name.trim() || !data.email.trim() || !data.phone.trim()) {
      setErrorMsg("We just need your name, email, and a phone number to call you back.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMsg("Could you double-check that email address?");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      setData(initial);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed.");
    }
  }

  if (status === "success") {
    return (
      <div className="card-soft-2 p-10">
        <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
          Got it, thank you
        </p>
        <h3 className="display mt-4 text-3xl font-light text-[var(--color-ink)]">
          We&apos;ll be in touch soon.
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-[var(--color-ink-soft)]">
          One of us will read your note and call you back within one
          business day. If you have a bill to share, we&apos;ll send
          a private link in the reply.
        </p>
        <p className="mt-8 font-display text-base italic text-[var(--color-ink-soft)]">
          — with care, the Watts &amp; Co. team
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card-soft-2 p-8 sm:p-10">
      <p className="font-display text-sm italic uppercase tracking-[0.18em] text-[var(--color-warm)]">
        Send us a bill
      </p>
      <h3 className="display mt-3 text-2xl font-light text-[var(--color-ink)]">
        Tell us a little about your business.
      </h3>
      <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
        We&apos;ll call you back. No pressure, no pitch.
      </p>

      <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <Field label="Your name" name="name" value={data.name} onChange={update("name")} autoComplete="name" required />
        <Field label="Business name" name="business" value={data.business} onChange={update("business")} autoComplete="organization" />
        <Field label="Email" type="email" name="email" value={data.email} onChange={update("email")} autoComplete="email" required />
        <Field label="Phone" type="tel" name="phone" value={data.phone} onChange={update("phone")} autoComplete="tel" required />
        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className="block text-sm font-medium text-[var(--color-ink)]">
            Average monthly bill
          </label>
          <select
            id="monthlyBill"
            name="monthlyBill"
            value={data.monthlyBill}
            onChange={update("monthlyBill")}
            className="mt-2 block w-full appearance-none rounded-md border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
          >
            <option value="">A rough range is fine…</option>
            <option value="under-1k">Less than $1,000 / month</option>
            <option value="1k-5k">$1,000 – $5,000 / month</option>
            <option value="5k-20k">$5,000 – $20,000 / month</option>
            <option value="20k-plus">$20,000+ / month</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-[var(--color-ink)]">
            Anything you want us to know?
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={data.message}
            onChange={update("message")}
            placeholder="Your current provider, when your contract ends, or anything you want us to look at…"
            className="mt-2 block w-full resize-none rounded-md border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 py-3 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-soft)]/50 focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
          />
        </div>
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--color-accent)] px-6 py-4 text-base font-medium text-[var(--color-paper)] transition hover:bg-[var(--color-accent-2)] disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send it over"}
        <span aria-hidden="true">→</span>
      </button>

      <p className="mt-4 text-center text-xs text-[var(--color-ink-soft)]">
        We read every message ourselves. Promise.
      </p>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
};

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  autoComplete,
  required,
}: FieldProps) {
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-ink)]">
        {label}
        {required && <span className="ml-1 text-[var(--color-warm)]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 block w-full rounded-md border border-[var(--color-rule)] bg-[var(--color-paper)] px-4 py-3 text-base text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
      />
    </div>
  );
}
