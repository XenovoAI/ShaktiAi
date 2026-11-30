import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy – SHAKTI" },
    { name: "description", content: "How SHAKTI collects, uses and protects your data." },
    { property: "og:title", content: "SHAKTI – Privacy Policy" },
    { property: "og:description", content: "How SHAKTI collects, uses and protects your data." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-3xl px-4">
      <PageHeader eyebrow="SHAKTI" title="Privacy Policy" />
      <article className="glass prose max-w-none p-8"><p>Last updated: November 2026.</p><h3>What we collect</h3><p>Account email, optional profile details (name, phone, city), your trusted contacts and your safety and privacy preferences.</p><h3>Location</h3><p>Your location is requested only when you tap SOS, location sharing or the safety map. It is used in your browser and is never stored on our servers.</p><h3>AI assistant</h3><p>Messages sent to Shakti AI are processed to generate replies and are not saved to your account.</p><h3>Sharing</h3><p>We never sell your data. Alerts are only sent when you choose to share them.</p><h3>Your rights</h3><p>You can edit or delete your contacts and profile any time from your profile page.</p></article>
    </div>
  ),
});
