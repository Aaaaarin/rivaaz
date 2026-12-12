"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, Camera, Check, ChevronLeft, Heart, Hotel, MapPin, MessageCircle, MoreVertical, Paperclip, Volume2 } from "lucide-react";
import { FormEvent, ReactNode, useCallback, useEffect, useRef, useState } from "react";

type Scenario = { label: string; shortLabel: string; icon: string; guest?: ReactNode; reply: ReactNode; time: string };

const scenarios: Scenario[] = [
  {
    label: "Where am I staying & cab timing?", shortLabel: "Room & cab", icon: "🏨", time: "10:42",
    guest: <>Hi! Just landed in Jaipur. What&apos;s my room number and cab pickup?</>,
    reply: <>Welcome to Jaipur, Rohan! ✨ You&apos;re checked into <strong>The Oberoi Rajvilas, Villa 14</strong>.<br/><br/>Your driver <strong>Ramesh (+91 98201 XXXXX)</strong> is waiting at Gate 2 in a white Innova (RJ-14-TA-4821).<br/><span className="mt-2 inline-flex items-center gap-1 font-bold text-[#3E5641]"><MapPin size={13}/> Tap for Hotel Pin</span></>,
  },
  {
    label: "Send a selfie for my photos", shortLabel: "My photos", icon: "📸", time: "11:18",
    guest: <><span className="mb-2 flex h-20 w-20 items-center justify-center rounded-md bg-[#d9b9a4] text-4xl" aria-label="Smiling selfie preview" role="img">😊</span>Find my photos from last night!</>,
    reply: <>Found <strong>18 candid photos</strong> of you from the Mehendi &amp; Sangeet! ✨<br/><br/>Here is your private album—already sorted and ready to post.<br/><span className="mt-2 inline-flex font-bold text-[#3E5641]">View My 18 Photos →</span></>,
  },
  {
    label: "Who is in the blue bandhgala?", shortLabel: "Who's who?", icon: "🥂", time: "19:06",
    guest: <>Who&apos;s sitting at Table 4 in the royal blue bandhgala?</>,
    reply: <>That&apos;s <strong>Devansh Malhotra</strong> — Kabir&apos;s college roommate from Delhi, now building a coffee roastery in Bengaluru.<br/><br/>Icebreaker: ask him about his Ladakh bike trip! ☕</>,
  },
  {
    label: "Sangeet timing update", shortLabel: "Sangeet update", icon: "✨", time: "19:42",
    reply: <>🌸 <strong>Gentle Update from the Family:</strong><br/><br/>Tonight&apos;s Sangeet cocktails now begin at <strong>8:15 PM</strong> at the Courtyard Lawn.<br/><br/>Dress code: <em>Festive Jewel Tones</em>. Can&apos;t wait to dance with you!</>,
  },
];

function Lotus({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true"><path d="M32 8c-11 11-11 23 0 35 11-12 11-24 0-35Z"/><path d="M24 21C9 14 4 25 10 36c8 8 17 8 22 7M40 21c15-7 20 4 14 15-8 8-17 8-22 7"/><path d="M6 45c15 9 37 9 52 0M17 52h30"/></svg>;
}

function ArchDivider() {
  return <div className="flex items-center justify-center gap-5 py-4 text-[#B8924A]/50" aria-hidden="true"><span className="h-px w-16 bg-current"/><svg width="34" height="30" viewBox="0 0 34 30" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 29V16C4 9 10 3 17 1c7 2 13 8 13 15v13M9 29V17c0-5 3-9 8-11 5 2 8 6 8 11v12"/></svg><span className="h-px w-16 bg-current"/></div>;
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .8, delay, ease: [.22, 1, .36, 1] }} className={className}>{children}</motion.div>;
}

