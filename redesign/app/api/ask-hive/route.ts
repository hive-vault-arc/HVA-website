import { hiveContext } from "@/site/hive-assistant";

// Keep a small per-instance limit on paid requests. Production deployments can
// replace this with their shared rate limiter.
const requests = new Map<string, { count: number; reset: number }>();

export async function POST(request: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({ available: false });
  if (Number(request.headers.get("content-length") || 0) > 12000)
    return Response.json({ error: "Request too large" }, { status: 413 });
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  if (requests.size > 1000) for (const [ip, entry] of requests) if (entry.reset < now) requests.delete(ip);
  const limit = requests.get(address);
  if (limit && limit.reset > now && limit.count >= 20)
    return Response.json({ error: "Too many requests" }, { status: 429 });
  requests.set(address, limit && limit.reset > now ? { ...limit, count: limit.count + 1 } : { count: 1, reset: now + 60000 });
  let body: { messages?: unknown; locale?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
  if (!body || !Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 8 ||
      !body.messages.every(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.length > 0 && m.content.length <= 1000) ||
      body.messages.at(-1).role !== "user") return Response.json({ error: "Invalid messages" }, { status: 400 });
  const language = body.locale === "fr" ? "French" : body.locale === "ar" ? "Arabic" : "English";
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4.1-mini", store: false, max_output_tokens: 350,
        instructions: `You are Ask Hive, the H.V.A website assistant. Reply in ${language}, concisely. Use only the following company facts for claims about H.V.A. If unsure, direct visitors to contact@hivevaultarc.com. Do not invent prices, availability or results.\n${hiveContext}`,
        input: body.messages.map(({ role, content }) => ({ role, content })) }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("Provider unavailable");
    const data = await response.json();
    const answer = (data.output || []).flatMap((item: { content?: { type: string; text?: string }[] }) => item.content || [])
      .filter((part: { type: string }) => part.type === "output_text").map((part: { text?: string }) => part.text || "").join("\n").trim();
    if (!answer) throw new Error("Empty response");
    return Response.json({ answer: answer.slice(0, 4000) });
  } catch { return Response.json({ error: "Assistant unavailable" }, { status: 502 }); }
}
