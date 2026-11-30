export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-28 pb-10 text-center fade-up">
      <span className="glass inline-block px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-glow">{eyebrow}</span>
      <h1 className="mt-5 text-4xl font-bold md:text-5xl text-gradient">{title}</h1>
      {subtitle && <p className="mt-4 text-muted-foreground md:text-lg">{subtitle}</p>}
    </div>
  );
}

export function DemoBadge({ children = "Demo feature" }: { children?: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-xs font-semibold text-warning">{children}</span>;
}
