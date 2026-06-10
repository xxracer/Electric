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
      setErrorMsg("Name, email, and phone are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMsg("Please enter a valid email address.");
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
        throw new Error(body.error ?? "Submission failed. Please try again.");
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
      <div className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-10 sm:p-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
          Matter Received
        </p>
        <h3 className="display-roman mt-4 text-3xl text-[var(--color-text)]">
          Thank you. We have it.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-text-soft)]">
          A member of the practice will read your submission and
          reply within one business day. Your information is held
          in confidence.
        </p>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
          Reference · WA-2026-{Math.floor(Math.random() * 9000 + 1000)}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-[var(--color-rule-strong)] bg-[var(--color-paper)] p-10 sm:p-14"
    >
      <div className="flex items-baseline justify-between border-b border-[var(--color-rule)] pb-5">
        <p className="display-roman text-xl text-[var(--color-text)]" style={{ fontVariationSettings: '"opsz" 144' }}>
          Intake Form
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-mute)]">
          Reply in 1 business day
        </p>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label="Full name" required name="name" value={data.name} onChange={update("name")} autoComplete="name" />
        <Field label="Business" name="business" value={data.business} onChange={update("business")} autoComplete="organization" />
        <Field label="Email" required type="email" name="email" value={data.email} onChange={update("email")} autoComplete="email" />
        <Field label="Phone" required type="tel" name="phone" value={data.phone} onChange={update("phone")} autoComplete="tel" />
        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className="label">
            Average monthly bill
          </label>
          <select
            id="monthlyBill"
            name="monthlyBill"
            value={data.monthlyBill}
            onChange={update("monthlyBill")}
            className="mt-3 block w-full appearance-none border-0 border-b border-[var(--color-rule-strong)] bg-transparent px-0 py-2 text-base text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none"
          >
            <option value="">Select a range</option>
            <option value="under-1k">Less than $1,000 / month</option>
            <option value="1k-5k">$1,000 – $5,000 / month</option>
            <option value="5k-20k">$5,000 – $20,000 / month</option>
            <option value="20k-plus">$20,000+ / month</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label">
            Notes (optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={data.message}
            onChange={update("message")}
            placeholder="Provider, contract end date, anything specific…"
            className="mt-3 block w-full resize-none border-0 border-b border-[var(--color-rule-strong)] bg-transparent px-0 py-2 text-base text-[var(--color-text)] placeholder:italic placeholder:text-[var(--color-text-mute)] focus:border-[var(--color-accent)] focus:outline-none"
          />
        </div>
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mt-7 border-l-2 border-[var(--color-warn)] bg-[var(--color-warn)]/10 px-4 py-2 text-sm text-[var(--color-text)]"
        >
          {errorMsg}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-rule)] pt-8">
        <p className="max-w-xs text-xs italic text-[var(--color-text-soft)]" style={{ fontVariationSettings: '"opsz" 14' }}>
          Submission constitutes neither engagement nor representation.
          We will reply with a scope letter.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center gap-2 bg-[var(--color-ink)] px-6 py-3.5 text-sm font-medium text-[var(--color-paper)] transition hover:bg-[var(--color-ink-2)] disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Submit for review"}
          <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>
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
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="ml-1 text-[var(--color-warn)]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="mt-3 block w-full border-0 border-b border-[var(--color-rule-strong)] bg-transparent px-0 py-2 text-base text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none"
      />
    </div>
  );
}
