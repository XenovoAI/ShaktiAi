import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { ContactsManager } from "@/components/ContactsManager";
import { Helplines } from "@/components/Helplines";

export const Route = createFileRoute("/contacts")({
  head: () => ({ meta: [
    { title: "Emergency Contacts – SHAKTI" },
    { name: "description", content: "Add, remove and quickly call your trusted emergency contacts." },
    { property: "og:title", content: "SHAKTI Emergency Contacts" },
    { property: "og:description", content: "Your trusted circle, one tap away." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-4xl px-4">
      <PageHeader eyebrow="Trusted circle" title="Emergency contacts" subtitle="Save the people you trust. Call or text them instantly — alerts are only sent when you choose to." />
      <section className="glass p-6"><ContactsManager /></section>
      <section className="glass mt-6 p-6"><h2 className="mb-4 text-lg font-semibold">National helplines</h2><Helplines /></section>
    </div>
  ),
});
