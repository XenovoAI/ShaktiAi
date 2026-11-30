import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Us – SHAKTI" },
    { name: "description", content: "Questions, feedback or partnerships — reach the SHAKTI team." },
    { property: "og:title", content: "Contact SHAKTI" },
    { property: "og:description", content: "Reach the SHAKTI team." },
  ] }),
  component: Contact,
});

const EMAIL = "support@shakti-safety.example";

function Contact() {
  const [f, setF] = useState({ name: "", subject: "", message: "" });
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.subject || "Hello SHAKTI")}&body=${encodeURIComponent(`${f.message}\n\n— ${f.name}`)}`;
  return (
    <div className="mx-auto max-w-2xl px-4">
      <PageHeader eyebrow="Contact Us" title="We'd love to hear from you" subtitle="For emergencies, call 1021 — this form is not monitored 24×7." />
      <form className="glass grid gap-3 p-6" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
        <Input placeholder="Your name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} maxLength={80} />
        <Input placeholder="Subject" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} maxLength={120} />
        <Textarea placeholder="Message" required rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} maxLength={2000} />
        <Button type="submit" variant="hero" size="xl"><Send /> Send via email app</Button>
        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><Mail className="h-4 w-4" /> {EMAIL}</p>
      </form>
    </div>
  );
}
