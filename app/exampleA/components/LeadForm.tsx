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

const initial: FormState = { name: "", business: "", email: "", phone: "", monthlyBill: "", message: "" };

export default function LeadForm() {
  const [data, setData] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!data.name.trim() || !data.email.trim() || !data.phone.trim()) {
      setErrorMsg("// required: name, email, phone");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMsg("// invalid email format");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong.");
      }
      setStatus("success");
      setData(initial);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "// submission failed");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-cyan/30 bg-brand-cyan/5 p-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-brand-cyan/40 bg-brand-cyan/15">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-brand-cyan-dark" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-brand-cyan-dark">Status · OK</p>
        <h3 className="mt-2 text-2xl font-black tracking-tight text-brand-deep">Bill received.</h3>
        <p className="mt-2 text-brand-charcoal/70">A specialist will review your submission and reach out within 1 business day.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-brand-cyan-dark underline-offset-4 hover:underline">
          ← Submit another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-brand-deep/10 bg-white p-6 shadow-xl shadow-brand-deep/5 sm:p-10">
      <div className="flex items-center justify-between border-b border-brand-deep/10 pb-4 font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/50">
        <span>// audit intake form</span>
        <span className="flex items-center gap-2 text-brand-cyan-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-live" />
          live
        </span>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label="01 · Full name" required name="name" value={data.name} onChange={update("name")} autoComplete="name" placeholder="Jane Smith" />
        <Field label="02 · Business" name="business" value={data.business} onChange={update("business")} autoComplete="organization" placeholder="Smith Logistics LLC" />
        <Field label="03 · Email" required type="email" name="email" value={data.email} onChange={update("email")} autoComplete="email" placeholder="jane@smith.com" />
        <Field label="04 · Phone" required type="tel" name="phone" value={data.phone} onChange={update("phone")} autoComplete="tel" placeholder="+1 (555) 555-0123" />

        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60">05 · Average monthly bill</label>
          <select id="monthlyBill" name="monthlyBill" value={data.monthlyBill} onChange={update("monthlyBill")} className="mt-1 block w-full appearance-none border-0 border-b-2 border-brand-deep/15 bg-transparent px-0 py-2 text-base font-medium text-brand-deep focus:border-brand-cyan focus:outline-none focus:ring-0">
            <option value="">— select range —</option>
            <option value="under-1k">&lt; $1,000 / month</option>
            <option value="1k-5k">$1,000 – $5,000 / month</option>
            <option value="5k-20k">$5,000 – $20,000 / month</option>
            <option value="20k-plus">$20,000+ / month</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60">06 · Notes <span className="text-brand-charcoal/40">(optional)</span></label>
          <textarea id="message" name="message" rows={3} value={data.message} onChange={update("message")} className="mt-1 block w-full resize-none border-0 border-b-2 border-brand-deep/15 bg-transparent px-0 py-2 text-base font-medium text-brand-deep placeholder:text-brand-charcoal/30 focus:border-brand-cyan focus:outline-none focus:ring-0" placeholder="Tell us about your current provider, contract end date, or any concerns…" />
        </div>
      </div>

      {errorMsg && <p role="alert" className="mt-6 border-l-2 border-red-500 bg-red-50 px-3 py-2 font-mono text-xs text-red-700">{errorMsg}</p>}

      <button type="submit" disabled={status === "submitting"} className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-cyan px-6 py-4 text-base font-black uppercase tracking-widest text-brand-deep shadow-md shadow-brand-cyan/20 transition hover:bg-brand-cyan-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-60">
        {status === "submitting" ? "Sending…" : "Submit for audit"}
        <span aria-hidden="true">→</span>
      </button>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-widest text-brand-charcoal/40">Encrypted in transit · No spam · No sales calls</p>
    </form>
  );
}

type FieldProps = { label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; autoComplete?: string; required?: boolean; placeholder?: string };

function Field({ label, name, value, onChange, type = "text", autoComplete, required, placeholder }: FieldProps) {
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block font-mono text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60">
        {label}{required && <span className="ml-1 text-brand-cyan-dark">*</span>}
      </label>
      <input id={id} name={name} type={type} value={value} onChange={onChange} autoComplete={autoComplete} required={required} placeholder={placeholder} className="mt-1 block w-full border-0 border-b-2 border-brand-deep/15 bg-transparent px-0 py-2 text-base font-medium text-brand-deep placeholder:text-brand-charcoal/30 focus:border-brand-cyan focus:outline-none focus:ring-0" />
    </div>
  );
}
