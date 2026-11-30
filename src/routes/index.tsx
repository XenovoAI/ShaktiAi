import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, MapPin, Users, Bot, Lock, Check, HeartHandshake, BookOpen, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
// Set SITE_URL to your real deployed domain so social previews (og:image) resolve.
const SITE_URL = "https://shakti-safety-companion.lovable.app";
const HERO_PATH = "/shakti-hero.webp";
const HERO_URL = `${SITE_URL}${HERO_PATH}`;
export const Route = createFileRoute("/")({
  head: () => ({meta:[
    {title:"SHAKTI — Your safety. Your strength."},
    {name:"description",content:"Your privacy-first women's safety companion. Prepare SOS alerts, connect with trusted people and find support — without login."},
    {property:"og:title",content:"SHAKTI — Your safety. Your strength."},
    {property:"og:description",content:"Calm, consent-first safety tools for wherever life takes you."},
    {property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"},
    {property:"og:image",content:HERO_URL},{name:"twitter:image",content:HERO_URL},
    {property:"og:url",content:SITE_URL}
  ],links:[{rel:"canonical",href:SITE_URL}]}),component:Index,
});
const features = [
  {icon:Shield,title:"Help, within reach",text:"Prepare an SOS with your location. You choose who receives it, and when.",to:"/dashboard"},
  {icon:Users,title:"Your people. Your circle.",text:"Keep the people you trust close, even when you're miles apart.",to:"/contacts"},
  {icon:MapPin,title:"Find your way to support",text:"Explore nearby help, public places and routes before you head out.",to:"/safety-map"},
  {icon:Bot,title:"A calm voice, a clear next step",text:"Get practical safety guidance from Shakti AI, in English or Hindi.",to:"/assistant"},
  {icon:HeartHandshake,title:"Move with confidence",text:"Check-in timers, a discreet fake call and journey sharing, on your terms.",to:"/dashboard"},
  {icon:BookOpen,title:"Knowledge is your strength",text:"Everyday safety, digital wellbeing and your rights — in one place.",to:"/awareness"},
] as const;
function Index() {return <>
  <section className="hero-section mt-[76px]">
    <img src={HERO_PATH} alt="SHAKTI phone showing an SOS screen and clearly labelled demonstration location and contact cards" className="hero-art" width={1200} height={630} fetchPriority="high" />
    <div className="mx-auto max-w-7xl px-6 py-12 md:min-h-[570px] md:px-8 md:py-20">
      <div className="hero-copy fade-up">
        <p className="flex items-center gap-2 text-xs font-semibold text-hero-muted"><span className="size-2 rounded-full bg-primary" /> BUILT AROUND YOU. NOT YOUR DATA.</p>
        <h1 className="mt-6 text-5xl font-bold leading-[1.17]">Your safety.<br />Your strength.<br /><span className="text-primary">Your SHAKTI.</span></h1>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-hero-muted">Empowering Women. Ensuring Safety.<br />A calm companion for everyday confidence — and the moments that matter.</p>
        <div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="hero" size="xl"><Link to="/dashboard">Get Protected <ArrowRight /></Link></Button><Button asChild variant="outline" size="xl" className="hero-outline"><Link to="/awareness">Explore Safety</Link></Button></div>
        <p className="mt-5 flex items-center gap-2 text-xs text-hero-muted"><Lock className="size-3.5" /> No login needed. Always in your control.</p>
      </div>
    </div>
  </section>
  <section className="border-b border-border bg-secondary"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-6 py-6 text-xs font-semibold md:grid-cols-4 md:text-sm">
    <span className="flex items-center gap-2"><MapPin className="size-4 text-success" /> Location never stored</span><span className="flex items-center gap-2"><Shield className="size-4 text-success" /> No ads, no data selling</span><span className="flex items-center gap-2"><Check className="size-4 text-success" /> Works without login</span><Link to="/privacy" className="flex items-center gap-2 underline underline-offset-4"><Lock className="size-4 text-success" /> Open privacy policy</Link>
  </div></section>
  <section className="mx-auto max-w-7xl px-6 py-16 md:px-8">
    <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-kicker">A companion, not a compromise</p><h2 className="mt-3 text-3xl font-bold">More confidence.<br className="sm:hidden" /> Wherever you go.</h2></div><p className="max-w-md text-sm leading-relaxed text-muted-foreground">Your independence comes first. These tools simply put your trusted people, useful knowledge and a little reassurance closer.</p></div>
    <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{features.map(f => <Link to={f.to} key={f.title} className="glass glass-hover p-6"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary-glow"><f.icon className="size-5" /></span><ChevronRight className="size-4 text-muted-foreground" /></div><h3 className="mt-5 text-lg font-semibold">{f.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p></Link>)}</div>
  </section>
  <section className="bg-secondary"><div className="mx-auto max-w-7xl px-6 py-14 md:px-8"><p className="section-kicker">Simple by design</p><h2 className="mt-3 text-3xl font-bold">Three steps. One trusted circle.</h2><div className="mt-9 grid gap-9 md:grid-cols-3">{[{icon:Users,title:"Choose your people",text:"Add someone who has agreed to be there for you."},{icon:MapPin,title:"Prepare your alert",text:"Start SOS, allow location if you choose, and review your message."},{icon:Shield,title:"Send on your terms",text:"Open SMS or WhatsApp for each contact. Confirm sending in that app."}].map((s,i)=><div key={s.title}><div className="flex items-center gap-3"><span className="grid size-14 place-items-center rounded-full border border-border bg-card"><s.icon className="size-6 text-primary-glow" /></span><span className="text-xs text-muted-foreground">0{i+1}</span></div><h3 className="mt-5 font-semibold">{s.title}</h3><p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{s.text}</p></div>)}</div></div></section>
  <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-2 md:px-8"><div><p className="section-kicker">Clear answers. Peace of mind.</p><h2 className="mt-3 text-3xl font-bold">Good questions.<br />Honest answers.</h2><Button asChild variant="link" className="mt-4 px-0"><Link to="/about">Meet the idea behind SHAKTI <ArrowRight /></Link></Button></div><Accordion type="single" collapsible>{[
    ["Does SOS send an alert automatically?","No. After a three-second countdown, SHAKTI prepares your message. You open SMS or WhatsApp for each contact and confirm sending yourself. It cannot verify delivery."],
    ["Do I need an account?","No. SOS, helplines, awareness guides and device-saved contacts work without login. An account lets you sync your contacts."],
    ["Is my location stored?","SHAKTI does not store your coordinates. A location link captures a point in time. Continuous live sharing opens Google Maps, where you choose recipients and duration."],
    ["What works offline?","After opening the published app online, helplines, downloaded awareness pages and device-saved contacts are available offline. AI, maps and sending messages need connectivity. Timers only work while this app is open."],
    ["Can SHAKTI replace emergency services?","Never. Call 1021 for emergency assistance. SHAKTI helps you prepare, connect and find guidance; it does not dispatch help."],
  ].map(([q,a])=><AccordionItem key={q} value={q ?? ""}><AccordionTrigger className="text-left">{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>)}</Accordion></section>
  <section className="border-y border-border bg-secondary"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-12 md:px-8"><div><h2 className="text-2xl font-bold">Your next step, a little more confident.</h2><p className="mt-2 text-sm text-muted-foreground">Start with one person you trust. We'll be right here.</p></div><Button asChild variant="hero" size="xl"><Link to="/contacts">Build my trusted circle <ArrowRight /></Link></Button></div></section>
</>}
