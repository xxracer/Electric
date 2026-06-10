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

export default function CTAFormC() {
  const [data, setData] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [caseId] = useState(
    () => `EBA-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`
  );

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!data.name.trim() || !data.email.trim() || !data.phone.trim()) {
      setErrorMsg("ERROR · REQUIRED: NAME / EMAIL / PHONE");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMsg("ERROR · INVALID EMAIL FORMAT");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "FAILED");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? `ERROR · ${err.message.toUpperCase()}` : "ERROR · SUBMISSION FAILED");
    }
  }

  const inputBase = "mt-1 block w-full border-0 border-b-[3px] border-ink bg-paper px-0 py-2 font-mono text-lg text-ink placeholder:text-ink/30 focus:border-red focus:outline-none focus:ring-0";

  if (status === "success") {
    return (
      <div className="border-[3px] border-ink bg-yellow p-6 sm:p-8">
        <div className="grid grid-cols-12 border-b-[3px] border-ink pb-3">
          <span className="col-span-2 font-mono text-xl font-black sm:col-span-1">✓</span>
          <div className="col-span-10 sm:col-span-11">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest">RECEIPT</p>
            <h3 className="mt-1 text-2xl font-black uppercase tracking-tighter sm:text-3xl">Submission received</h3>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-12 gap-y-2 font-mono text-sm">
          <dt className="col-span-6 uppercase tracking-widest text-ink/60">Case ID</dt>
          <dd className="col-span-6 text-right font-black">{caseId}</dd>
          <dt className="col-span-6 uppercase tracking-widest text-ink/60">Status</dt>
          <dd className="col-span-6 text-right font-black">OK</dd>
          <dt className="col-span-6 uppercase tracking-widest text-ink/60">Reply by</dt>
          <dd className="col-span-6 text-right font-black">24h</dd>
        </dl>
        <button type="button" onClick={() => { setData(initial); setStatus("idle"); }} className="mt-6 inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-4 py-2 font-mono text-xs font-black uppercase tracking-widest text-paper hover:bg-paper hover:text-ink">
          ← New submission
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border-[3px] border-ink bg-paper">
      <div className="grid grid-cols-12 border-b-[3px] border-ink px-6 py-3 sm:px-8">
        <span className="col-span-2 font-mono text-xl font-black sm:col-span-1">05</span>
        <div className="col-span-10 sm:col-span-11">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">Intake form</p>
          <h2 className="mt-1 text-2xl font-black uppercase leading-none tracking-tighter sm:text-3xl">Submit your bill</h2>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-x-6 gap-y-6 px-6 py-6 sm:px-8 sm:py-8">
        <div className="col-span-12 sm:col-span-6">
          <label htmlFor="name" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-ink">01 · Name <span className="text-red">*</span></label>
          <input id="name" name="name" required value={data.name} onChange={update("name")} autoComplete="name" className={inputBase} placeholder="Jane Smith" />
        </div>
        <div className="col-span-12 sm:col-span-6">
          <label htmlFor="business" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-ink">02 · Business</label>
          <input id="business" name="business" value={data.business} onChange={update("business")} autoComplete="organization" className={inputBase} placeholder="Smith Logistics LLC" />
        </div>
        <div className="col-span-12 sm:col-span-6">
          <label htmlFor="email" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-ink">03 · Email <span className="text-red">*</span></label>
          <input id="email" name="email" type="email" required value={data.email} onChange={update("email")} autoComplete="email" className={inputBase} placeholder="jane@smith.com" />
        </div>
        <div className="col-span-12 sm:col-span-6">
          <label htmlFor="phone" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-ink">04 · Phone <span className="text-red">*</span></label>
          <input id="phone" name="phone" type="tel" required value={data.phone} onChange={update("phone")} autoComplete="tel" className={inputBase} placeholder="+1 (555) 555-0123" />
        </div>
        <div className="col-span-12 sm:col-span-6">
          <label htmlFor="monthlyBill" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-ink">05 · Avg monthly bill</label>
          <select id="monthlyBill" name="monthlyBill" value={data.monthlyBill} onChange={update("monthlyBill")} className={inputBase}>
            <option value="">— select —</option>
            <option value="under-1k">&lt; $1,000</option>
            <option value="1k-5k">$1,000 – $5,000</option>
            <option value="5k-20k">$5,000 – $20,000</option>
            <option value="20k-plus">$20,000+</option>
          </select>
        </div>
        <div className="col-span-12">
          <label htmlFor="message" className="block font-mono text-[10px] font-bold uppercase tracking-widest text-ink">06 · Notes <span className="text-ink/40">(optional)</span></label>
          <textarea id="message" name="message" rows={3} value={data.message} onChange={update("message")} className={inputBase} placeholder="Provider, contract end date, concerns…" />
        </div>
      </div>

      {errorMsg && (
        <div className="mx-6 mb-4 border-l-[6px] border-red bg-red/10 px-4 py-2 font-mono text-xs font-black uppercase sm:mx-8">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-12 items-center gap-4 border-t-[3px] border-ink px-6 py-6 sm:px-8">
        <div className="col-span-12 font-mono text-[10px] uppercase tracking-widest text-ink/60 sm:col-span-6">
          Case ID · {caseId}
        </div>
        <button type="submit" disabled={status === "submitting"} className="col-span-12 inline-flex items-center justify-center gap-3 border-[3px] border-ink bg-ink py-4 font-mono text-base font-black uppercase tracking-tight text-paper transition hover:bg-red disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-6">
          {status === "submitting" ? "Sending…" : "Submit"}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
