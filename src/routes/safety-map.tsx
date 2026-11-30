import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Shield, Hospital, Pill, Train, HeartHandshake, Share2, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { useLocation, sosMessage } from "@/lib/location";

export const Route = createFileRoute("/safety-map")({
  head: () => ({ meta: [
    { title: "Smart Location Safety Map – SHAKTI" },
    { name: "description", content: "Find nearby police stations, hospitals and public safety resources on Google Maps." },
    { property: "og:title", content: "SHAKTI Safety Map" },
    { property: "og:description", content: "Nearby police stations, hospitals and safety resources." },
  ] }),
  component: SafetyMap,
});

const TYPES = [
  { key: "police station", label: "Police", icon: Shield },
  { key: "hospital", label: "Hospitals", icon: Hospital },
  { key: "pharmacy", label: "Pharmacy", icon: Pill },
  { key: "women help centre", label: "Women help", icon: HeartHandshake },
  { key: "metro station", label: "Transit", icon: Train },
];

function SafetyMap() {
  const loc = useLocation();
  const [type, setType] = useState("police station");
  const c = loc.coords;
  const q = c ? `${type} near ${c.lat},${c.lng}` : "";
  const src = c ? `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed` : "";
  const share = async () => {
    const text = sosMessage(c).replace("🚨 SOS from SHAKTI: I need help.", "📍 Sharing my location via SHAKTI.");
    if (navigator.share) { try { await navigator.share({ text }); } catch { /* cancelled */ } }
    else { await navigator.clipboard.writeText(text); toast.success("Location link copied"); }
  };

  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageHeader eyebrow="Smart Location Safety" title="Find help nearby" subtitle="Your location is used only in your browser to show nearby resources. It is never stored." />
      {!c ? (
        <div className="glass mx-auto max-w-lg p-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary shadow-glow"><MapPin className="h-8 w-8" /></span>
          <h2 className="mt-5 text-xl font-semibold">Allow location access</h2>
          <p className="mt-2 text-sm text-muted-foreground">SHAKTI needs your permission to show police stations, hospitals and safe places around you.</p>
          {loc.state === "denied" && <p className="mt-3 text-sm text-warning">Permission blocked. Enable location for this site in your browser settings.</p>}
          <Button variant="hero" size="xl" className="mt-6" onClick={() => loc.request()} disabled={loc.state === "requesting"}>
            {loc.state === "requesting" ? "Waiting for permission…" : "Allow location"}
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="glass h-fit p-4">
            <p className="mb-3 text-sm font-semibold">Show nearby</p>
            <div className="grid gap-2">
              {TYPES.map((t) => (
                <button key={t.key} onClick={() => setType(t.key)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${type === t.key ? "bg-gradient-primary shadow-glow" : "bg-secondary/40 hover:bg-secondary"}`}>
                  <t.icon className="h-4 w-4" /> {t.label}
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-2">
              <Button variant="secondary" onClick={share}><Share2 /> Share my location</Button>
              <Button asChild variant="ghost"><a href={`https://www.google.com/maps/search/${encodeURIComponent(type)}/@${c.lat},${c.lng},14z`} target="_blank" rel="noreferrer"><ExternalLink /> Open in Google Maps</a></Button>
            </div>
          </aside>
          <div className="glass overflow-hidden p-1">
            <iframe title="Nearby safety resources map" src={src} className="h-[520px] w-full rounded-[1.4rem]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      )}
    </div>
  );
}
