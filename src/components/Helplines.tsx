import { PhoneCall } from "lucide-react";
import { HELPLINES } from "@/lib/helplines";

export function Helplines() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {HELPLINES.map((h) => (
        <a key={h.number} href={`tel:${h.number}`} className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 transition hover:border-primary hover:bg-secondary">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-destructive/20 text-destructive"><PhoneCall className="h-5 w-5" /></span>
          <div className="flex-1"><p className="text-sm font-semibold">{h.name}</p><p className="text-xs text-muted-foreground">{h.desc}</p></div>
          <span className="font-display text-lg font-bold">{h.number}</span>
        </a>
      ))}
    </div>
  );
}
