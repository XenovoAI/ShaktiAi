import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms & Conditions – SHAKTI" },
    { name: "description", content: "The terms for using the SHAKTI platform." },
    { property: "og:title", content: "SHAKTI – Terms & Conditions" },
    { property: "og:description", content: "The terms for using the SHAKTI platform." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-3xl px-4">
      <PageHeader eyebrow="SHAKTI" title="Terms & Conditions" />
      <article className="glass prose max-w-none p-8"><p>By using SHAKTI you agree to these terms.</p><h3>Not an emergency service</h3><p>SHAKTI helps you prepare and share alerts but does not dispatch police or ambulances. In an emergency always call 1021.</p><h3>AI guidance</h3><p>Shakti AI provides general information, not legal or medical advice.</p><h3>Your responsibilities</h3><p>Only add contacts who have agreed to receive alerts from you, and use the community respectfully.</p><h3>Availability</h3><p>Features such as location depend on your device, browser permissions and network.</p></article>
    </div>
  ),
});
