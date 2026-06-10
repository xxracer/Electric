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

export default function CTAFormB() {
  const [data, setData] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!data.name.trim() || !data.email.trim() || !data.phone.trim()) {
      setErrorMsg("Required: name, email, phone");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMsg("Invalid email");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Failed");
      }
      setStatus("success");
      setData(initial);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-lime p-10 text-ink">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">Status · OK</p>
        <h3 className="mt-2 text-4xl font-bold tracking-tighter">We&apos;ll be in touch.</h3>
        <p className="mt-2 text-ink/80">A specialist will reach out within 1 business day.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 inline-flex items-center gap-2 bg-ink px-4 py-2 text-sm font-bold text-cream hover:bg-coral">
          ← Submit another
        </button>
      </div>
    );
  }

  const inputBase = "mt-2 block w-full border-4 border-ink bg-cream px-4 py-3 text-lg font-medium text-ink placeholder:text-ink/30 focus:bg-lime focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-2xl font-bold text-ink">Name <span className="text-coral">*</span></label>
          <input id="name" name="name" required value={data.name} onChange={update("name")} autoComplete="name" className={inputBase} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="business" className="block text-2xl font-bold text-ink">Business</label>
          <input id="business" name="business" value={data.business} onChange={update("business")} autoComplete="organization" className={inputBase} placeholder="Smith Logistics LLC" />
        </div>
        <div>
          <label htmlFor="email" className="block text-2xl font-bold text-ink">Email <span className="text-coral">*</span></label>
          <input id="email" name="email" type="email" required value={data.email} onChange={update("email")} autoComplete="email" className={inputBase} placeholder="jane@smith.com" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-2xl font-bold text-ink">Phone <span className="text-coral">*</span></label>
          <input id="phone" name="phone" type="tel" required value={data.phone} onChange={update("phone")} autoComplete="tel" className={inputBase} placeholder="+1 (555) 555-0123" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="monthlyBill" className="block text-2xl font-bold text-ink">Average monthly bill</label>
          <select id="monthlyBill" name="monthlyBill" value={data.monthlyBill} onChange={update("monthlyBill")} className={inputBase}>
            <option value="">— select range —</option>
            <option value="under-1k">&lt; $1,000 / month</option>
            <option value="1k-5k">$1,000 – $5,000 / month</option>
            <option value="5k-20k">$5,000 – $20,000 / month</option>
            <option value="20k-plus">$20,000+ / month</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-2xl font-bold text-ink">Notes <span className="text-base font-normal text-ink/50">(optional)</span></label>
          <textarea id="message" name="message" rows={3} value={data.message} onChange={update("message")} className={inputBase} placeholder="Anything else we should know…" />
        </div>
      </div>

      {errorMsg && <p role="alert" className="border-l-[6px] border-coral bg-coral/20 px-4 py-3 font-bold text-ink">{errorMsg}</p>}

      <button type="submit" disabled={status === "submitting"} className="group inline-flex w-full items-center justify-center gap-3 bg-lime py-5 text-xl font-bold uppercase tracking-tight text-ink transition hover:translate-x-1 hover:bg-coral disabled:cursor-not-allowed disabled:opacity-60">
        {status === "submitting" ? "Sending…" : "Submit for audit"}
        <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}
