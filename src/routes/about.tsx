import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Heart, Eye } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About SHAKTI – Our Mission" },
    { name: "description", content: "SHAKTI exists to make every woman feel safe, informed and connected." },
    { property: "og:title", content: "About SHAKTI" },
    { property: "og:description", content: "Our mission to make every woman feel safe." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-6xl px-4">
      <PageHeader eyebrow="About Shakti" title="Safety is a right, not a privilege" subtitle="Shakti means strength. We build technology that turns fear into confidence." />
      <div className="grid gap-5 md:grid-cols-3">
        {[{ i: Target, t: "Our Mission", d: "Put instant help, trusted people and reliable knowledge in every woman's pocket." },
          { i: Eye, t: "Our Vision", d: "A world where every woman moves freely — day or night, online or offline." },
          { i: Heart, t: "Our Values", d: "Consent, privacy, empathy and accessibility guide every feature we build." }].map((x) => (
          <div key={x.t} className="glass glass-hover p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary"><x.i className="h-6 w-6" /></span><h3 className="mt-4 text-xl font-semibold">{x.t}</h3><p className="mt-2 text-sm text-muted-foreground">{x.d}</p></div>
        ))}
      </div>
      <div className="mt-10 text-center"><Button asChild variant="hero" size="xl"><Link to="/contact">Get in touch</Link></Button></div>
    </div>
  ),
});
