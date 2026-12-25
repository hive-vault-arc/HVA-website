import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
      (body.kind !== "contact" && body.kind !== "newsletter")) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }
  const endpoint = body.kind === "contact" ? process.env.CONTACT_WEBHOOK_URL : process.env.NEWSLETTER_WEBHOOK_URL;
  if (!endpoint) return NextResponse.json({ error: "Delivery is not configured" }, { status: 503 });
  try {
    const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Delivery failed");
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Delivery failed" }, { status: 502 }); }
}
