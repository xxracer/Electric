import { NextResponse } from "next/server";

type Lead = {
  name?: string;
  business?: string;
  email?: string;
  phone?: string;
  monthlyBill?: string;
  message?: string;
};

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = (await req.json()) as Lead;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const errors: string[] = [];
  if (!body.name?.trim()) errors.push("name");
  if (!body.email?.trim()) errors.push("email");
  if (!body.phone?.trim()) errors.push("phone");

  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    errors.push("email-format");
  }

  if (errors.length) {
    return NextResponse.json(
      {
        error: "Missing or invalid required fields.",
        fields: errors,
      },
      { status: 400 }
    );
  }

  // --- Placeholder side effects ---
  // In production, wire this to your CRM / email service of choice:
  //   - Resend: resend.emails.send(...)
  //   - SendGrid: sgMail.send(...)
  //   - HubSpot: hubspotClient.crm.contacts.basicApi.create(...)
  // For now we just log to the server console so you can see submissions locally.
  console.log("[lead] new submission", {
    name: body.name,
    business: body.business,
    email: body.email,
    phone: body.phone,
    monthlyBill: body.monthlyBill,
    message: body.message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
