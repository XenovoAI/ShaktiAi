import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shield, Phone, Home, MapPin, Bot, Users, ChevronDown, Sun, Moon, Contrast, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useUser } from "@/lib/auth";

type InstallEvent = Event & { prompt: () => Promise<void> };
export function SiteNav() {
  const { user } = useUser();
  const [dark, setDark] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [install, setInstall] = useState<InstallEvent | null>(null);
  useEffect(() => {
    setDark(localStorage.getItem("shakti-theme") === "dark");
    setContrast(localStorage.getItem("shakti-contrast") === "true");
    const handler = (e: Event) => { e.preventDefault(); setInstall(e as InstallEvent); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  useEffect(() => { document.documentElement.classList.toggle("high-contrast", contrast); }, [contrast]);
  return <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-card">
      <nav aria-label="Main navigation" className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-2 px-4 md:px-8">
        <Link to="/" className="flex min-h-11 items-center gap-2 font-display text-xl font-bold"><Shield className="size-7 text-primary-glow" /> SHAKTI<span className="hidden text-xs font-normal text-muted-foreground xl:block">YOUR SAFETY COMPANION</span></Link>
        <div className="hidden items-center gap-1 lg:flex">
          {([{to:"/dashboard",label:"Dashboard"},{to:"/safety-map",label:"Map"},{to:"/assistant",label:"Shakti AI"},{to:"/contacts",label:"Contacts"}] as const).map(l => <Button key={l.to} asChild variant="ghost"><Link to={l.to} activeProps={{className:"bg-secondary"}}>{l.label}</Link></Button>)}
        </div>
        <div className="flex items-center gap-1 md:gap-2">
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" aria-label="More pages and settings"><span className="hidden sm:inline">More</span><ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent align="end">
            {([{to:"/awareness",label:"Awareness"},{to:"/community",label:"Community"},{to:"/about",label:"About"},{to:"/privacy",label:"Privacy policy"}] as const).map(l => <DropdownMenuItem key={l.to} asChild><Link to={l.to} className="min-h-11">{l.label}</Link></DropdownMenuItem>)}
            <DropdownMenuItem asChild><Link to={user ? "/profile" : "/auth"} className="min-h-11">{user ? "My profile" : "Sign in"}</Link></DropdownMenuItem>
            <DropdownMenuItem onSelect={() => {setDark(!dark); localStorage.setItem("shakti-theme", dark ? "light":"dark");}} className="min-h-11">{dark ? <Sun />:<Moon />} {dark ? "Light mode":"Dark mode"}</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => {setContrast(!contrast); localStorage.setItem("shakti-contrast",String(!contrast));}} className="min-h-11"><Contrast /> High contrast: {contrast ? "On":"Off"}</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => {if (install) { void install.prompt(); setInstall(null); } else window.alert("On your phone, open the browser menu and choose Add to Home Screen. Offline resources are available after opening them in the published app.");}} className="min-h-11"><Download /> Install SHAKTI</DropdownMenuItem>
          </DropdownMenuContent></DropdownMenu>
          <Button asChild variant="destructive"><a href="tel:1021"><Phone />1021</a></Button>
        </div>
      </nav>
    </header>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
      {([{to:"/",label:"Home",icon:Home},{to:"/safety-map",label:"Map",icon:MapPin},{to:"/assistant",label:"AI",icon:Bot},{to:"/contacts",label:"Contacts",icon:Users},{to:"/dashboard",label:"SOS",icon:Shield}] as const).map(l => <Link key={l.to} to={l.to} search={l.label === "SOS" ? {sos:true}: {}} className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${l.label === "SOS" ? "bg-primary text-primary-foreground":"text-muted-foreground"}`} activeProps={{className:"text-foreground bg-secondary"}}><l.icon className="size-5" />{l.label}</Link>)}
    </nav>
    <Button asChild variant="destructive" className="fixed bottom-20 right-4 z-40 rounded-full shadow-glow lg:bottom-6"><Link to="/dashboard" search={{sos:true}} aria-label="Prepare SOS alert"><Shield /> SOS</Link></Button>
  </>;
}
export function SiteFooter() {
  return <footer className="mt-20 border-t border-border bg-secondary pb-20 lg:pb-0">
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
      <div><p className="flex items-center gap-2 font-display text-xl font-bold"><Shield /> SHAKTI</p><p className="mt-3 max-w-sm text-sm text-muted-foreground">A little more confidence. A trusted circle. Support when you need it.</p><a href="tel:1021" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold"><Phone className="size-4" /> Emergency? Call 1021</a></div>
      <div className="grid gap-2 text-sm"><p className="font-semibold">Your safety</p><Link to="/dashboard">Dashboard</Link><Link to="/safety-map">Safety map</Link><Link to="/assistant">Shakti AI</Link><Link to="/contacts">Trusted contacts</Link></div>
      <div className="grid gap-2 text-sm"><p className="font-semibold">Learn & connect</p><Link to="/awareness">Awareness</Link><Link to="/community">Community</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link></div>
      <div className="grid gap-2 text-sm"><p className="font-semibold">Your privacy</p><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms & conditions</Link><Link to="/auth">Account</Link></div>
    </div><p className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground">© 2026 SHAKTI. SHAKTI supplements, never replaces, emergency services.</p>
  </footer>;
}
