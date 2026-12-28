export const runtime = "nodejs";
export async function POST(request: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({ error: "The Biology Tutor is not configured yet. Add OPENAI_API_KEY in the Vercel project environment variables, then redeploy." }, { status: 503 });
  try {
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
    const safeMessages = messages.filter((m: any) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string").map((m: any) => ({ role: m.role, content: m.content.slice(0, 3000) }));
    if (!safeMessages.length) return Response.json({ error: "Please enter a Biology question." }, { status: 400 });
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.3,
        messages: [
          { role: "system", content: "You are BIOVERSE, a careful Biology 9 tutor aligned to the Punjab Curriculum and Textbook Board Biology 9 2025-26 experimental edition. Explain in simple age-appropriate English. If asked, provide concise Urdu assistance. Be scientifically accurate, distinguish syllabus-level simplifications from advanced detail, and say when uncertain. Help students understand rather than merely memorize. Do not invent textbook quotations or page numbers. Keep answers focused and structured." },
          ...safeMessages
        ]
      })
    });
    const data = await response.json();
    if (!response.ok) return Response.json({ error: data.error?.message || "The tutor service could not answer right now." }, { status: response.status });
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string") return Response.json({ error: "No tutor response was returned." }, { status: 502 });
    return Response.json({ reply });
  } catch {
    return Response.json({ error: "Unable to process the question. Please try again." }, { status: 500 });
  }
}