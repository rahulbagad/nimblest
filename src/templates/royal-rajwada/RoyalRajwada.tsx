"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from "react"
import type { WeddingData } from "../types"
import { Calendar, Clock, MapPin, Phone, Navigation, Check, X } from "lucide-react"

interface RoyalRajwadaProps {
  data: WeddingData
  weddingId?: string
}

/* ────────────────────────────────────────────────────────────
   PARTICLES – gold dust on the envelope screen
   ──────────────────────────────────────────────────────────── */
function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        duration: `${3 + Math.random() * 4}s`,
        size: `${2 + Math.random() * 4}px`,
      })),
    [],
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full opacity-0 animate-[particleFade_var(--dur)_ease-in-out_var(--delay)_infinite]"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: "#D4AF37",
              "--delay": p.delay,
              "--dur": p.duration,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   SCROLL REVEAL HOOK
   ──────────────────────────────────────────────────────────── */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.unobserve(el)
        }
      },
      { threshold, rootMargin: "0px 0px -30px 0px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, visible }
}

/* ────────────────────────────────────────────────────────────
   COUNTDOWN HOOK
   ──────────────────────────────────────────────────────────── */
function useCountdown(targetDate: string | undefined) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    if (!targetDate) return
    const target = new Date(targetDate).getTime()
    const tick = () => {
      const diff = Math.max(0, target - Date.now())
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  return time
}

/* ────────────────────────────────────────────────────────────
   SECTION HEADER
   ──────────────────────────────────────────────────────────── */
