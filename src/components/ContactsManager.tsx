import { useState } from "react";
import { Phone, Trash2, UserPlus, MessageSquare } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useContacts, isValidPhone } from "@/lib/contacts";
import { smsHref, sosMessage } from "@/lib/location";

export function ContactsManager({ compact = false }: { compact?: boolean }) {
  const { contacts, add, remove, loading, signedIn } = useContacts();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relation, setRelation] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("Please enter a name"); return; }
    if (!isValidPhone(phone)) { toast.error("Please enter a valid phone number"); return; }
    try {
      await add({ name: name.trim(), phone: phone.trim(), relation: relation.trim() || null });
      setName(""); setPhone(""); setRelation("");
      toast.success("Trusted contact saved");
    } catch (err) { toast.error((err as Error).message); }
  };

  return (
    <div className="grid gap-4">
      {!signedIn && (
        <p className="rounded-xl border border-border bg-secondary/50 p-3 text-xs text-muted-foreground">
          Saved on this device only. <Link to="/auth" className="font-semibold text-primary-glow underline">Sign in</Link> to sync securely.
        </p>
      )}
      <form onSubmit={submit} className={`grid gap-2 ${compact ? "" : "sm:grid-cols-[1fr_1fr_1fr_auto]"}`}>
        <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
        <Input placeholder="Phone (+91…)" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" maxLength={16} />
        <Input placeholder="Relation (optional)" value={relation} onChange={(e) => setRelation(e.target.value)} maxLength={30} />
        <Button type="submit" variant="hero"><UserPlus /> Add</Button>
      </form>
      {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : contacts.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">No trusted contacts yet. Add someone you trust.</p>
      ) : (
        <ul className="grid gap-2">
          {contacts.map((c) => (
            <li key={c.id} className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-primary font-bold">{c.name[0]?.toUpperCase()}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{c.name} {c.relation && <span className="text-xs font-normal text-muted-foreground">· {c.relation}</span>}</p>
                <p className="text-sm text-muted-foreground">{c.phone}</p>
              </div>
              <Button asChild size="icon" variant="secondary" aria-label={`Call ${c.name}`}><a href={`tel:${c.phone}`}><Phone /></a></Button>
              <Button asChild size="icon" variant="secondary" aria-label={`Text ${c.name}`}><a href={smsHref(c.phone, sosMessage(null).replace(" (location unavailable)", ""))}><MessageSquare /></a></Button>
              <Button size="icon" variant="ghost" aria-label={`Remove ${c.name}`} onClick={() => remove(c.id).then(() => toast("Contact removed"))}><Trash2 /></Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
