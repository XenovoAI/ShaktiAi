import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink, BadgeCheck, BookOpen, GraduationCap, Heart } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, DemoBadge } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/community")({
  head: () => ({ meta: [
    { title: "Community Support – SHAKTI" },
    { name: "description", content: "Women's support community, safety articles, educational resources and verified support organizations." },
    { property: "og:title", content: "SHAKTI Community Support" },
    { property: "og:description", content: "Articles, resources and verified organizations for women's safety." },
  ] }),
  component: Community,
});

const ORGS = [
  { name: "National Commission for Women", desc: "Register complaints & get legal guidance.", url: "https://ncw.nic.in" },
  { name: "National Cyber Crime Portal", desc: "Report online harassment and fraud.", url: "https://cybercrime.gov.in" },
  { name: "iCall Psychosocial Helpline", desc: "Free, confidential counselling (TISS).", url: "https://icallhelpline.org" },
  { name: "One Stop Centre (Sakhi)", desc: "Medical, legal & shelter support under one roof.", url: "https://wcd.gov.in" },
];
const ARTICLES = [
  { tag: "Travel", title: "The 5-minute safety ritual before every night ride", read: "4 min" },
  { tag: "Cyber", title: "Spotting sextortion scams before they start", read: "6 min" },
  { tag: "Rights", title: "Understanding the POSH Act in plain language", read: "7 min" },
];
const RESOURCES = ["Free self-defense workshops by state police (check your city's police website)", "Digital safety checklist for your phone", "Know your legal rights: Zero FIR can be filed at any police station"];
const POSTS = [
  { name: "Ananya, Pune", text: "Sharing my cab details with my sister every night has become a habit — it gives us both peace of mind." },
  { name: "Riya, Delhi", text: "Reported a fake profile on the cyber portal and it was taken down within days. Don't stay silent!" },
];

function Community() {
  const [posts, setPosts] = useState(POSTS);
  const [text, setText] = useState("");
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader eyebrow="Community Support" title="Stronger, together" subtitle="Learn, share and find verified help." />
      <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold"><BadgeCheck className="text-success" /> Verified support organizations</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ORGS.map((o) => (
          <a key={o.name} href={o.url} target="_blank" rel="noreferrer" className="glass glass-hover p-5">
            <p className="font-semibold">{o.name}</p><p className="mt-1 text-sm text-muted-foreground">{o.desc}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-glow">Visit <ExternalLink className="h-3 w-3" /></span>
          </a>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="glass p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold"><BookOpen className="h-5 w-5 text-primary-glow" /> Safety articles</h2>
          <div className="mt-4 grid gap-3">
            {ARTICLES.map((a) => (
              <button key={a.title} onClick={() => toast("Full articles are coming soon")} className="rounded-xl border border-border bg-secondary/40 p-4 text-left transition hover:border-primary">
                <span className="text-xs font-semibold text-primary-glow">{a.tag} · {a.read}</span><p className="mt-1 font-medium">{a.title}</p>
              </button>
            ))}
          </div>
          <h3 className="mt-6 flex items-center gap-2 font-semibold"><GraduationCap className="h-5 w-5 text-primary-glow" /> Educational resources</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{RESOURCES.map((r) => <li key={r}>• {r}</li>)}</ul>
        </section>
        <section className="glass p-6">
          <div className="flex items-center gap-2"><h2 className="text-lg font-semibold">Community wall</h2><DemoBadge>Posts stay on this device</DemoBadge></div>
          <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setPosts([{ name: "You", text: text.trim() }, ...posts]); setText(""); toast.success("Shared with the community"); }}>
            <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share a safety tip or words of support…" maxLength={400} rows={2} />
            <Button type="submit" variant="hero">Post</Button>
          </form>
          <div className="mt-4 grid gap-3">
            {posts.map((p, i) => (
              <div key={i} className="rounded-xl border border-border bg-secondary/40 p-4">
                <p className="text-sm font-semibold">{p.name}</p><p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                <button onClick={() => setLiked({ ...liked, [i]: !liked[i] })} className={`mt-2 inline-flex items-center gap-1 text-xs ${liked[i] ? "text-primary-glow" : "text-muted-foreground"}`}><Heart className={`h-3.5 w-3.5 ${liked[i] ? "fill-current" : ""}`} /> Support</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
