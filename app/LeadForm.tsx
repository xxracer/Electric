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
      <div
        role="status"
        className="border border-[var(--color-rule-on-paper)] bg-[var(--color-paper-2)] p-10"
      >
        <p className="eyebrow text-[var(--color-gold-deep)]">Received</p>
        <h3 className="display mt-4 text-3xl font-light text-[var(--color-ink)]">
          We have your note.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-text-soft)]">
          A specialist will read your submission and reach out within one
          business day. We never share your information with suppliers.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-[var(--color-rule-on-paper)] bg-[var(--color-paper-2)] p-8 sm:p-10"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-rule-on-paper)] pb-4">
        <p className="eyebrow text-[var(--color-text-soft)]">
          Bill review request
        </p>
        <p className="eyebrow text-[var(--color-gold-deep)]">
          Reply in 1 business day
        </p>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label="Full name" required name="name" value={data.name} onChange={update("name")} autoComplete="name" />
        <Field label="Business name" name="business" value={data.business} onChange={update("business")} autoComplete="organization" />
        <Field label="Email" required type="email" name="email" value={data.email} onChange={update("email")} autoComplete="email" />
        <Field label="Phone" required type="tel" name="phone" value={data.phone} onChange={update("phone")} autoComplete="tel" />
        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className="block text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
            Average monthly bill
          </label>
          <select
            id="monthlyBill"
            name="monthlyBill"
            value={data.monthlyBill}
            onChange={update("monthlyBill")}
            className="mt-2 block w-full appearance-none border-0 border-b border-[var(--color-rule-on-paper)] bg-transparent px-0 py-2 font-display text-xl text-[var(--color-ink)] focus:border-[var(--color-gold-deep)] focus:outline-none"
          >
            <option value="">Select a range</option>
            <option value="under-1k">Less than $1,000 / month</option>
            <option value="1k-5k">$1,000 – $5,000 / month</option>
            <option value="5k-20k">$5,000 – $20,000 / month</option>
            <option value="20k-plus">$20,000+ / month</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-text-soft)]">
            Anything we should know
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={data.message}
            onChange={update("message")}
            placeholder="Current provider, contract end date, or any concerns…"
            className="mt-2 block w-full resize-none border-0 border-b border-[var(--color-rule-on-paper)] bg-transparent px-0 py-2 text-base text-[var(--color-ink)] placeholder:text-[var(--color-text-soft)]/50 focus:border-[var(--color-gold-deep)] focus:outline-none"
          />
        </div>
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mt-6 border-l-2 border-red-700 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-10 inline-flex w-full items-center justify-center gap-3 bg-[var(--color-ink)] px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-paper)] transition hover:bg-[var(--color-gold-deep)] disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send for review"}
        <span aria-hidden="true">→</span>
      </button>

      <p className="mt-4 text-center text-xs text-[var(--color-text-soft)]">
        Encrypted in transit. We never share your information.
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
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-text-soft)]"
      >
        {label}
        {required && <span className="ml-1 text-[var(--color-gold-deep)]">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 block w-full border-0 border-b border-[var(--color-rule-on-paper)] bg-transparent px-0 py-2 text-base text-[var(--color-ink)] focus:border-[var(--color-gold-deep)] focus:outline-none"
      />
    </div>
  );
}