function ChatSimulator() {
  const [active, setActive] = useState(0);
  const [typing, setTyping] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();

  const select = useCallback((index: number, manual = false) => {
    if (timer.current) clearTimeout(timer.current);
    if (manual) setInteracted(true);
    setActive(index);
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), reduced ? 100 : 750);
  }, [reduced]);

  useEffect(() => {
    if (interacted) return;
    const interval = setInterval(() => setActive(current => (current + 1) % scenarios.length), 6200);
    return () => clearInterval(interval);
  }, [interacted]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const current = scenarios[active];
  return <div className="w-full max-w-[520px] mx-auto">
    <div className="mx-auto w-full max-w-[300px] rounded-[32px] border-[6px] border-[#37312e] bg-[#37312e] phone-shadow sm:max-w-[365px] sm:rounded-[39px] sm:border-[7px]" aria-label="Interactive wedding WhatsApp concierge demonstration">
      <div className="overflow-hidden rounded-[25px] bg-[#EDE7DD] sm:rounded-[31px]">
        <div className="relative flex h-9 items-center justify-between bg-[#F8F5EF] px-6 text-[10px] font-bold text-[#342e29]"><span>9:41</span><span className="absolute left-1/2 top-0 h-[18px] w-[92px] -translate-x-1/2 rounded-b-2xl bg-[#37312e]"/><span>●●● ▰</span></div>
        <div className="flex h-[61px] items-center gap-2 border-b border-[#e5ddd1] bg-[#F8F5EF] px-3">
          <ChevronLeft size={18} className="text-[#3E5641]"/>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d8c6a2] bg-[#f0e3ce] text-[#a37b44]"><Lotus className="h-6 w-6"/></div>
          <div className="min-w-0 flex-1"><div className="flex items-center gap-1 truncate text-[11px] font-bold tracking-[-.02em]">Aanya &amp; Kabir&apos;s Wedding <span className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#3E5641] text-white"><Check size={8} strokeWidth={3}/></span></div><div className="text-[9px] text-[#63806a]">Online • Replying to 240 guests</div></div>
          <MoreVertical size={17} className="text-[#796c62]"/>
        </div>
        <div className="relative h-[310px] overflow-hidden px-3 py-3 sm:h-[405px] sm:py-4" style={{ backgroundImage:"radial-gradient(#d6cabd 0.6px, transparent 0.6px)", backgroundSize:"16px 16px" }}>
          <div className="mx-auto mb-5 w-fit rounded-sm bg-[#fff9eb] px-3 py-1 text-[9px] text-[#8d8174] shadow-sm">TODAY</div>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .35 }}>
              {current.guest && <div className="mb-3 ml-auto w-fit max-w-[83%] rounded-xl rounded-tr-sm bg-[#DCF0D8] px-3 py-2.5 text-[10px] leading-[1.35] text-[#2f362e] shadow-sm sm:text-[11px] sm:leading-[1.5]"><div>{current.guest}</div><div className="mt-1 text-right text-[8px] text-[#718d76]">{current.time} ✓✓</div></div>}
              <div className="w-fit max-w-[88%] rounded-xl rounded-tl-sm bg-[#FFFDF9] px-3 py-2.5 text-[10px] leading-[1.35] text-[#342d29] shadow-sm sm:text-[11px] sm:leading-[1.5]">
                {typing ? <div className="flex h-6 items-center gap-1" aria-label="Concierge is typing"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8da18c]"/><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8da18c]" style={{animationDelay:".12s"}}/><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8da18c]" style={{animationDelay:".24s"}}/></div> : <><div>{current.reply}</div><div className="mt-1 text-right text-[8px] text-[#9b9088]">{current.time}</div></>}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex h-14 items-center gap-2 border-t border-[#e2d9cd] bg-[#F8F5EF] px-3"><div className="flex flex-1 items-center justify-between rounded-full bg-white px-3 py-2 text-[10px] text-[#aaa098]"><span>Message</span><span className="flex gap-2"><Paperclip size={14}/><Camera size={14}/></span></div><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3E5641] text-white"><Volume2 size={14}/></div></div>
      </div>
    </div>
    <div className="mx-auto mt-5 max-w-[365px] text-center sm:mt-7"><p className="eyebrow mb-2 sm:mb-3">Tap a guest moment</p><div className="grid grid-cols-2 gap-2 sm:gap-2.5">{scenarios.map((scenario, index) => <button key={scenario.label} type="button" onClick={() => select(index, true)} aria-label={scenario.label} aria-pressed={active === index} className={`min-h-[45px] rounded-full border px-3 text-center text-[11px] font-semibold leading-[1.2] transition-colors sm:min-h-[58px] sm:text-left sm:text-xs ${active === index ? "border-[#8C3B2B] bg-[#8C3B2B] text-white shadow-md" : "border-[#E2D7CA] bg-[#FFFDF9] text-[#4a4039] hover:border-[#B8924A]"}`}><span className="mr-1">{scenario.icon}</span><span className="sm:hidden">{scenario.shortLabel}</span><span className="hidden sm:inline">{scenario.label}</span></button>)}</div></div>
  </div>;
}

