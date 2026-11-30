import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { User, ShieldCheck, Bus, Briefcase, GraduationCap, Swords, ChevronDown, Bot } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/awareness")({
  head: () => ({ meta: [
    { title: "Safety Awareness Hub – SHAKTI" },
    { name: "description", content: "Practical tips for personal, cyber, transport, workplace and college safety, plus self-defense awareness." },
    { property: "og:title", content: "SHAKTI Safety Awareness Hub" },
    { property: "og:description", content: "Practical safety guides for every part of life." },
  ] }),
  component: Awareness,
});

const CARDS = [
  { icon: User, title: "Personal Safety", tips: ["Share your live location with a trusted person when travelling alone.", "Trust your instincts — leave any place that feels wrong.", "Keep your phone charged and save 1021 on speed dial.", "Agree on a code word with family that means 'call me now'."] },
  { icon: ShieldCheck, title: "Cyber Security", tips: ["Turn on two-factor authentication everywhere.", "Never share intimate images or OTPs, even with people you know.", "Screenshot and report harassment at cybercrime.gov.in or 1930.", "Review app location permissions and turn off photo geotags."] },
  { icon: Bus, title: "Public Transport Safety", tips: ["Note the vehicle number and share it before you ride.", "Sit near the driver or other women; prefer well-lit stops.", "Use verified app cabs and check the driver matches the profile.", "Keep the child-lock status in check and the route visible on your maps."] },
  { icon: Briefcase, title: "Workplace Safety", tips: ["Every workplace with 10+ employees must have an Internal Committee (POSH Act, 2013).", "Document incidents with dates, times and witnesses.", "File a written complaint within 3 months of the incident.", "Local Committees exist for informal and small workplaces."] },
  { icon: GraduationCap, title: "College Safety", tips: ["Know your campus Internal Complaints Committee and anti-ragging cell.", "Use the buddy system for late-night returns.", "Save campus security and hostel warden numbers.", "Report ragging at the UGC helpline 1800-180-5522."] },
  { icon: Swords, title: "Self-Defense Awareness", tips: ["Your voice is a weapon — shout 'BACK OFF!' loudly.", "Target vulnerable points: eyes, nose, throat, knees.", "Break a wrist grab by rotating towards the attacker's thumb.", "The goal is always to escape, not to win a fight."] },
];

function Awareness() {
  const [open, setOpen] = useState<string | null>("Personal Safety");
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader eyebrow="Safety Awareness Hub" title="Knowledge is protection" subtitle="Tap any card to reveal practical, proven safety tips." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => {
          const isOpen = open === c.title;
          return (
            <button key={c.title} onClick={() => setOpen(isOpen ? null : c.title)} className="glass glass-hover p-6 text-left" aria-expanded={isOpen}>
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary"><c.icon className="h-6 w-6" /></span>
                <h3 className="flex-1 text-lg font-semibold">{c.title}</h3>
                <ChevronDown className={`h-5 w-5 transition ${isOpen ? "rotate-180" : ""}`} />
              </div>
              {isOpen && (
                <ul className="mt-5 space-y-2.5 fade-up">
                  {c.tips.map((t) => <li key={t} className="flex gap-2 text-sm text-muted-foreground"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-glow" />{t}</li>)}
                </ul>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-10 text-center"><Button asChild variant="hero" size="xl"><Link to="/assistant"><Bot /> Ask Shakti AI a question</Link></Button></div>
    </div>
  );
}
