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
      setErrorMsg("name, email, phone required");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMsg("invalid email format");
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
        throw new Error(body.error ?? "submission failed");
      }
      setStatus("success");
      setData(initial);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "submission failed");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5 p-8 font-mono">
        <p className="text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
          $ submission.ok
        </p>
        <h3 className="mt-3 font-display text-2xl font-bold text-[var(--color-text)]">
          Brief inbound.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-soft)]">
          // Specialist notified. Reply within 1 business day. Ticket: WA-
          {Math.floor(Math.random() * 9000 + 1000)}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border border-[var(--color-border-strong)] bg-[var(--color-panel)] font-mono"
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-panel-2)] px-4 py-2.5 text-[10px] uppercase tracking-wider text-[var(--color-text-soft)]">
        <span>$ new.audit --interactive</span>
        <span>required: 3</span>
      </div>

      <div className="grid gap-x-6 gap-y-5 p-6 sm:grid-cols-2">
        <Field label="name*" name="name" value={data.name} onChange={update("name")} autoComplete="name" />
        <Field label="business" name="business" value={data.business} onChange={update("business")} autoComplete="organization" />
        <Field label="email*" type="email" name="email" value={data.email} onChange={update("email")} autoComplete="email" />
        <Field label="phone*" type="tel" name="phone" value={data.phone} onChange={update("phone")} autoComplete="tel" />
        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className="label">
            monthly_bill
          </label>
          <select
            id="monthlyBill"
            name="monthlyBill"
            value={data.monthlyBill}
            onChange={update("monthlyBill")}
            className="mt-2 block w-full appearance-none border-0 border-b border-[var(--color-border)] bg-transparent px-0 py-1.5 text-sm text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none"
          >
            <option value="">-- select range --</option>
            <option value="under-1k">&lt; $1,000 / month</option>
            <option value="1k-5k">$1,000 – $5,000 / month</option>
            <option value="5k-20k">$5,000 – $20,000 / month</option>
            <option value="20k-plus">$20,000+ / month</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label">
            notes (optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={2}
            value={data.message}
            onChange={update("message")}
            placeholder="provider, contract end, anything specific..."
            className="mt-2 block w-full resize-none border-0 border-b border-[var(--color-border)] bg-transparent px-0 py-1.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-mute)] focus:border-[var(--color-accent)] focus:outline-none"
          />
        </div>
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mx-6 mb-4 border-l-2 border-[var(--color-bad)] bg-[var(--color-bad)]/5 px-3 py-2 text-xs text-[var(--color-bad)]"
        >
          ! {errorMsg}
        </p>
      )}

      <div className="border-t border-[var(--color-border)] bg-[var(--color-panel-2)] p-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-3 bg-[var(--color-accent)] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[var(--color-bg)] transition hover:bg-[var(--color-accent-2)] disabled:opacity-60"
        >
          {status === "submitting" ? "transmitting..." : "$ run bill.audit"}
          <span aria-hidden="true">→</span>
        </button>
        <p className="mt-3 text-center text-[10px] text-[var(--color-text-mute)]">
          // encrypted in transit · no spam · no sales calls
        </p>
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
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 block w-full border-0 border-b border-[var(--color-border)] bg-transparent px-0 py-1.5 text-sm text-[var(--color-text)] focus:border-[var(--color-accent)] focus:outline-none"
      />
    </div>
  );
}