const pillars = [
  { number:"01", icon:Hotel, title:"Tailored arrival & stay", short:"Rooms, drivers & venue pins.", description:<>Every guest receives only <em>their</em> flight details, chauffeur contact, hotel room number, and one-tap Google Maps venue pins—never a confusing 20-page PDF.</> },
  { number:"02", icon:CalendarDays, title:"Gentle live announcements", short:"Timely changes, gently shared.", description:<>Schedule shifts, haldi dress codes, and ceremony reminders delivered softly to the right guests at the right moment.</> },
  { number:"03", icon:Heart, title:"Warm introductions", short:"Family faces, familiar stories.", description:<>Help both sides of the family actually mingle with tasteful relation tags—<em>“Bride&apos;s Nani”</em>, <em>“Groom&apos;s childhood best friend”</em>—and fun conversation starters.</> },
  { number:"04", icon:Camera, title:"Instant selfie photo vault", short:"Their candids, in a moment.", description:<>Everyone uploads their candids to one shared space. Guests simply drop a selfie on WhatsApp and receive every photo they appear in within seconds.</> },
];

type FormFields = { name:string; whatsapp:string; role:string; wedding:string; chaos:string; website:string };
const initialFields:FormFields = { name:"", whatsapp:"+91 ", role:"", wedding:"", chaos:"", website:"" };
const roles = ["Bride or Groom", "Sibling / Family", "Wedding Planner", "Just Exploring"];