function SectionHeader({ icon, title, sub }: { icon: string; title: string; sub?: string }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <span className="text-3xl block mb-3">{icon}</span>
      <h2 className="font-[Cormorant_Garamond,serif] text-[clamp(1.8rem,4vw,2.5rem)] font-normal text-[#2C1810] mb-2">
        {title}
      </h2>
      <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-3" />
      {sub && <p className="text-[0.95rem] text-[#8B7B70] font-light">{sub}</p>}
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   DIVIDER ORNAMENT
   ──────────────────────────────────────────────────────────── */
function Divider({ icon, light }: { icon: string; light?: boolean }) {
  const opacity = light ? "opacity-30" : "opacity-40"
  return (
    <div className="flex items-center justify-center gap-4 my-6">
      <span className={`w-20 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent ${opacity}`} />
      <span className="text-[#D4AF37] text-sm opacity-60">{icon}</span>
      <span className={`w-20 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent ${opacity}`} />
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ──────────────────────────────────────────────────────────── */
export function RoyalRajwada({ data, weddingId }: RoyalRajwadaProps) {
  const {
    brideName,
    groomName,
    weddingDate,
    events,
    photos,
    venue,
    storyText,
  } = data

  /* ── State ── */
  const [envelopeOpen, setEnvelopeOpen] = useState(false)
  const [sealFading, setSealFading] = useState(false)
  const [envelopeAnimating, setEnvelopeAnimating] = useState(false)
  const [envelopeOpening, setEnvelopeOpening] = useState(false)
  const [invitationVisible, setInvitationVisible] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false)
  const [rsvpResponse, setRsvpResponse] = useState<"accept" | "decline" | null>(null)
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false)

  /* ── RSVP form state ── */
  const [guestName, setGuestName] = useState("")
  const [guestPhone, setGuestPhone] = useState("")
  const [guestCount, setGuestCount] = useState("2")
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    events.filter((e) => e.name.toLowerCase().includes("wedding") || e.name.toLowerCase().includes("reception")).map((e) => e.id),
  )
  const [dietary, setDietary] = useState("none")
  const [wishes, setWishes] = useState("")

  const audioRef = useRef<HTMLAudioElement>(null)

  /* ── Parse date parts ── */
  const dateObj = weddingDate ? new Date(weddingDate) : null
  const dayName = dateObj?.toLocaleDateString("en-US", { weekday: "long" }) ?? ""
  const dayNum = dateObj?.getDate().toString() ?? ""
  const monthYear = dateObj
    ? `${dateObj.toLocaleDateString("en-US", { month: "long" })} ${dateObj.getFullYear()}`
    : ""
  const formattedShort = dateObj
    ? `${dayNum.padStart(2, "0")} · ${String(dateObj.getMonth() + 1).padStart(2, "0")} · ${dateObj.getFullYear()}`
    : ""

  const countdown = useCountdown(weddingDate)
  const brideInitial = brideName.charAt(0)
  const groomInitial = groomName.charAt(0)

  /* ── Envelope open handler ── */
  const handleOpenEnvelope = useCallback(() => {
    if (sealFading) return
    setSealFading(true)
    setTimeout(() => {
      setEnvelopeAnimating(true)
      setTimeout(() => setEnvelopeOpening(true), 800)
      setTimeout(() => {
        setEnvelopeOpen(true)
        setInvitationVisible(true)
        document.body.style.overflow = ""
        if (audioRef.current) {
          audioRef.current.volume = 0.3
          audioRef.current.play().then(() => setMusicPlaying(true)).catch(() => {})
        }
      }, 2400)
    }, 600)
  }, [sealFading])

  /* Lock scroll when envelope is shown */
  useEffect(() => {
    if (!envelopeOpen) document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = "" }
  }, [envelopeOpen])

  /* ── Music toggle ── */
  const toggleMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (musicPlaying) {
      audio.pause()
      setMusicPlaying(false)
    } else {
      audio.play().then(() => setMusicPlaying(true)).catch(() => {})
    }
  }, [musicPlaying])

  /* ── RSVP submit ── */
  const handleRsvp = useCallback(
    async (response: "accept" | "decline") => {
      setRsvpSubmitting(true)
      const body = {
        name: guestName,
        phone: guestPhone,
        guestCount: parseInt(guestCount),
        events: selectedEvents,
        dietary,
        wishes,
        response,
      }
      try {
        const id = weddingId ?? data.slug ?? ""
        await fetch(`/api/rsvp/${id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })
      } catch {
        // silently continue – show success regardless for UX
      }
      setRsvpResponse(response)
      setRsvpSubmitted(true)
      setRsvpSubmitting(false)
    },
    [guestName, guestPhone, guestCount, selectedEvents, dietary, wishes, weddingId, data.slug],
  )

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]))
  }

  /* ── Default story items ── */
  const storyItems = storyText
    ? [{ year: "", title: "Our Story", text: storyText }]
    : [
        { year: "2019", title: "First Meeting", text: "A chance encounter brought two souls together. One smile, and we knew something beautiful had begun." },
        { year: "2021", title: "The First Date", text: "Over conversations and laughter, hours felt like minutes. We talked about everything and nothing." },
        { year: "2023", title: "Falling Deeper", text: "Through late-night calls, weekend getaways, and supporting each other's dreams — our love grew stronger." },
        { year: "2025", title: "The Proposal", text: "Under the stars, the most important question was asked, and through happy tears, the answer was forever." },
        { year: "2026", title: "Forever Begins", text: "And now, we begin the most beautiful chapter — together, surrounded by the people we love most." },
      ]

  /* ── Gallery defaults ── */
  const galleryGradients = [
    "from-[#D4AF37] to-[#8B6914]",
    "from-[#8B1A1A] to-[#5C0E0E]",
    "from-[#C2185B] to-[#880E4F]",
    "from-[#FF6B35] to-[#D4AF37]",
    "from-[#2D5016] to-[#4A7C25]",
    "from-[#1a1a2e] to-[#3a3a5e]",
  ]
  const galleryLabels = ["Pre-wedding Shoot", "Special Evening", "The Ring Moment", "Together Forever", "Palace Garden", "Under the Stars"]

  /* ── Travel info ── */
  const travelCards = [
    { icon: "🛩️", title: "By Air", text: "The nearest airport is a short drive from the venue. Pre-paid taxis available." },
    { icon: "🚂", title: "By Train", text: "The nearest railway station is well-connected to major cities." },
    { icon: "🏨", title: "Accommodation", text: "Special rates arranged at nearby hotels. Contact us for bookings." },
    { icon: "🚗", title: "Local Transport", text: "Complimentary shuttle from hotel to venue on all event days." },
  ]

  return (
    <>
      {/* ── Keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Great+Vibes&family=Poppins:wght@300;400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');
        @keyframes particleFade{0%,100%{opacity:0;transform:translateY(0) scale(0)}50%{opacity:.6;transform:translateY(-100px) scale(1)}}
        @keyframes sealPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
        @keyframes hintPulse{0%,100%{opacity:.4}50%{opacity:.8}}
        @keyframes ringPulse{0%,100%{transform:scale(1);opacity:.3}50%{transform:scale(1.3);opacity:0}}
        @keyframes scrollBounce{0%,100%{transform:rotate(45deg) translateY(0);opacity:.4}50%{transform:rotate(45deg) translateY(8px);opacity:1}}
        @keyframes rotateSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes heartBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
        @keyframes musicBar{0%,100%{height:4px}50%{height:18px}}
        @keyframes pinBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      {/* ── Hidden Audio ── */}
      <audio ref={audioRef} loop preload="auto">
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* ══════════════════════════════════════════════════════════
          ENVELOPE SCREEN
         ══════════════════════════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[9999] bg-[#3D0A10] flex flex-col items-center justify-center cursor-pointer transition-all duration-700 ${envelopeOpen ? "opacity-0 invisible pointer-events-none" : ""}`}
        onClick={handleOpenEnvelope}
      >
        {/* bg pattern */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(circle at 15% 15%,rgba(212,175,55,.08) 0%,transparent 40%),radial-gradient(circle at 85% 85%,rgba(212,175,55,.06) 0%,transparent 40%),radial-gradient(circle at 50% 50%,rgba(212,175,55,.03) 0%,transparent 60%)",
        }} />
        <Particles />

        {/* Wax Seal */}
        <div className="relative z-10">
          {!envelopeAnimating && (
            <div
              className={`text-center transition-all duration-500 ${sealFading ? "scale-50 opacity-0" : "animate-[sealPulse_3s_ease-in-out_infinite]"}`}
            >
              <div
                className="w-[140px] h-[140px] rounded-full flex items-center justify-center mx-auto mb-4 relative"
                style={{
                  background: "radial-gradient(circle at 35% 35%,#c0392b,#8B0000,#5C0000)",
                  boxShadow: "0 4px 20px rgba(0,0,0,.4),0 0 40px rgba(212,175,55,.15),inset 0 -3px 8px rgba(0,0,0,.3),inset 0 3px 8px rgba(255,255,255,.1)",
                }}
              >
                <div className="absolute inset-[6px] border border-[rgba(212,175,55,0.4)] rounded-full" />
                <div className="absolute inset-3 border border-dashed border-[rgba(212,175,55,0.25)] rounded-full" />
                <div className="w-20 h-20 rounded-full border-[1.5px] border-[rgba(212,175,55,0.5)] flex items-center justify-center">
                  <span className="font-[Great_Vibes,cursive] text-2xl text-[#D4AF37]" style={{ textShadow: "0 1px 3px rgba(0,0,0,.3)" }}>
                    {brideInitial} & {groomInitial}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[rgba(212,175,55,0.7)] tracking-[3px] uppercase font-light">Tap to Open</p>
            </div>
          )}

          {/* Envelope Animation */}
          {envelopeAnimating && (
            <div className="w-80 h-[220px] relative mx-auto animate-[fadeInUp_.6s_ease_both]">
              <div className="w-full h-full rounded bg-gradient-to-b from-[#FFF5E6] to-[#FFE8CC] shadow-[0_8px_40px_rgba(0,0,0,.3)] relative overflow-hidden">
                <div className="absolute inset-2 border border-[rgba(212,175,55,0.2)] rounded-sm" />
              </div>
              {/* Flap */}
              <div
                className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#FFE8CC] to-[#FFF5E6] z-10 origin-top shadow-[0_2px_8px_rgba(0,0,0,.1)] transition-transform duration-700"
                style={{
                  clipPath: "polygon(0 0,50% 100%,100% 0)",
                  transform: envelopeOpening ? "rotateX(180deg)" : "rotateX(0deg)",
                }}
              />
              {/* Card sliding up */}
              <div
                className="absolute bottom-[10px] left-[10px] right-[10px] h-[180px] z-[1] transition-transform duration-700"
                style={{
                  transitionDelay: "0.4s",
                  transform: envelopeOpening ? "translateY(-120px)" : "translateY(0)",
                }}
              >
                <div className="w-full h-full rounded bg-gradient-to-br from-[#6B0F1A] to-[#3D0A10] flex flex-col items-center justify-center text-[#D4AF37] p-5 relative overflow-hidden">
                  <div className="absolute inset-[6px] border border-[rgba(212,175,55,0.3)] rounded-sm" />
                  <div className="absolute w-[200px] h-[200px] border border-[rgba(212,175,55,0.08)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  <p className="font-[Noto_Sans_Devanagari,sans-serif] text-sm opacity-70 mb-2 tracking-wide relative">शुभ विवाह</p>
                  <p className="font-[Great_Vibes,cursive] text-2xl relative">{brideName} & {groomName}</p>
                  <p className="text-xs tracking-[4px] opacity-60 mt-2 relative">{formattedShort}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Hint */}
        {!envelopeAnimating && (
          <p className="absolute bottom-[60px] text-[rgba(255,255,255,0.4)] text-sm flex items-center gap-2 animate-[hintPulse_2s_ease-in-out_infinite]">
            <span className="text-lg">🪷</span>
            Tap the seal to unveil the invitation
          </p>
        )}
      </div>

      {/* ══════════════════════════════════════════════════════════
          MUSIC TOGGLE
         ══════════════════════════════════════════════════════════ */}
      <button
        onClick={toggleMusic}
        aria-label="Toggle music"
        className={`fixed bottom-6 right-6 z-[1000] w-[50px] h-[50px] rounded-full bg-[#6B0F1A] border-2 border-[rgba(212,175,55,0.4)] flex items-center justify-center gap-0.5 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,.3)] hover:scale-110 hover:border-[#D4AF37] ${invitationVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        <div className="flex items-end gap-[3px] h-[18px]">
          {[8, 14, 10, 16].map((h, i) => (
            <span
              key={i}
              className="w-[3px] bg-[#D4AF37] rounded-sm transition-all"
              style={{
                height: musicPlaying ? undefined : "4px",
                animation: musicPlaying ? `musicBar 0.8s ease-in-out infinite ${i * 0.1}s` : "none",
              }}
            />
          ))}
        </div>
      </button>

      {/* ══════════════════════════════════════════════════════════
          MAIN INVITATION
         ══════════════════════════════════════════════════════════ */}
      <main className={`transition-opacity duration-1000 delay-500 ${invitationVisible ? "opacity-100" : "opacity-0"}`}>

        {/* ── HERO ── */}
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden text-center px-6 py-16" style={{ background: "linear-gradient(180deg,#3D0A10 0%,#6B0F1A 50%,#3D0A10 100%)" }}>
          {/* Mandala decorations */}
          <div className="absolute w-[500px] h-[500px] rounded-full border border-[rgba(212,175,55,0.06)] -top-[200px] -left-[200px] animate-[rotateSlow_120s_linear_infinite] pointer-events-none">
            <div className="absolute inset-[30px] border border-[rgba(212,175,55,0.05)] rounded-full" />
            <div className="absolute inset-[60px] border border-dashed border-[rgba(212,175,55,0.04)] rounded-full" />
          </div>
          <div className="absolute w-[500px] h-[500px] rounded-full border border-[rgba(212,175,55,0.06)] -bottom-[200px] -right-[200px] animate-[rotateSlow_120s_linear_infinite_reverse] pointer-events-none">
            <div className="absolute inset-[30px] border border-[rgba(212,175,55,0.05)] rounded-full" />
            <div className="absolute inset-[60px] border border-dashed border-[rgba(212,175,55,0.04)] rounded-full" />
          </div>

          {/* Corner ornaments */}
          {[
            "top-5 left-5 before:top-0 before:left-0 before:w-10 before:h-px after:top-0 after:left-0 after:w-px after:h-10",
            "top-5 right-5 before:top-0 before:right-0 before:w-10 before:h-px after:top-0 after:right-0 after:w-px after:h-10",
            "bottom-5 left-5 before:bottom-0 before:left-0 before:w-10 before:h-px after:bottom-0 after:left-0 after:w-px after:h-10",
            "bottom-5 right-5 before:bottom-0 before:right-0 before:w-10 before:h-px after:bottom-0 after:right-0 after:w-px after:h-10",
          ].map((cls, i) => (
            <div key={i} className={`absolute w-20 h-20 pointer-events-none before:content-[''] before:absolute before:bg-[#D4AF37] before:opacity-15 after:content-[''] after:absolute after:bg-[#D4AF37] after:opacity-15 ${cls}`} />
          ))}

          <div className="relative z-10 max-w-[600px]">
            <div className="text-4xl text-[#D4AF37] opacity-50 mb-1 font-[Noto_Sans_Devanagari,sans-serif]">ॐ</div>
            <p className="font-[Noto_Sans_Devanagari,sans-serif] text-base text-[#D4AF37] opacity-60 tracking-wide mb-5">श्री गणेशाय नमः</p>
            <Divider icon="✦" />
            <p className="font-[Cormorant_Garamond,serif] text-lg text-[rgba(255,255,255,0.7)] font-normal mb-2 tracking-wide">
              {data.tagline ?? "Cordially invite you to the wedding celebration"}
            </p>

            {/* Couple Names */}
            <div className="my-4">
              <h1 className="font-[Great_Vibes,cursive] text-[clamp(3.5rem,10vw,5.5rem)] text-[#D4AF37] leading-none" style={{ textShadow: "0 2px 20px rgba(212,175,55,.3)" }}>
                {brideName}
              </h1>
              <div className="inline-flex items-center justify-center w-[50px] h-[50px] my-2 relative">
                <div className="absolute w-[50px] h-[50px] border border-[rgba(212,175,55,0.25)] rounded-full animate-[ringPulse_3s_ease-in-out_infinite]" />
                <span className="font-[Cormorant_Garamond,serif] text-xl text-[#D4AF37] relative z-10">&</span>
              </div>
              <h1 className="font-[Great_Vibes,cursive] text-[clamp(3.5rem,10vw,5.5rem)] text-[#D4AF37] leading-none" style={{ textShadow: "0 2px 20px rgba(212,175,55,.3)" }}>
                {groomName}
              </h1>
            </div>

            <Divider icon="❋" />

            {/* Date Display */}
            {dateObj && (
              <div className="my-4 flex flex-col items-center gap-0.5">
                <span className="text-sm text-[rgba(255,255,255,0.5)] uppercase tracking-[4px] font-light">{dayName}</span>
                <span className="font-[Cormorant_Garamond,serif] text-[5rem] max-sm:text-[3.5rem] font-light text-[#D4AF37] leading-none" style={{ textShadow: "0 2px 15px rgba(212,175,55,.2)" }}>
                  {dayNum}
                </span>
                <span className="text-sm text-[rgba(255,255,255,0.5)] uppercase tracking-[4px] font-light">{monthYear}</span>
              </div>
            )}

            {venue && (
              <p className="mt-3 text-sm text-[rgba(255,255,255,0.4)] tracking-[3px] uppercase font-light">
                {venue.name}
              </p>
            )}
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 flex flex-col items-center gap-2">
            <div className="w-5 h-5 border-r border-b border-[rgba(212,175,55,0.4)] rotate-45 animate-[scrollBounce_2s_ease-in-out_infinite]" />
            <span className="text-[0.7rem] text-[rgba(255,255,255,0.3)] tracking-widest uppercase">Scroll to explore</span>
          </div>
        </section>

        {/* ── COUNTDOWN ── */}
        <section className="py-20 px-6 text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg,#6B0F1A,#3D0A10)" }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(circle at 20% 50%,rgba(212,175,55,.06),transparent 50%),radial-gradient(circle at 80% 50%,rgba(212,175,55,.04),transparent 50%)",
          }} />
          <p className="font-[Cormorant_Garamond,serif] text-xl italic text-[rgba(255,255,255,0.5)] mb-8 relative">
            Counting down to our forever
          </p>
          <div className="flex items-center justify-center gap-3 max-sm:gap-2 relative">
            {[
              { value: String(countdown.days).padStart(3, "0"), label: "Days" },
              { value: String(countdown.hours).padStart(2, "0"), label: "Hours" },
              { value: String(countdown.minutes).padStart(2, "0"), label: "Minutes" },
              { value: String(countdown.seconds).padStart(2, "0"), label: "Seconds" },
            ].map((unit, i) => (
              <div key={unit.label} className="flex items-center gap-3 max-sm:gap-2">
                {i > 0 && (
                  <span className="font-[Cormorant_Garamond,serif] text-4xl max-sm:text-2xl text-[rgba(212,175,55,0.3)] -mb-5">:</span>
                )}
                <div className="text-center">
                  <span className="font-[Cormorant_Garamond,serif] text-[clamp(2.5rem,6vw,4rem)] font-light text-[#D4AF37] block leading-none min-w-[70px]" style={{ textShadow: "0 2px 10px rgba(212,175,55,.2)" }}>
                    {unit.value}
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-[3px] text-[rgba(255,255,255,0.4)] mt-2 block font-light">
                    {unit.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── OUR STORY ── */}
        <section className="bg-[#FFF9F0] py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader icon="💕" title="Our Love Story" />
            <div className="relative max-w-[600px] mx-auto">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FFF5D4] via-[#D4AF37] to-[#FFF5D4]" />

              {storyItems.map((item, idx) => {
                const isLast = idx === storyItems.length - 1
                return <StoryItem key={idx} item={item} isLast={isLast} />
              })}
            </div>
          </div>
        </section>

        {/* ── EVENTS ── */}
        <section className="bg-white py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader icon="🎊" title="Wedding Celebrations" sub="Join us for each joyous occasion" />
            <div className="flex flex-col gap-5">
              {events.map((evt) => (
                <EventCard key={evt.id} event={evt} />
              ))}
            </div>
          </div>
        </section>

        {/* ── VENUE ── */}
        {venue && (
          <section className="bg-[#FFF9F0] py-24 px-6">
            <div className="max-w-[900px] mx-auto">
              <SectionHeader icon="🏰" title="The Venue" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Info card */}
                <div className="p-8 bg-white rounded-2xl border border-[rgba(212,175,55,0.1)]">
                  <h3 className="font-[Cormorant_Garamond,serif] text-2xl font-semibold mb-1.5">{venue.name}</h3>
                  <p className="text-sm italic text-[#8B7B70] mb-6">Where dreams come true</p>
                  <div className="mb-6 space-y-3.5">
                    <div className="flex gap-3 items-start text-sm text-[#5A4035]">
                      <MapPin className="w-[18px] h-[18px] flex-shrink-0 mt-0.5 text-[#A88A2A]" />
                      <span>{venue.address}</span>
                    </div>
                    {venue.phone && (
                      <div className="flex gap-3 items-start text-sm text-[#5A4035]">
                        <Phone className="w-[18px] h-[18px] flex-shrink-0 mt-0.5 text-[#A88A2A]" />
                        <span>{venue.phone}</span>
                      </div>
                    )}
                  </div>
                  {venue.mapsLink && (
                    <a
                      href={venue.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-white text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(107,15,26,.3)]"
                      style={{ background: "linear-gradient(135deg,#6B0F1A,#8B1A2B)" }}
                    >
                      <Navigation className="w-[18px] h-[18px]" />
                      Get Directions on Google Maps
                    </a>
                  )}
                </div>

                {/* Map placeholder */}
                <div className="rounded-2xl overflow-hidden">
                  <div className="w-full h-[340px] bg-gradient-to-br from-[#E8E0D0] to-[#D4CCB8] relative flex flex-col items-center justify-center overflow-hidden rounded-2xl">
                    <div className="absolute inset-0">
                      <div className="absolute top-[45%] left-0 right-0 h-1.5 bg-[rgba(255,255,255,0.6)]" />
                      <div className="absolute left-[40%] top-0 bottom-0 w-1.5 bg-[rgba(255,255,255,0.6)]" />
                      <div className="absolute top-[70%] left-[20%] right-[10%] h-1 bg-[rgba(255,255,255,0.3)]" />
                      <div className="absolute left-[65%] top-[10%] bottom-[30%] w-1 bg-[rgba(255,255,255,0.3)]" />
                      <div className="absolute top-[10%] left-[10%] w-1/4 h-[30%] bg-[rgba(180,170,150,0.4)] rounded" />
                      <div className="absolute top-[10%] left-[48%] w-[15%] h-[28%] bg-[rgba(180,170,150,0.4)] rounded" />
                      <div className="absolute top-[55%] left-[10%] w-1/5 h-[12%] bg-[rgba(180,170,150,0.4)] rounded" />
                      <div className="absolute top-1/2 left-[48%] w-1/4 h-[15%] bg-[rgba(180,170,150,0.4)] rounded" />
                      <div className="absolute top-[75%] left-1/2 w-[18%] h-[18%] bg-[rgba(180,170,150,0.4)] rounded" />
                    </div>
                    <span className="text-4xl relative z-10 animate-[pinBounce_2s_ease-in-out_infinite] drop-shadow-md">📍</span>
                    <span className="relative z-10 bg-white px-5 py-2 rounded-full text-xs font-semibold text-[#2C1810] shadow-md mt-3">
                      {venue.name}
                    </span>
                    {venue.mapsLink && (
                      <a
                        href={venue.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-4 right-4 bg-[#6B0F1A] text-white px-4 py-2 rounded-lg text-xs font-medium z-10 hover:scale-105 transition-transform"
                      >
                        Open in Maps →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── GALLERY ── */}
        <section className="bg-white py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader icon="📸" title="Our Gallery" sub="Moments we cherish forever" />
            <div className="grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-4" style={{ gridAutoRows: "200px" }}>
              {(photos.length > 0 ? photos : galleryLabels.map((label, i) => ({ id: String(i), url: "", caption: label }))).map((photo, idx) => (
                <GalleryItem key={photo.id} photo={photo} idx={idx} gradient={galleryGradients[idx % galleryGradients.length]} />
              ))}
            </div>
          </div>
        </section>

        {/* ── RSVP ── */}
        <section className="bg-[#FFF9F0] py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader icon="💌" title="RSVP" sub="Kindly let us know if you can make it" />

            {!rsvpSubmitted ? (
              <form
                className="max-w-[560px] mx-auto"
                onSubmit={(e) => { e.preventDefault(); handleRsvp("accept") }}
              >
                {/* Name */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#2C1810] mb-2">Your Full Name</label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Rajesh Sharma"
                    required
                    className="w-full px-[18px] py-3.5 border-[1.5px] border-[rgba(212,175,55,0.2)] rounded-xl bg-white text-[0.95rem] text-[#2C1810] focus:outline-none focus:border-[#D4AF37] focus:ring-[3px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[Poppins,sans-serif]"
                  />
                </div>

                {/* Phone + Guest count */}
                <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#2C1810] mb-2">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-[18px] py-3.5 border-[1.5px] border-[rgba(212,175,55,0.2)] rounded-xl bg-white text-[0.95rem] text-[#2C1810] focus:outline-none focus:border-[#D4AF37] focus:ring-[3px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[Poppins,sans-serif]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#2C1810] mb-2">Number of Guests</label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full px-[18px] py-3.5 border-[1.5px] border-[rgba(212,175,55,0.2)] rounded-xl bg-white text-[0.95rem] text-[#2C1810] focus:outline-none focus:border-[#D4AF37] focus:ring-[3px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[Poppins,sans-serif] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23888%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_14px_center] pr-10"
                    >
                      {["1", "2", "3", "4", "5+"].map((n) => (
                        <option key={n} value={n}>{n} Guest{n !== "1" ? "s" : ""}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Event checkboxes */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#2C1810] mb-2">Which events will you attend?</label>
                  <div className="flex flex-wrap gap-2.5">
                    {events.map((evt) => {
                      const checked = selectedEvents.includes(evt.id)
                      return (
                        <label
                          key={evt.id}
                          className={`flex items-center gap-2 px-[18px] py-2.5 border-[1.5px] rounded-full cursor-pointer text-sm select-none transition-all ${checked ? "bg-[#FFF5D4] border-[#D4AF37]" : "bg-white border-[rgba(212,175,55,0.15)] hover:border-[#D4AF37]"}`}
                        >
                          <input type="checkbox" className="hidden" checked={checked} onChange={() => toggleEvent(evt.id)} />
                          <span className={`w-[18px] h-[18px] rounded flex items-center justify-center border-2 flex-shrink-0 transition-all ${checked ? "bg-[#D4AF37] border-[#D4AF37]" : "border-[rgba(212,175,55,0.3)]"}`}>
                            {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                          </span>
                          {evt.name}
                        </label>
                      )
                    })}
                  </div>
                </div>

                {/* Dietary */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#2C1810] mb-2">Dietary Requirements</label>
                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full px-[18px] py-3.5 border-[1.5px] border-[rgba(212,175,55,0.2)] rounded-xl bg-white text-[0.95rem] text-[#2C1810] focus:outline-none focus:border-[#D4AF37] focus:ring-[3px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[Poppins,sans-serif] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23888%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_14px_center] pr-10"
                  >
                    <option value="none">No specific requirements</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="jain">Jain</option>
                    <option value="vegan">Vegan</option>
                    <option value="halal">Halal</option>
                    <option value="other">Other (mention in wishes)</option>
                  </select>
                </div>

                {/* Wishes */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#2C1810] mb-2">Your Wishes for the Couple</label>
                  <textarea
                    value={wishes}
                    onChange={(e) => setWishes(e.target.value)}
                    rows={3}
                    placeholder="Write your heartfelt message..."
                    className="w-full px-[18px] py-3.5 border-[1.5px] border-[rgba(212,175,55,0.2)] rounded-xl bg-white text-[0.95rem] text-[#2C1810] focus:outline-none focus:border-[#D4AF37] focus:ring-[3px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[Poppins,sans-serif] resize-y min-h-20"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-2 max-sm:flex-col">
                  <button
                    type="submit"
                    disabled={rsvpSubmitting}
                    className="flex-1 py-4 px-6 rounded-full text-white text-base font-semibold flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(107,15,26,.3)] disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg,#6B0F1A,#8B1A2B)" }}
                  >
                    <span className="text-lg">✓</span>
                    Joyfully Accept
                  </button>
                  <button
                    type="button"
                    disabled={rsvpSubmitting}
                    onClick={() => handleRsvp("decline")}
                    className="flex-1 py-4 px-6 rounded-full bg-white text-[#8B7B70] text-base font-semibold border-2 border-[rgba(0,0,0,0.1)] flex items-center justify-center gap-2.5 transition-all hover:border-[rgba(0,0,0,0.2)] hover:bg-[#f9f9f9] disabled:opacity-60"
                  >
                    <span className="text-lg">✗</span>
                    Regretfully Decline
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-12 animate-[fadeInUp_.8s_ease]">
                <div className="text-5xl mb-4">🪷</div>
                <h3 className="font-[Cormorant_Garamond,serif] text-3xl text-[#2C1810] mb-2">
                  {rsvpResponse === "decline" ? "We'll Miss You!" : "Thank You!"}
                </h3>
                <p className="text-base text-[#8B7B70]">
                  {rsvpResponse === "decline"
                    ? "Thank you for letting us know. We hope to celebrate with you soon!"
                    : "Your response has been recorded. We can't wait to celebrate with you!"}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ── TRAVEL ── */}
        <section className="bg-white py-24 px-6">
          <div className="max-w-[900px] mx-auto">
            <SectionHeader icon="✈️" title="Travel & Stay" />
            <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-5">
              {travelCards.map((card, i) => (
                <TravelCard key={i} {...card} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <section className="text-center relative overflow-hidden py-24 px-6 pb-16" style={{ background: "linear-gradient(180deg,#3D0A10,#0D0507)" }}>
          <div className="absolute w-[600px] h-[600px] border border-[rgba(212,175,55,0.04)] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="absolute inset-10 border border-dashed border-[rgba(212,175,55,0.03)] rounded-full" />
          </div>
          <div className="relative z-10">
            <Divider icon="✦" light />
            <p className="font-[Noto_Sans_Devanagari,sans-serif] text-lg text-[#D4AF37] opacity-70 mb-2">
              आपकी उपस्थिति हमारा आशीर्वाद है
            </p>
            <p className="font-[Cormorant_Garamond,serif] text-lg italic text-[rgba(255,255,255,0.5)] mb-8">
              Your presence is the greatest gift we could ask for
            </p>

            {/* Monogram */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="font-[Great_Vibes,cursive] text-5xl text-[#D4AF37]">{brideInitial}</span>
              <span className="text-2xl animate-[heartBeat_1.5s_ease-in-out_infinite] text-[#D4AF37]">❤</span>
              <span className="font-[Great_Vibes,cursive] text-5xl text-[#D4AF37]">{groomInitial}</span>
            </div>

            {dateObj && (
              <p className="text-sm text-[rgba(255,255,255,0.4)] tracking-[3px] uppercase mb-9">
                {dayNum} {dateObj.toLocaleDateString("en-US", { month: "long" })} {dateObj.getFullYear()}
                {venue ? ` · ${venue.name.split(",")[0]}` : ""}
              </p>
            )}

            {/* Calendar link */}
            <div className="mb-10">
              <p className="text-xs text-[rgba(255,255,255,0.35)] uppercase tracking-widest mb-3">Add to Calendar</p>
              <a
                href={weddingDate ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${brideName} & ${groomName} Wedding`)}&dates=${weddingDate.replace(/[-:]/g, "").split(".")[0]}Z/${weddingDate.replace(/[-:]/g, "").split(".")[0]}Z` : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[rgba(212,175,55,0.3)] rounded-full text-sm text-[#D4AF37] transition-all hover:bg-[rgba(212,175,55,0.1)] hover:border-[#D4AF37]"
              >
                <Calendar className="w-[18px] h-[18px]" />
                Google Calendar
              </a>
            </div>

            <Divider icon="🪷" light />

            <p className="text-xs text-[rgba(255,255,255,0.25)]">
              Made with love by <a href="/" className="text-[#D4AF37] opacity-60 hover:opacity-100 transition-opacity">Nimantran</a>
            </p>
          </div>
        </section>
      </main>
    </>
  )
}

/* ════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ════════════════════════════════════════════════════════════ */

function StoryItem({ item, isLast }: { item: { year: string; title: string; text: string }; isLast: boolean }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`relative pl-[68px] mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"}`}
    >
      <div className={`absolute left-4 top-2 w-[18px] h-[18px] rounded-full border-2 border-[#D4AF37] z-10 ${isLast ? "bg-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,.4)]" : "bg-[#FFF9F0]"}`} />
      <div className="bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,.04)] border border-[rgba(212,175,55,0.1)]">
        {item.year && (
          <span className="font-[Cormorant_Garamond,serif] text-xs font-semibold text-[#A88A2A] bg-[#FFF5D4] px-3 py-0.5 rounded-full tracking-wide">
            {item.year}
          </span>
        )}
        <h3 className="font-[Cormorant_Garamond,serif] text-xl font-semibold text-[#2C1810] mt-3 mb-2">{item.title}</h3>
        <p className="text-sm text-[#5A4035] leading-relaxed">{item.text}</p>
      </div>
    </div>
  )
}

function EventCard({ event }: { event: WeddingData["events"][number] }) {
  const { ref, visible } = useScrollReveal()
  const isHighlight = event.name.toLowerCase().includes("wedding") || event.name.toLowerCase().includes("ceremony")
  const eventIcons: Record<string, string> = {
    mehendi: "🌿", sangeet: "🎶", haldi: "💛", wedding: "💒", ceremony: "💒", reception: "🥂",
  }
  const icon = Object.entries(eventIcons).find(([key]) => event.name.toLowerCase().includes(key))?.[1] ?? "🎉"

  return (
    <div
      ref={ref}
      className={`flex max-sm:flex-col gap-6 max-sm:gap-4 p-7 rounded-2xl border relative overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"} ${isHighlight ? "text-white border-[rgba(212,175,55,0.3)]" : "bg-[#FFF9F0] border-[rgba(212,175,55,0.1)] hover:shadow-[0_8px_30px_rgba(0,0,0,.06)]"}`}
      style={isHighlight ? { background: "linear-gradient(135deg,#6B0F1A,#3D0A10)" } : undefined}
    >
      {isHighlight && (
        <span className="absolute top-3 right-3 bg-[#D4AF37] text-[#3D0A10] px-3.5 py-1 rounded-full text-[0.7rem] font-semibold uppercase tracking-wide">
          Main Event
        </span>
      )}
      <div className="text-4xl flex-shrink-0 w-[60px] max-sm:w-auto flex items-start justify-center pt-1">{icon}</div>
      <div>
        <h3 className={`font-[Cormorant_Garamond,serif] text-xl font-semibold mb-3 ${isHighlight ? "text-[#D4AF37]" : "text-[#2C1810]"}`}>
          {event.name}
        </h3>
        <div className={`flex items-center gap-2 text-sm mb-1.5 ${isHighlight ? "text-[rgba(255,255,255,0.7)]" : "text-[#5A4035]"}`}>
          <Calendar className="w-4 h-4 flex-shrink-0 opacity-60" />
          <span>{event.eventDate}</span>
        </div>
        <div className={`flex items-center gap-2 text-sm mb-1.5 ${isHighlight ? "text-[rgba(255,255,255,0.7)]" : "text-[#5A4035]"}`}>
          <Clock className="w-4 h-4 flex-shrink-0 opacity-60" />
          <span>{event.eventTime}</span>
        </div>
        <div className={`flex items-center gap-2 text-sm mb-1.5 ${isHighlight ? "text-[rgba(255,255,255,0.7)]" : "text-[#5A4035]"}`}>
          <MapPin className="w-4 h-4 flex-shrink-0 opacity-60" />
          <span>{event.venueName}{event.venueAddress ? `, ${event.venueAddress}` : ""}</span>
        </div>
        {event.description && (
          <p className={`text-sm leading-relaxed my-3 italic ${isHighlight ? "text-[rgba(255,255,255,0.6)]" : "text-[#8B7B70]"}`}>
            {event.description}
          </p>
        )}
        {event.dressCode && (
          <div className="flex items-center gap-2 text-xs mt-2">
            <span className={`font-medium ${isHighlight ? "text-[rgba(255,255,255,0.5)]" : "text-[#8B7B70]"}`}>Dress Code:</span>
            <span className={isHighlight ? "text-[rgba(255,255,255,0.7)]" : "text-[#5A4035]"}>{event.dressCode}</span>
          </div>
        )}
      </div>
    </div>
  )
}

function GalleryItem({ photo, idx, gradient }: { photo: { id: string; url: string; caption?: string }; idx: number; gradient: string }) {
  const { ref, visible } = useScrollReveal(0.1)
  return (
    <div
      ref={ref}
      className={`rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.03] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${idx === 0 ? "md:row-span-2" : ""}`}
      style={{ transitionDelay: `${idx * 0.1}s` }}
    >
      {photo.url ? (
        <img src={photo.url} alt={photo.caption ?? ""} className="w-full h-full object-cover" />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center relative`}>
          <span className="font-[Cormorant_Garamond,serif] text-lg text-[rgba(255,255,255,0.8)] text-center leading-snug">
            {photo.caption?.split(" ").reduce((acc, w, i) => (i > 0 && i % 2 === 0 ? acc + "\n" + w : acc + " " + w), "") ?? "Photo"}
          </span>
          <span className="absolute bottom-3 right-3 text-lg opacity-40">📷</span>
        </div>
      )}
    </div>
  )
}

function TravelCard({ icon, title, text, index }: { icon: string; title: string; text: string; index: number }) {
  const { ref, visible } = useScrollReveal(0.1)
  return (
    <div
      ref={ref}
      className={`p-7 bg-[#FFF9F0] rounded-2xl border border-[rgba(212,175,55,0.08)] text-center transition-all duration-600 hover:-translate-y-1 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h4 className="font-[Cormorant_Garamond,serif] text-xl font-semibold mb-2">{title}</h4>
      <p className="text-sm text-[#5A4035] leading-relaxed">{text}</p>
    </div>
  )
}
