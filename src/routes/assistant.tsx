import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Shield, Square, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [
    { title: "Shakti AI – Women Safety Assistant" },
    { name: "description", content: "Ask Shakti AI about personal safety, emergencies, self-defense and cyber safety." },
    { property: "og:title", content: "Shakti AI Safety Assistant" },
    { property: "og:description", content: "24×7 AI guidance for women's safety." },
  ] }),
  component: Assistant,
});

type Msg = { role: "user" | "assistant"; content: string };
const SUGGESTIONS = [
  "I feel someone is following me. What should I do?",
  "Basic self-defense tips for beginners",
  "Someone is threatening to leak my photos online",
  "How do I stay safe in a cab at night?",
  "How to report workplace harassment?",
];

function Assistant() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [messages]);

  const send = async (text: string) => {
    const t = text.trim(); if (!t || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: t }];
    setMessages([...next, { role: "assistant", content: "" }]); setInput(""); setBusy(true);
    abort.current = new AbortController();
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }), signal: abort.current.signal });
      if (!res.ok || !res.body) {
        const e = await res.json().catch(() => ({}));
        throw new Error(e.error || "Something went wrong.");
      }
      const reader = res.body.getReader(); const dec = new TextDecoder(); let acc = "";
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        acc += dec.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setMessages([...next, { role: "assistant", content: `⚠️ ${(e as Error).message} If you are in danger, call **1021** now.` }]);
    } finally { setBusy(false); }
  };

  return (
    <div className="mx-auto max-w-4xl px-4">
      <PageHeader eyebrow="AI Safety Assistant" title="Meet Shakti AI" subtitle="Guidance on emergencies, self-defense, cyber safety and support resources. In danger? Call 1021 first." />
      <div className="glass flex h-[70vh] min-h-[480px] flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary shadow-glow"><Shield className="h-5 w-5" /></span>
            <div><p className="font-semibold">Shakti AI</p><p className="flex items-center gap-1 text-xs text-success"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Online</p></div>
          </div>
          {messages.length > 0 && <Button size="sm" variant="ghost" onClick={() => setMessages([])} disabled={busy}><Trash2 /> Clear</Button>}
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="py-6 text-center">
              <p className="text-muted-foreground">Hi, I'm Shakti AI. How can I help you stay safe today?</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm transition hover:border-primary hover:bg-secondary">{s}</button>)}
              </div>
            </div>
          )}
          {messages.map((m, i) => m.role === "user" ? (
            <div key={i} className="flex justify-end"><div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-primary px-4 py-2.5 text-primary-foreground">{m.content}</div></div>
          ) : (
            <div key={i} className="flex gap-3">
              <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary"><Shield className="h-3.5 w-3.5 text-primary-glow" /></span>
              <div className="prose prose-sm max-w-[90%] prose-p:my-1.5 prose-li:my-0.5">
                {m.content ? <ReactMarkdown>{m.content}</ReactMarkdown> : <span className="inline-flex gap-1"><span className="h-2 w-2 animate-bounce rounded-full bg-primary-glow" /><span className="h-2 w-2 animate-bounce rounded-full bg-primary-glow [animation-delay:150ms]" /><span className="h-2 w-2 animate-bounce rounded-full bg-primary-glow [animation-delay:300ms]" /></span>}
              </div>
            </div>
          ))}
          <div ref={end} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-end gap-2 border-t border-border p-3">
          <Textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }} placeholder="Ask about safety, self-defense, cyber safety…" rows={1} className="max-h-32 min-h-11 resize-none" maxLength={2000} />
          {busy ? <Button type="button" size="icon" variant="secondary" className="h-11 w-11 shrink-0" onClick={() => abort.current?.abort()} aria-label="Stop"><Square /></Button>
            : <Button type="submit" size="icon" variant="hero" className="h-11 w-11 shrink-0" disabled={!input.trim()} aria-label="Send"><Send /></Button>}
        </form>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">Shakti AI offers general guidance and can make mistakes. It cannot contact emergency services for you.</p>
    </div>
  );
}
