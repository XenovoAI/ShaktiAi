import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "./auth";

export type Contact = { id: string; name: string; phone: string; relation: string | null };
const KEY = "shakti_contacts";

export function isValidPhone(p: string) {
  return /^\+?[0-9\s-]{6,16}$/.test(p.trim());
}

/** Trusted contacts: stored in the cloud when signed in, on this device otherwise. */
export function useContacts() {
  const { user, loading: authLoading } = useUser();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (authLoading) return;
    if (user) {
      const { data } = await supabase.from("emergency_contacts").select("id,name,phone,relation").order("created_at");
      setContacts(data ?? []);
    } else {
      setContacts(JSON.parse(localStorage.getItem(KEY) || "[]"));
    }
    setLoading(false);
  }, [user, authLoading]);

  useEffect(() => { load(); }, [load]);

  const add = async (c: Omit<Contact, "id">) => {
    if (user) {
      const { error } = await supabase.from("emergency_contacts").insert({ ...c, user_id: user.id });
      if (error) throw error;
      await load();
    } else {
      const next = [...contacts, { ...c, id: crypto.randomUUID() }];
      localStorage.setItem(KEY, JSON.stringify(next));
      setContacts(next);
    }
  };
  const remove = async (id: string) => {
    if (user) {
      await supabase.from("emergency_contacts").delete().eq("id", id);
      await load();
    } else {
      const next = contacts.filter((c) => c.id !== id);
      localStorage.setItem(KEY, JSON.stringify(next));
      setContacts(next);
    }
  };
  return { contacts, add, remove, loading, signedIn: !!user };
}
