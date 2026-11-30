import { createFileRoute } from "@tanstack/react-router";

const SYSTEM = `You are "Shakti AI", a warm, calm, expert women's safety assistant for the SHAKTI platform (primarily India).
You help with: personal safety, emergency guidance, self-defense awareness, cyber safety (stalking, harassment, sextortion, account security), public transport and workplace safety (POSH Act), and suggesting support resources.
Rules:
- If the user may be in immediate danger, FIRST tell them to call 1021 (or 1091 / 181 Women Helpline) and move to a safe, public place. Keep it short.
- Give clear, practical, step-by-step advice using short markdown lists.
- Relevant resources: 1021 emergency, 1091 & 181 women helplines, 1930 / cybercrime.gov.in, NCW (ncw.nic.in), One Stop Centres, iCall (9152987821) for counselling.
- Never claim to have contacted anyone or sent alerts. Do not give legal verdicts; suggest professional help where appropriate.
- Be non-judgemental and empowering.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return Response.json({ error: "AI is not configured" }, { status: 500 });
        let body: { messages?: { role: string; content: string }[] };
        try { body = await request.json(); } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
        const messages = (body.messages ?? [])
          .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
          .slice(-30)
          .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
        if (!messages.length) return Response.json({ error: "No message" }, { status: 400 });

        const upstream = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Lovable-API-Key": key, Authorization: `Bearer ${key}`, "X-Lovable-AIG-SDK": "fetch" },
          body: JSON.stringify({ model: "google/gemini-3-flash-preview", stream: true, messages: [{ role: "system", content: SYSTEM }, ...messages] }),
          signal: request.signal,
        });
        if (!upstream.ok || !upstream.body) {
          const text = await upstream.text();
          console.error("AI gateway error", upstream.status, text);
          const msg = upstream.status === 429 ? "Too many requests — please wait a moment and try again."
            : upstream.status === 402 ? "AI credits are exhausted for this workspace."
            : "Shakti AI is unavailable right now.";
          return Response.json({ error: msg }, { status: upstream.status });
        }
        // Convert OpenAI-style SSE into a plain text stream.
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        let buf = "";
        const stream = upstream.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
          transform(chunk, ctrl) {
            buf += decoder.decode(chunk, { stream: true });
            const lines = buf.split("\n"); buf = lines.pop() ?? "";
            for (const line of lines) {
              const t = line.trim();
              if (!t.startsWith("data:")) continue;
              const data = t.slice(5).trim();
              if (data === "[DONE]") continue;
              try { const d = JSON.parse(data).choices?.[0]?.delta?.content; if (d) ctrl.enqueue(encoder.encode(d)); } catch { /* partial */ }
            }
          },
        }));
        return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" } });
      },
    },
  },
});