function Waitlist() {
  const [fields, setFields] = useState<FormFields>(initialFields);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState("");
  const update = (key:keyof FormFields, value:string) => setFields(previous => ({ ...previous, [key]:value }));
  const submit = async (event:FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!fields.role) { setError("Please choose the role that feels closest to yours."); return; }
    setSubmitting(true);
    try {
      const response = await fetch("/api/waitlist", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(fields) });
      const result: { error?:string } = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't save your details just now. Please try again.");
      setConfirmed(fields.name.trim().split(/\s+/)[0]);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again."); }
    finally { setSubmitting(false); }
  };
  const shareText = encodeURIComponent("I found Rivaaz—a personal WhatsApp concierge for wedding guests. Thought you might love this for our celebration: " + (typeof window !== "undefined" ? window.location.origin : "https://rivaaz.example"));
  return <section id="waitlist" className="scroll-mt-8 px-4 py-12 sm:py-24"><div className="mx-auto max-w-[790px] border border-[#d8c197] bg-[#FFFDF9] p-2 shadow-[0_25px_65px_rgba(72,46,25,.07)]"><div className="relative border border-[#E6DDD0] px-6 py-9 sm:px-12 sm:py-14"><span className="absolute left-3 top-3 h-7 w-7 border-l border-t border-[#B8924A]"/><span className="absolute right-3 top-3 h-7 w-7 border-r border-t border-[#B8924A]"/><span className="absolute bottom-3 left-3 h-7 w-7 border-b border-l border-[#B8924A]"/><span className="absolute bottom-3 right-3 h-7 w-7 border-b border-r border-[#B8924A]"/>
    {confirmed ? <div className="py-10 text-center" role="status"><div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#eff2e9] text-[#3E5641]"><Check size={25}/></div><p className="eyebrow mb-4">An invitation is on its way</p><h2 className="display text-[clamp(2.6rem,6vw,4.3rem)] leading-[.98]">You&apos;re on the founding list,<br/><em className="text-[#8C3B2B]">{confirmed}.</em></h2><p className="mx-auto mt-5 max-w-md text-sm text-[#6B5E55]">Thank you for sharing your celebration with us. We&apos;ll be in touch on WhatsApp soon.</p><a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><MessageCircle size={17}/> Share with your Partner or Wedding Planner</a></div> : <>
      <div className="text-center"><p className="eyebrow">A personal invitation</p><h2 className="display mx-auto mt-3 max-w-[590px] text-[clamp(2.7rem,5.5vw,4.5rem)] leading-[.98] tracking-[-.035em]">Bring Rivaaz to an <em className="text-[#8C3B2B]">upcoming celebration</em></h2><p className="mx-auto mt-5 max-w-[520px] text-[13px] leading-7 text-[#6B5E55] sm:text-sm">We are onboarding our founding cohort of 2026–2027 weddings. Share a few details below and we&apos;ll reach out on WhatsApp.</p></div>
      <ArchDivider/>
      <form onSubmit={submit} className="mx-auto mt-3 max-w-[590px] space-y-5"><div className="grid gap-5 sm:grid-cols-2"><label><span className="field-label">Your Name <span className="text-[#8C3B2B]">*</span></span><input className="field" required maxLength={100} autoComplete="name" placeholder="Your name" value={fields.name} onChange={event=>update("name",event.target.value)}/></label><label><span className="field-label">WhatsApp Number <span className="text-[#8C3B2B]">*</span></span><input className="field" required type="tel" inputMode="tel" autoComplete="tel" maxLength={25} placeholder="+91 98765 43210" value={fields.whatsapp} onChange={event=>update("whatsapp",event.target.value)}/></label></div>
        <fieldset><legend className="field-label">Your Role <span className="text-[#8C3B2B]">*</span></legend><div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">{roles.map(role=><button key={role} type="button" aria-pressed={fields.role===role} onClick={()=>update("role",role)} className={`rounded-full border px-2 py-2.5 text-[10px] font-semibold transition-colors sm:px-4 sm:text-xs ${fields.role===role?"border-[#3E5641] bg-[#3E5641] text-white":"border-[#E6DDD0] bg-[#fffefa] text-[#6B5E55] hover:border-[#B8924A]"}`}>{role}</button>)}</div></fieldset>
        <label className="block"><span className="field-label">Wedding Month &amp; City <span className="text-[#8C3B2B]">*</span></span><input className="field" required maxLength={150} placeholder="Feb 2027, Udaipur — ~200 guests" value={fields.wedding} onChange={event=>update("wedding",event.target.value)}/></label>
        <label className="block"><span className="field-label">What wedding chaos would you love to eliminate first? <span className="font-normal text-[#9b8b7e]">(optional)</span></span><textarea className="field min-h-[78px] resize-y" maxLength={500} placeholder="e.g., Sharing room numbers & collecting guest photos..." value={fields.chaos} onChange={event=>update("chaos",event.target.value)}/></label>
        <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={fields.website} onChange={event=>update("website",event.target.value)}/></label></div>
        {error && <p role="alert" className="text-sm text-[#8C3B2B]">{error}</p>}
        <div className="pt-1 text-center"><button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto sm:min-w-[270px]">{submitting?"Sending your RSVP…":"Request Early Access"}<ArrowRight size={16}/></button><p className="mt-3 text-[11px] text-[#9b8b7e]">A thoughtful note on WhatsApp. Nothing more.</p></div>
      </form></>}
    </div></div></section>;
}

function WelcomeInvitation() {
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), reduced ? 100 : 1700);
    return () => clearTimeout(timer);
  }, [reduced]);
  return <AnimatePresence>{visible && <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#FAF6F0]/95 px-5" initial={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:reduced ? .01 : .32, ease:"easeOut" }}><motion.div initial={reduced ? false : { opacity:0, y:10, scale:.96 }} animate={{ opacity:1, y:0, scale:1 }} transition={{ duration:.35, ease:[.22,1,.36,1] }} className="relative w-full max-w-[340px] border border-[#B8924A] bg-[#FFFDF9] px-7 py-8 text-center shadow-[0_20px_50px_rgba(72,46,25,.12)]"><span className="absolute left-2 top-2 h-5 w-5 border-l border-t border-[#B8924A]"/><span className="absolute right-2 top-2 h-5 w-5 border-r border-t border-[#B8924A]"/><span className="absolute bottom-2 left-2 h-5 w-5 border-b border-l border-[#B8924A]"/><span className="absolute bottom-2 right-2 h-5 w-5 border-b border-r border-[#B8924A]"/><Lotus className="mx-auto h-10 w-10 text-[#B8924A]"/><p className="eyebrow mt-3">A personal invitation</p><p className="welcome-type display mx-auto mt-2 w-fit text-[2.45rem] italic leading-none text-[#8C3B2B]">Welcome to Rivaaz.</p><p className="mt-4 text-[11px] tracking-[.08em] text-[#6B5E55]">Your celebration begins here.</p></motion.div></motion.div>}</AnimatePresence>;
}

