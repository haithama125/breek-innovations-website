import { NextResponse, after } from "next/server";
import { generateAndSendReport } from "@/lib/report/generate";

export const runtime = "nodejs";
export const maxDuration = 60;

const REQUIRED_FIELDS = [
  "businessName",
  "name",
  "email",
  "phone",
  "role",
  "challenge",
] as const;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof payload.company_website === "string" && payload.company_website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  for (const field of REQUIRED_FIELDS) {
    const value = payload[field];
    if (typeof value !== "string" || value.trim().length === 0) {
      return NextResponse.json(
        { ok: false, error: `Missing field: ${field}` },
        { status: 400 },
      );
    }
  }

  const email = String(payload.email).trim();
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
  }

  const record = {
    businessName: String(payload.businessName).trim(),
    name: String(payload.name).trim(),
    email,
    phone: typeof payload.phone === "string" ? payload.phone.trim() : "",
    role: typeof payload.role === "string" ? payload.role.trim() : "",
    challenge: typeof payload.challenge === "string" ? payload.challenge.trim() : "",
    source: typeof payload.source === "string" ? payload.source : "",
    page: typeof payload.page === "string" ? payload.page : "",
    placeId: typeof payload.placeId === "string" ? payload.placeId : "",
    placeAddress: typeof payload.placeAddress === "string" ? payload.placeAddress : "",
    receivedAt: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") ?? "",
  };

  const webhook = process.env.REPORT_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error("report-request forward failed", err);
    }
  } else {
    console.log("[report-request]", record);
  }

  after(async () => {
    await generateAndSendReport({
      businessName: record.businessName,
      name: record.name,
      email: record.email,
      phone: record.phone,
      role: record.role,
      challenge: record.challenge,
      placeId: record.placeId,
    });
  });

  return NextResponse.json({ ok: true });
}
