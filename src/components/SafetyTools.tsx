import { useEffect, useRef, useState } from "react";
import { Phone, PhoneOff, Timer, Route, Share2, CheckCircle, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { checkinPhase, shareText } from "@/lib/safety";
import { mapsLink, type Coords } from "@/lib/location";

export function SafetyTools({ prepareAlert, getLocation }: {prepareAlert:()=>void; getLocation:()=>Promise<Coords|null>}) {
 const [caller,setCaller]=useState("Mom"); const [ringtone,setRingtone]=useState("classic"); const [call,setCall]=useState<"off"|"incoming"|"connected">("off");
 const audio=useRef<AudioContext|null>(null); const ringTimer=useRef<ReturnType<typeof setInterval>|null>(null);
 const [minutes,setMinutes]=useState(15); const [deadline,setDeadline]=useState<number|null>(null); const [now,setNow]=useState(0); const prepared=useRef(false);
 const [destination,setDestination]=useState(""); const [eta,setEta]=useState(""); const [journey,setJourney]=useState("");
 const stopSound=()=> {if(ringTimer.current) clearInterval(ringTimer.current); if(audio.current) {void audio.current.close(); audio.current=null;} };
 useEffect(()=>()=>stopSound(),[]);
 const startCall=()=> {
   setCall("incoming");
   if(ringtone === "silent") return;
   try {
     const ctx=new AudioContext(); audio.current=ctx;
     const ring=()=> { if(ctx.state === "closed") return; const osc=ctx.createOscillator(); const gain=ctx.createGain(); osc.type="sine"; osc.frequency.value=ringtone === "gentle" ? 520:740; gain.gain.setValueAtTime(.12,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.9); osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+1); };
     void ctx.resume(); ring(); ringTimer.current=setInterval(ring,2100);
   } catch {toast.info("Ringtone is unavailable in this browser.");}
 };
 useEffect(()=> {try {const stored=Number(sessionStorage.getItem("shakti-checkin")); if(stored>0) {setDeadline(stored);setNow(Date.now());}} catch { /* storage unavailable */ }},[]);
 useEffect(()=> {if(!deadline) return; const tick=()=>setNow(Date.now()); tick(); const t=setInterval(tick,1000); return()=>clearInterval(t);},[deadline]);
 const phase=deadline ? checkinPhase(deadline,now):"idle";
 useEffect(()=> {if(phase==="prepare" && !prepared.current) {prepared.current=true;prepareAlert();}},[phase,prepareAlert]);
 const clearCheckin=()=> {setDeadline(null);prepared.current=false;sessionStorage.removeItem("shakti-checkin");};
 const shareJourney=async()=> {
   if(!destination.trim()||!eta) return;
   const coords=await getLocation();
   if(!coords) {toast.warning("Location unavailable. Allow location before sharing your current position.");return;}
   const text=`My SHAKTI journey: heading to ${destination.trim()}. ETA: ${eta}. Current position (snapshot, not live tracking): ${mapsLink(coords)}. Please check in with me.`;
   setJourney(text); try {const result=await shareText(text);if(result==="copied")toast.success("Journey message copied");} catch {toast.error("Couldn't share. Copy the message below.");}
 };
 return <section className="mt-10 border-t border-border pt-8">
   <p className="section-kicker">Everyday reassurance</p><h2 className="mt-2 text-2xl font-semibold">A little support, on your terms.</h2>
   <div className="mt-6 grid gap-8 md:grid-cols-3">
     <div><h3 className="flex items-center gap-2 font-semibold"><Phone className="size-5" /> Fake call</h3><label className="mt-4 block text-sm" htmlFor="caller-name">Caller name</label><Input id="caller-name" value={caller} onChange={e=>setCaller(e.target.value)} maxLength={40} className="mt-2" />
       <label className="mt-3 block text-sm" htmlFor="ringtone">Ringtone</label><select id="ringtone" value={ringtone} onChange={e=>setRingtone(e.target.value)} className="mt-2 w-full rounded-lg border bg-card px-3"><option value="classic">Classic ring</option><option value="gentle">Gentle chime</option><option value="silent">Silent</option></select><Button variant="secondary" onClick={startCall} className="mt-4 w-full"><Phone /> Start fake call</Button><p className="mt-2 text-xs text-muted-foreground">An on-screen call, not a real phone connection.</p>
     </div>
     <div><h3 className="flex items-center gap-2 font-semibold"><Timer className="size-5" /> Safe check-in</h3><label htmlFor="timer-minutes" className="mt-4 block text-sm">Check in after (minutes)</label><Input id="timer-minutes" type="number" min={1} max={180} value={minutes} onChange={e=>setMinutes(Number(e.target.value))} className="mt-2" disabled={!!deadline}/>
       {!deadline ? <Button className="mt-4 w-full" variant="secondary" disabled={minutes<1||minutes>180||!Number.isFinite(minutes)} onClick={()=>{const end=Date.now()+minutes*60000;prepared.current=false;setDeadline(end);setNow(Date.now());sessionStorage.setItem("shakti-checkin",String(end));}}>Start check-in timer</Button>:
       <div className="mt-4" role="status"><p className="text-sm font-semibold">{phase==="running" ? `${Math.max(0,Math.ceil((deadline-now)/1000))} seconds until check-in`:phase==="prompt" ? "Time to check in. Are you safe?":"Alert prepared — choose recipients above."}</p><Button className="mt-3 w-full" variant="hero" onClick={clearCheckin}><CheckCircle /> I'm safe — end timer</Button>{phase==="running"&&<Button variant="ghost" className="mt-2 w-full" onClick={clearCheckin}>Cancel timer</Button>}</div>}
       <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Keep this page open. After a missed check-in, you have 30 seconds before an alert is prepared. Nothing sends automatically; this cannot monitor you in the background.</p>
     </div>
     <div><h3 className="flex items-center gap-2 font-semibold"><Route className="size-5" /> Share my journey</h3><label htmlFor="journey-destination" className="mt-4 block text-sm">Destination</label><Input id="journey-destination" value={destination} onChange={e=>setDestination(e.target.value)} placeholder="Where are you heading?" maxLength={120} className="mt-2"/><label htmlFor="journey-eta" className="mt-3 block text-sm">Estimated arrival</label><Input id="journey-eta" type="time" value={eta} onChange={e=>setEta(e.target.value)} className="mt-2"/><Button variant="secondary" className="mt-4 w-full" disabled={!destination.trim()||!eta} onClick={shareJourney}><Share2 /> Share journey snapshot</Button>
       {journey&&<textarea aria-label="Prepared journey message" readOnly value={journey} className="mt-3 w-full rounded-lg border bg-card p-2 text-xs" rows={4}/>}
       <Button asChild variant="link" className="mt-2 w-full"><a href="https://www.google.com/maps/@?api=1&map_action=map" target="_blank" rel="noreferrer"><MapPin /> Open Google Maps for live sharing</a></Button><p className="text-xs leading-relaxed text-muted-foreground">For continuous sharing, choose Location sharing in Google Maps, then select people and duration. SHAKTI never stores your coordinates.</p>
     </div>
   </div>
   <Dialog open={call!=="off"} onOpenChange={open=>{if(!open){stopSound();setCall("off");}}}><DialogContent className="flex min-h-[520px] max-w-sm flex-col items-center justify-between bg-hero py-12 text-hero-foreground" aria-describedby="fake-call-description"><div className="text-center"><p id="fake-call-description" className="text-sm text-hero-muted">{call==="incoming"?"Incoming call":"Call connected"}</p><DialogTitle className="mt-4 text-3xl text-hero-foreground">{caller.trim()||"Mom"}</DialogTitle><p className="mt-2 text-sm text-hero-muted">Mobile</p></div><div className="grid size-24 place-items-center rounded-full border border-hero-muted"><Phone className="size-10" /></div><div className="flex w-full justify-around">{call==="incoming"&&<Button variant="secondary" size="lg" onClick={()=>{stopSound();setCall("connected");}}><Phone /> Accept</Button>}<Button variant="destructive" size="lg" onClick={()=>{stopSound();setCall("off");}}><PhoneOff />{call==="incoming"?"Decline":"End call"}</Button></div></DialogContent></Dialog>
 </section>;
}