export default function Home() {
  return <main><WelcomeInvitation/>
    <header className="container-page flex h-[78px] items-center justify-between border-b border-[#E6DDD0] sm:h-[92px]"><a href="#top" className="flex items-center gap-2 text-[#231F1D]" aria-label="Rivaaz, back to top"><Lotus className="h-8 w-8 text-[#B8924A]"/><span className="display text-[32px] leading-none tracking-[-.04em]">Rivaaz</span></a><a href="#waitlist" className="rounded-full border border-[#d9c8b8] px-4 py-2.5 text-[10px] font-bold text-[#8C3B2B] transition-colors hover:bg-[#f4e9dd] sm:px-5 sm:text-xs">Request Early Access</a></header>
    <section id="top" className="container-page grid items-center gap-8 pb-12 pt-10 sm:gap-12 sm:pb-24 sm:pt-14 lg:grid-cols-[1fr_.94fr] lg:gap-14 lg:pb-28 lg:pt-24"><Reveal className="max-w-[615px]"><p className="eyebrow max-w-[440px]">For couples, families &amp; planners <span className="mx-1">•</span> Zero apps to download</p><h1 className="display mt-4 text-[clamp(3rem,7.3vw,6.25rem)] leading-[.9] tracking-[-.045em] sm:mt-6">Be present at your <em className="text-[#8C3B2B]">own wedding.</em> Leave the 500 questions to us.</h1><div className="mt-5 h-px w-20 bg-[#B8924A] sm:mt-8"/><p className="mt-4 max-w-[525px] text-[13px] leading-[1.7] text-[#6B5E55] sm:mt-7 sm:text-[15px] sm:leading-[1.9]">A warm, personal WhatsApp concierge for every guest—sharing their room number, cab pickup, live ceremony updates, family introductions, and candid photos the moment they send a selfie.</p><a className="btn-primary mt-5 sm:mt-8" href="#waitlist">Reserve Your Wedding Date <ArrowRight size={17}/></a><p className="mt-3 flex items-center gap-2 text-[10px] text-[#817165] sm:mt-4 sm:text-[11px]"><Check size={13} className="text-[#3E5641]"/> No apps for elders to install. Works right inside WhatsApp.</p><div className="mt-7 grid grid-cols-2 gap-px overflow-hidden border border-[#E0D4C5] bg-[#E0D4C5] lg:hidden">{pillars.map(pillar=><div key={pillar.number} className="flex min-h-[86px] flex-col justify-center bg-[#FFFDF9] p-3"><pillar.icon size={20} strokeWidth={1.4} className="mb-1.5 text-[#8C3B2B]"/><span className="text-[11px] font-semibold leading-[1.3] text-[#342d29]">{pillar.title}</span></div>)}</div></Reveal><Reveal className="hidden lg:block" delay={.15}><ChatSimulator/></Reveal></section>
    <section className="hidden bg-[#F3ECE1] py-14 lg:block lg:py-24"><div className="container-page"><Reveal className="mx-auto max-w-[670px] text-center"><p className="eyebrow">Every thoughtful detail, handled</p><h2 className="display mt-4 text-[clamp(2.6rem,5.7vw,5rem)] leading-[.97] tracking-[-.035em]">Hospitality your guests will <em className="text-[#8C3B2B]">remember.</em></h2><p className="mx-auto mt-5 max-w-[520px] text-sm leading-7 text-[#6B5E55]">From the first arrival to the last song, each moment feels considered.</p></Reveal><div className="mt-8 grid grid-cols-2 gap-px sm:mt-14 overflow-hidden border border-[#E0D4C5] bg-[#E0D4C5] md:grid-cols-2">{pillars.map((pillar,index)=><Reveal key={pillar.number} className="bg-[#FFFDF9] p-4 sm:p-11" delay={(index%2)*.1}><div className="flex items-start justify-between"><div className="flex h-10 w-10 items-center justify-center sm:h-14 sm:w-14 rounded-full border border-[#decba9] text-[#8C3B2B]"><pillar.icon size={21} strokeWidth={1.3}/></div><span className="display text-xl italic sm:text-3xl text-[#B8924A]">{pillar.number}</span></div><h3 className="display mt-3 text-[1.45rem] leading-[.98] sm:mt-7 sm:text-[2.15rem]">{pillar.title}</h3><p className="mt-2 text-[11px] leading-4 text-[#6B5E55] sm:hidden">{pillar.short}</p><p className="mt-4 hidden max-w-[440px] text-[13px] leading-7 text-[#6B5E55] sm:block">{pillar.description}</p></Reveal>)}</div></div></section>
    <section className="container-page py-12 lg:hidden" aria-label="Try the wedding concierge"><Reveal className="mb-7 text-center"><p className="eyebrow">From a guest&apos;s point of view</p><h2 className="display mt-2 text-[2.8rem] leading-none">A little preview of <em className="text-[#8C3B2B]">Rivaaz.</em></h2></Reveal><ChatSimulator/></section>
    <Waitlist/>
    <section className="container-page py-16 sm:py-28"><Reveal className="mx-auto mb-13 max-w-[690px] text-center"><p className="eyebrow">A little less logistics. A lot more living.</p><h2 className="display mt-4 text-[clamp(3rem,5.7vw,5rem)] leading-[.97] tracking-[-.035em]">Your family belongs on the <em className="text-[#8C3B2B]">dance floor.</em></h2></Reveal><div className="grid border border-[#E6DDD0] md:grid-cols-2"><Reveal className="border-b border-[#E6DDD0] p-8 sm:p-12 md:border-b-0 md:border-r"><span className="eyebrow text-[#9a8374]">Without Rivaaz</span><h3 className="display mt-5 text-[2.5rem] leading-none">The familiar frenzy</h3><p className="mt-5 max-w-md text-sm leading-8 text-[#6B5E55]">Four chaotic WhatsApp groups, uncles calling the bride&apos;s brother for room keys, outstation guests missing cab pickups, and 4,000 raw photographer photos lost in a Google Drive link nobody opens.</p></Reveal><Reveal className="bg-[#FFFDF9] p-8 sm:p-12" delay={.12}><span className="eyebrow text-[#3E5641]">With Rivaaz</span><h3 className="display mt-5 text-[2.5rem] leading-none">A quieter kind of joy</h3><p className="mt-5 max-w-md text-sm leading-8 text-[#6B5E55]">One calm, personal WhatsApp thread that knows every guest by name—guiding them from airport arrival to their exact candid photos, while your family stays on the dance floor.</p></Reveal></div></section>
    <footer className="mt-9 border-t border-[#E6DDD0] bg-[#F3ECE1] py-12"><div className="container-page flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left"><div><div className="flex items-center justify-center gap-2 sm:justify-start"><Lotus className="h-7 w-7 text-[#B8924A]"/><span className="display text-[29px] leading-none">Rivaaz</span></div><p className="mt-2 text-xs text-[#6B5E55]">Crafted with care for unhurried celebrations.</p></div><div className="text-xs text-[#6B5E55]"><a className="hover:text-[#8C3B2B] hover:underline" href="mailto:hello@rivaaz.in">hello@rivaaz.in</a><span className="mx-3 text-[#B8924A]">•</span><span>© {new Date().getFullYear()} Rivaaz</span></div></div></footer>
  </main>;
}
