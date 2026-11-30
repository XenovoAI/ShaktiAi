import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LogOut, Save } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader } from "@/components/PageHeader";
import { ContactsManager } from "@/components/ContactsManager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [
    { title: "My Profile – SHAKTI" },
    { name: "description", content: "Manage your SHAKTI profile, emergency contacts, safety preferences and privacy." },
    { property: "og:title", content: "SHAKTI Profile" },
    { property: "og:description", content: "Your personal safety settings." },
  ] }),
  component: Profile,
});

type Prefs = { shareLocationOnSos: boolean; silentMode: boolean; nightAlerts: boolean };
type Priv = { profileVisible: boolean; storeHistory: boolean };

function Profile() {
  const [email, setEmail] = useState("");
  const [uid, setUid] = useState("");
  const [form, setForm] = useState({ full_name: "", phone: "", city: "" });
  const [prefs, setPrefs] = useState<Prefs>({ shareLocationOnSos: true, silentMode: false, nightAlerts: true });
  const [priv, setPriv] = useState<Priv>({ profileVisible: false, storeHistory: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setEmail(user.email ?? ""); setUid(user.id);
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      if (data) {
        setForm({ full_name: data.full_name ?? "", phone: data.phone ?? "", city: data.city ?? "" });
        setPrefs({ ...prefs, ...(data.preferences as Partial<Prefs>) });
        setPriv({ ...priv, ...(data.privacy as Partial<Priv>) });
      }
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert({ id: uid, ...form, preferences: prefs, privacy: priv, updated_at: new Date().toISOString() });
    setSaving(false);
    error ? toast.error(error.message) : toast.success("Settings saved");
  };

  const Toggle = ({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) => (
    <label className="flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/40 p-4">
      <span><span className="block text-sm font-semibold">{label}</span><span className="text-xs text-muted-foreground">{desc}</span></span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );

  return (
    <div className="mx-auto max-w-5xl px-4">
      <PageHeader eyebrow="User dashboard" title={`Hi${form.full_name ? `, ${form.full_name.split(" ")[0]}` : ""}`} subtitle={email} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="glass p-6">
          <h2 className="text-lg font-semibold">Personal profile</h2>
          <div className="mt-4 grid gap-3">
            <div className="grid gap-1.5"><Label>Full name</Label><Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} maxLength={80} /></div>
            <div className="grid gap-1.5"><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={16} /></div>
            <div className="grid gap-1.5"><Label>City</Label><Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} maxLength={60} /></div>
          </div>
        </section>
        <section className="glass grid gap-3 p-6">
          <h2 className="text-lg font-semibold">Safety preferences</h2>
          <Toggle label="Include location in SOS" desc="Attach your location when you prepare an alert." checked={prefs.shareLocationOnSos} onChange={(v) => setPrefs({ ...prefs, shareLocationOnSos: v })} />
          <Toggle label="Silent mode" desc="Reduce sounds and vibrations in the app." checked={prefs.silentMode} onChange={(v) => setPrefs({ ...prefs, silentMode: v })} />
          <Toggle label="Night travel reminders" desc="Remind me to share my trip after 9 PM." checked={prefs.nightAlerts} onChange={(v) => setPrefs({ ...prefs, nightAlerts: v })} />
          <h2 className="mt-3 text-lg font-semibold">Privacy</h2>
          <Toggle label="Visible in community" desc="Show your first name on community posts." checked={priv.profileVisible} onChange={(v) => setPriv({ ...priv, profileVisible: v })} />
          <Toggle label="Keep chat history" desc="Off by default — Shakti AI chats are not stored." checked={priv.storeHistory} onChange={(v) => setPriv({ ...priv, storeHistory: v })} />
        </section>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="hero" size="xl" onClick={save} disabled={saving}><Save /> {saving ? "Saving…" : "Save settings"}</Button>
        <Button variant="glass" size="xl" onClick={() => supabase.auth.signOut().then(() => { window.location.href = "/"; })}><LogOut /> Sign out</Button>
      </div>
      <section className="glass mt-6 p-6"><h2 className="mb-4 text-lg font-semibold">Emergency contact settings</h2><ContactsManager /></section>
    </div>
  );
}
