"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import type { WeddingData } from "../types"
import { Navigation } from "lucide-react"

interface GoldenAnniversaryProps {
  data: WeddingData
  weddingId?: string
}

/* ────────────────────────────────────────────────────────────
   SCROLL REVEAL HOOK
   ──────────────────────────────────────────────────────────── */
function useCardReveal(delay = 0) {
  const ref = useRef<HTMLElement>(null)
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
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return {
    ref,
    className: `transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`,
    style: { transitionDelay: `${delay}s` } as React.CSSProperties,
  }
}

/* ────────────────────────────────────────────────────────────
   CAKE ILLUSTRATION (CSS Art)
   ──────────────────────────────────────────────────────────── */
function CakeIllustration() {
  return (
    <div className="flex flex-col items-center relative z-[1] mb-5">
      {/* Couple on top */}
      <div className="relative z-[3] -mb-1.5">
        <div className="flex items-end gap-1 justify-center">
          {/* Her */}
          <div className="flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-[#FFDAB9] border-[1.5px] border-[#2C3E50] relative z-[1]">
              <div className="absolute -top-1.5 -left-[3px] -right-[3px] h-3.5 bg-[#2C3E50] rounded-full" />
            </div>
            <div className="w-7 h-[30px] bg-[#E8A0A0] border-[1.5px] border-[#2C3E50] rounded-t-lg rounded-b-[14px] -mt-1" />
          </div>
          {/* Heart */}
          <span className="text-[#E8A0A0] text-base mb-3 animate-[heartBeat_2s_ease-in-out_infinite]">♥</span>
          {/* Him */}
          <div className="flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-[#FFDAB9] border-[1.5px] border-[#2C3E50] relative z-[1]">
              <div className="absolute -top-[5px] left-px right-px h-3 bg-[#2C3E50] rounded-full" />
            </div>
            <div className="w-6 h-7 bg-[#6B8FB2] border-[1.5px] border-[#2C3E50] rounded-t-md rounded-b-[10px] -mt-1" />
          </div>
        </div>
      </div>

      {/* Layer 1 */}
      <div className="w-[100px] h-7 bg-[#FFF9F2] border-[1.5px] border-[#2C3E50] rounded-lg z-[2] relative">
        <div className="absolute top-1.5 left-2 right-2 h-[5px] bg-[#F8D7D7] rounded" />
      </div>
      {/* Layer 2 */}
      <div className="w-[130px] h-8 bg-[#FFF0F0] border-[1.5px] border-[#2C3E50] rounded-lg -mt-0.5 z-[1] relative">
        <div className="absolute top-2 left-2.5 right-2.5 h-[5px] bg-[#FFF8E7] rounded" />
      </div>
      {/* Layer 3 */}
      <div className="w-[160px] h-9 bg-[#FFF9F2] border-[1.5px] border-[#2C3E50] rounded-lg -mt-0.5 relative">
        <div className="absolute top-2 left-3.5 right-3.5 h-[5px] bg-[#F8D7D7] rounded" />
        <div className="absolute bottom-[5px] left-0 right-0 text-center text-[0.55rem] text-[#E8A0A0] tracking-[4px]">♥  ♥  ♥</div>
      </div>
      {/* Base */}
      <div className="w-[172px] h-3 bg-[#FFF8E7] border-[1.5px] border-[#2C3E50] rounded-b-md -mt-px" />
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   SKATEBOARD COUPLE ILLUSTRATION
   ──────────────────────────────────────────────────────────── */
function SkateIllustration() {
  return (
    <div className="flex flex-col items-center relative z-[1]">
      <div className="flex items-end gap-[3px] -mb-1 relative z-[1]">
        {/* Her */}
        <div className="flex flex-col items-center">
          <div className="w-[26px] h-[26px] rounded-full bg-[#FFDAB9] border-[1.5px] border-[#2C3E50] relative z-[1]">
            <div className="absolute -top-[7px] -left-[3px] -right-[3px] h-4 bg-[#2C3E50] rounded-full" />
          </div>
          <div className="w-[34px] h-9 bg-[#E8A0A0] border-[1.5px] border-[#2C3E50] rounded-t-[10px] rounded-b-2xl -mt-[5px]" />
          <div className="flex gap-[5px] -mt-0.5">
            <span className="w-1.5 h-4 bg-[#FFDAB9] border border-[#2C3E50] rounded-sm" />
            <span className="w-1.5 h-4 bg-[#FFDAB9] border border-[#2C3E50] rounded-sm" />
          </div>
        </div>
        {/* Him */}
        <div className="flex flex-col items-center">
          <div className="w-[26px] h-[26px] rounded-full bg-[#FFDAB9] border-[1.5px] border-[#2C3E50] relative z-[1]">
            <div className="absolute -top-[5px] left-px right-px h-3.5 bg-[#2C3E50] rounded-full" />
          </div>
          <div className="w-[30px] h-[34px] bg-[#6B8FB2] border-[1.5px] border-[#2C3E50] rounded-t-lg rounded-b-xl -mt-[5px]" />
          <div className="flex gap-[5px] -mt-0.5">
            <span className="w-1.5 h-4 bg-[#FFDAB9] border border-[#2C3E50] rounded-sm" />
            <span className="w-1.5 h-4 bg-[#FFDAB9] border border-[#2C3E50] rounded-sm" />
          </div>
        </div>
        {/* Hearts */}
        <div className="absolute -top-2.5 -right-[5px] flex gap-[5px]">
          <span className="text-[#E8A0A0] text-xs">♥</span>
          <span className="text-[#E8A0A0] text-lg">♥</span>
        </div>
      </div>
      {/* Board */}
      <div className="-mt-0.5">
        <div className="w-[90px] h-[9px] bg-[#D4AF37] border-[1.5px] border-[#2C3E50] rounded-[9px]" />
        <div className="flex justify-between px-3 -mt-px">
          <span className="w-[11px] h-[11px] rounded-full bg-[#2C3E50] block" />
          <span className="w-[11px] h-[11px] rounded-full bg-[#2C3E50] block" />
        </div>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   HOUSE DOODLE
   ──────────────────────────────────────────────────────────── */
function HouseDoodle() {
  return (
    <div className="w-[72px] h-[72px] relative flex-shrink-0">
      <div className="absolute -inset-2.5 bg-[#F8D7D7] rounded-full opacity-40 z-0" />
      <div className="w-0 h-0 relative z-[1]" style={{ borderLeft: "36px solid transparent", borderRight: "36px solid transparent", borderBottom: "24px solid #D4AF37" }} />
      <div className="w-14 h-[34px] bg-[#FFF9F2] border-[1.5px] border-[#2C3E50] -mt-0.5 mx-auto rounded-b-sm relative z-[1]">
        <div className="w-4 h-[22px] bg-[#8B6914] rounded-t-lg absolute bottom-0 left-1/2 -translate-x-1/2 border border-[#2C3E50]" />
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   HEART SWATCH SVG
   ──────────────────────────────────────────────────────────── */
function HeartSwatch({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        className="w-[52px] h-12 drop-shadow-md transition-transform duration-300 cursor-pointer hover:scale-[1.18]"
        viewBox="0 0 40 36"
        fill={color}
      >
        <path d="M20 36l-2.83-2.57C6.8 23.7 0 17.56 0 10.15 0 4.26 4.26 0 10.15 0 13.47 0 16.66 1.58 20 4.88 23.34 1.58 26.53 0 29.85 0 35.74 0 40 4.26 40 10.15c0 7.41-6.8 13.55-17.17 23.28L20 36z" />
      </svg>
      <span className="text-xs text-[#8B9AAD] font-medium">{label}</span>
    </div>
  )
}

/* ────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ──────────────────────────────────────────────────────────── */
export function GoldenAnniversary({ data, weddingId }: GoldenAnniversaryProps) {
  const {
    brideName,
    groomName,
    tagline,
    weddingDate,
    events,
    venue,
  } = data

  /* ── RSVP state ── */
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false)
  const [rsvpResponse, setRsvpResponse] = useState<"accept" | "decline" | null>(null)
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false)
  const [guestName, setGuestName] = useState("")
  const [guestPhone, setGuestPhone] = useState("")
  const [guestCount, setGuestCount] = useState("2")
  const [dietPref, setDietPref] = useState("Veg 🥬")
  const [wishes, setWishes] = useState("")

  /* ── Date parsing ── */
  const dateObj = weddingDate ? new Date(weddingDate) : null
  const mainDay = dateObj?.getDate() ?? 15
  const mainDayName = dateObj?.toLocaleDateString("en-US", { weekday: "long" })?.toUpperCase() ?? "SUNDAY"
  const mainMonth = dateObj?.toLocaleDateString("en-US", { month: "long" }) ?? "March"

  const prevDate = dateObj ? new Date(dateObj.getTime() - 86400000) : null
  const nextDate = dateObj ? new Date(dateObj.getTime() + 86400000) : null

  const brideInitial = brideName.charAt(0)
  const groomInitial = groomName.charAt(0)

  /* ── RSVP handler ── */
  const handleRsvp = useCallback(
    async (response: "accept" | "decline") => {
      setRsvpSubmitting(true)
      const body = {
        name: guestName,
        phone: guestPhone,
        guestCount: parseInt(guestCount),
        dietary: dietPref,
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
        // silently continue
      }
      setRsvpResponse(response)
      setRsvpSubmitted(true)
      setRsvpSubmitting(false)
    },
    [guestName, guestPhone, guestCount, dietPref, wishes, weddingId, data.slug],
  )

  /* ── Card reveal hooks ── */
  const hero = useCardReveal(0)
  const message = useCardReveal(0.05)
  const dateCard = useCardReveal(0.1)
  const venueCard = useCardReveal(0.1)
  const scheduleCard = useCardReveal(0.1)
  const illusCard = useCardReveal(0.1)
  const dressCard = useCardReveal(0.1)
  const detailsCard = useCardReveal(0.1)
  const rsvpCard = useCardReveal(0.1)
  const footerCard = useCardReveal(0.15)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Noto+Sans+Devanagari:wght@400;500;600&display=swap');
        @keyframes heartBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
        @keyframes popIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}
      `}</style>

      <div
        className="min-h-screen font-[DM_Sans,sans-serif] text-[#2C3E50]"
        style={{
          background: "#6B8FB2",
        }}
      >
        {/* Desktop: center with radial gradients */}
        <div
          className="max-w-[480px] mx-auto px-4 pt-6 pb-10 md:pt-12 md:pb-16 flex flex-col gap-4"
        >

          {/* ── 1. HERO CARD ── */}
          <section
            ref={hero.ref as React.Ref<HTMLElement>}
            className={`bg-white rounded-[28px] p-8 pt-10 relative overflow-hidden text-center max-sm:rounded-[22px] max-sm:p-7 ${hero.className}`}
            style={hero.style}
          >
            {/* Pink blob */}
            <div className="absolute w-[220px] h-[220px] bg-[#F8D7D7] -top-10 -right-[60px] opacity-45 rounded-[50%_50%_50%_30%] blur-[2px] pointer-events-none z-0" />

            <CakeIllustration />

            <h1 className="font-[Playfair_Display,serif] text-[2.4rem] max-sm:text-[2rem] font-bold leading-[1.15] relative z-[1]">
              <span className="block">{brideName}</span>
              <em className="font-[Caveat,cursive] text-[1.8rem] not-italic text-[#E8A0A0] block leading-[0.8]">&</em>
              <span className="block">{groomName}</span>
            </h1>
            <p className="font-[Caveat,cursive] text-lg text-[#5A6B7B] mt-2.5 relative z-[1]">
              {tagline ?? `✨ Celebrating Togetherness ✨`}
            </p>
          </section>

          {/* ── 2. MESSAGE CARD ── */}
          <section
            ref={message.ref as React.Ref<HTMLElement>}
            className={`bg-white rounded-[28px] p-8 relative overflow-hidden max-sm:rounded-[22px] max-sm:p-7 ${message.className}`}
            style={message.style}
          >
            <div className="absolute top-2 right-4 text-2xl opacity-30 pointer-events-none z-0 rotate-[10deg]">💕</div>
            <h2 className="font-[Caveat,cursive] text-[1.8rem] font-semibold text-[#D4AF37] mb-3.5">Dear family & friends!</h2>
            <p className="text-[0.92rem] text-[#5A6B7B] leading-[1.75] mb-2.5">
              {data.storyText ?? "Two hearts became one. Through every joy, every challenge, and every beautiful moment — we stood together."}
            </p>
            <p className="text-[0.92rem] text-[#5A6B7B] leading-[1.75] mb-2.5">
              We invite you with immense love to celebrate this milestone with us. Your presence will make our day truly special.
            </p>
            <p className="font-[Caveat,cursive] text-xl text-[#2C3E50] mt-3.5">
              — With love, {brideName} & {groomName} 🪷
            </p>
          </section>

          {/* ── 3. DATE STRIP CARD ── */}
          {dateObj && (
            <section
              ref={dateCard.ref as React.Ref<HTMLElement>}
              className={`bg-white rounded-[28px] p-0 overflow-hidden max-sm:rounded-[22px] ${dateCard.className}`}
              style={dateCard.style}
            >
              <div className="flex">
                {/* Prev day */}
                <div className="flex-1 text-center py-[22px] px-3 flex flex-col items-center gap-0.5">
                  <span className="text-[0.6rem] uppercase tracking-[2px] text-[#8B9AAD] font-semibold">
                    {prevDate?.toLocaleDateString("en-US", { weekday: "long" })?.toUpperCase()}
                  </span>
                  <span className="text-[0.72rem] text-[#8B9AAD]">{mainMonth}</span>
                  <span className="font-[Playfair_Display,serif] text-[2.2rem] font-normal text-[#8B9AAD] leading-[1.1]">
                    {prevDate?.getDate()}
                  </span>
                </div>

                {/* Main day */}
                <div className="flex-1 text-center py-[22px] px-3 flex flex-col items-center gap-0.5 bg-[#6B8FB2] text-white">
                  <span className="text-[0.6rem] uppercase tracking-[2px] text-[rgba(255,255,255,0.7)] font-semibold">{mainDayName}</span>
                  <span className="text-[0.72rem] text-[rgba(255,255,255,0.6)]">{mainMonth}</span>
                  <span className="font-[Playfair_Display,serif] text-[3.5rem] font-bold leading-none">{mainDay}</span>
                </div>

                {/* Next day */}
                <div className="flex-1 text-center py-[22px] px-3 flex flex-col items-center gap-0.5">
                  <span className="text-[0.6rem] uppercase tracking-[2px] text-[#8B9AAD] font-semibold">
                    {nextDate?.toLocaleDateString("en-US", { weekday: "long" })?.toUpperCase()}
                  </span>
                  <span className="text-[0.72rem] text-[#8B9AAD]">{mainMonth}</span>
                  <span className="font-[Playfair_Display,serif] text-[2.2rem] font-normal text-[#8B9AAD] leading-[1.1]">
                    {nextDate?.getDate()}
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* ── 4. VENUE CARD ── */}
          {venue && (
            <section
              ref={venueCard.ref as React.Ref<HTMLElement>}
              className={`bg-white rounded-[28px] p-7 max-sm:rounded-[22px] ${venueCard.className}`}
              style={venueCard.style}
            >
              <div className="flex items-center gap-5 max-sm:flex-col max-sm:text-center">
                <HouseDoodle />
                <div>
                  <h3 className="font-[Caveat,cursive] text-2xl font-semibold mb-1.5">Venue</h3>
                  <p className="text-sm text-[#5A6B7B] leading-relaxed mb-3">
                    The celebration will be at<br />
                    <strong>{venue.name}</strong>
                    {venue.address ? <>,<br />{venue.address}</> : null}
                  </p>
                  {venue.mapsLink && (
                    <a
                      href={venue.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#6B8FB2] text-white rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(107,143,178,.3)]"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Directions
                    </a>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* ── 5. SCHEDULE CARD ── */}
          {events.length > 0 && (
            <section
              ref={scheduleCard.ref as React.Ref<HTMLElement>}
              className={`bg-white rounded-[28px] p-8 max-sm:rounded-[22px] max-sm:p-7 ${scheduleCard.className}`}
              style={scheduleCard.style}
            >
              <h2 className="font-[Caveat,cursive] text-[2rem] font-semibold text-[#2C3E50] mb-4">Day&apos;s Programme</h2>
              {events.map((evt, i) => {
                const isLast = i === events.length - 1
                const timeOnly = evt.eventTime.replace(/[^\d:APMapm ]/g, "").trim()
                return (
                  <div
                    key={evt.id}
                    className={`mb-6 ${isLast ? "mb-0 pb-0 border-b-0" : "pb-6 border-b border-dashed border-[rgba(0,0,0,0.08)]"}`}
                  >
                    <div className="text-sm font-semibold text-[#2C3E50] mb-0.5">{evt.name}</div>
                    <div className="font-[Playfair_Display,serif] text-5xl max-sm:text-[2.5rem] font-bold text-[#2C3E50] leading-none mb-1">
                      {timeOnly}
                    </div>
                    <div className="text-xs text-[#8B9AAD] leading-relaxed">
                      {evt.venueName}{evt.venueAddress ? ` · ${evt.venueAddress}` : ""}
                      {evt.description ? ` · ${evt.description}` : ""}
                    </div>
                  </div>
                )
              })}
            </section>
          )}

          {/* ── 6. ILLUSTRATION CARD ── */}
          <section
            ref={illusCard.ref as React.Ref<HTMLElement>}
            className={`bg-white rounded-[28px] min-h-[200px] p-8 max-sm:rounded-[22px] flex items-center justify-center relative overflow-hidden ${illusCard.className}`}
            style={illusCard.style}
          >
            <div className="absolute w-[240px] h-[240px] bg-[#F8D7D7] -top-[30px] -right-[50px] opacity-40 rounded-[30%_50%_50%_70%] blur-[2px] pointer-events-none z-0" />
            <SkateIllustration />
          </section>

          {/* ── 7. DRESS CODE CARD ── */}
          <section
            ref={dressCard.ref as React.Ref<HTMLElement>}
            className={`bg-white rounded-[28px] p-8 max-sm:rounded-[22px] max-sm:p-7 text-center ${dressCard.className}`}
            style={dressCard.style}
          >
            <h2 className="font-[Caveat,cursive] text-[2rem] font-semibold text-[#2C3E50] mb-4">Dress Code</h2>
            <p className="text-[0.92rem] text-[#5A6B7B] leading-relaxed mb-6">
              We would love to see you in the colours of our celebration
            </p>
            <div className="flex justify-center gap-8 max-sm:gap-[22px] mb-5">
              <HeartSwatch color="#D4AF37" label="Gold" />
              <HeartSwatch color="#8B1A1A" label="Maroon" />
              <HeartSwatch color="#FFF5E6" label="Ivory" />
            </div>
            <p className="text-sm text-[#8B9AAD] italic">
              Traditional or Indo-Western — whatever makes you shine! ✨
            </p>
          </section>

          {/* ── 8. DETAILS CARD ── */}
          <section
            ref={detailsCard.ref as React.Ref<HTMLElement>}
            className={`bg-[#FFF0F0] rounded-[28px] p-8 max-sm:rounded-[22px] max-sm:p-7 border-2 border-dashed border-[#E8A0A0] ${detailsCard.className}`}
            style={detailsCard.style}
          >
            <h2 className="font-[Caveat,cursive] text-[2rem] font-semibold text-[#2C3E50] mb-4">Details</h2>
            <p className="text-[0.92rem] text-[#5A6B7B] leading-[1.75]">
              Your warm wishes and blessings are the greatest gift. But if you&apos;d like to give something, we&apos;d love contributions towards our <strong>dream celebration</strong>! 🌍
            </p>
            <div className="inline-flex items-center gap-2.5 mt-4 px-5 py-2.5 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,.06)]">
              <span className="text-[0.7rem] font-bold text-[#8B9AAD] uppercase tracking-wide">UPI</span>
              <span className="text-sm text-[#D4AF37] font-semibold">
                {brideName.toLowerCase()}.{groomName.toLowerCase()}@upi
              </span>
            </div>
          </section>

          {/* ── 9. RSVP CARD ── */}
          <section
            ref={rsvpCard.ref as React.Ref<HTMLElement>}
            className={`bg-[#FFF9F2] rounded-[28px] p-8 max-sm:rounded-[22px] max-sm:p-7 ${rsvpCard.className}`}
            style={rsvpCard.style}
          >
            <h2 className="font-[Caveat,cursive] text-[2rem] font-semibold text-[#2C3E50] mb-4 text-center">RSVP</h2>
            {dateObj && (
              <p className="text-sm text-[#5A6B7B] text-center mb-5 leading-relaxed">
                Please respond by <strong>{new Date(dateObj.getTime() - 10 * 86400000).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}</strong> so we can prepare to welcome you!
              </p>
            )}

            {!rsvpSubmitted ? (
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => { e.preventDefault(); handleRsvp("accept") }}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-4 py-[13px] border-2 border-[#e8e0d6] rounded-[14px] bg-white text-sm text-[#2C3E50] focus:outline-none focus:border-[#D4AF37] focus:ring-[4px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[DM_Sans,sans-serif]"
                />
                <input
                  type="tel"
                  placeholder="+91 Phone / WhatsApp"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="w-full px-4 py-[13px] border-2 border-[#e8e0d6] rounded-[14px] bg-white text-sm text-[#2C3E50] focus:outline-none focus:border-[#D4AF37] focus:ring-[4px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[DM_Sans,sans-serif]"
                />
                <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-3">
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-4 py-[13px] border-2 border-[#e8e0d6] rounded-[14px] bg-white text-sm text-[#2C3E50] focus:outline-none focus:border-[#D4AF37] focus:ring-[4px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[DM_Sans,sans-serif] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23888%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_12px_center] pr-9"
                  >
                    {["1", "2", "3", "4", "5+"].map((n) => (
                      <option key={n} value={n}>{n} Guest{n !== "1" ? "s" : ""}</option>
                    ))}
                  </select>
                  <select
                    value={dietPref}
                    onChange={(e) => setDietPref(e.target.value)}
                    className="w-full px-4 py-[13px] border-2 border-[#e8e0d6] rounded-[14px] bg-white text-sm text-[#2C3E50] focus:outline-none focus:border-[#D4AF37] focus:ring-[4px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[DM_Sans,sans-serif] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23888%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_12px_center] pr-9"
                  >
                    <option>Veg 🥬</option>
                    <option>Jain 🌱</option>
                    <option>Non-Veg 🍗</option>
                    <option>Vegan 🥑</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  placeholder="Your wishes for the couple... 💛"
                  value={wishes}
                  onChange={(e) => setWishes(e.target.value)}
                  className="w-full px-4 py-[13px] border-2 border-[#e8e0d6] rounded-[14px] bg-white text-sm text-[#2C3E50] focus:outline-none focus:border-[#D4AF37] focus:ring-[4px] focus:ring-[rgba(212,175,55,0.1)] transition-all font-[DM_Sans,sans-serif] resize-y min-h-[60px]"
                />
                <button
                  type="submit"
                  disabled={rsvpSubmitting}
                  className="py-[15px] rounded-full text-white text-base font-bold transition-all hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(107,143,178,.3)] hover:shadow-[0_8px_24px_rgba(107,143,178,.4)] disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg,#6B8FB2,#A8C4DB)" }}
                >
                  🎉 Joyfully Accept!
                </button>
                <button
                  type="button"
                  disabled={rsvpSubmitting}
                  onClick={() => handleRsvp("decline")}
                  className="py-[13px] rounded-full bg-white text-[#8B9AAD] text-sm font-medium border-2 border-[#e0d8ce] transition-all hover:border-[#ccc] disabled:opacity-60"
                >
                  😔 Can&apos;t Make It
                </button>
              </form>
            ) : (
              <div className="text-center py-6 animate-[popIn_.6s_cubic-bezier(.34,1.56,.64,1)]">
                <span className="text-4xl block mb-2.5">🎊</span>
                <p className="text-[0.95rem] text-[#5A6B7B] leading-relaxed">
                  {rsvpResponse === "decline" ? (
                    <><strong>We&apos;ll miss you!</strong> Thank you for letting us know. 💛</>
                  ) : (
                    <><strong>Thank you!</strong> We can&apos;t wait to celebrate with you! 🥂</>
                  )}
                </p>
              </div>
            )}
          </section>

          {/* ── 10. FOOTER CARD ── */}
          <section
            ref={footerCard.ref as React.Ref<HTMLElement>}
            className={`bg-white rounded-[28px] p-8 max-sm:rounded-[22px] max-sm:p-7 text-center ${footerCard.className}`}
            style={footerCard.style}
          >
            <p className="font-[Noto_Sans_Devanagari,sans-serif] text-sm text-[#5A6B7B] mb-2">
              आपका आशीर्वाद ही हमारा सबसे बड़ा उपहार है
            </p>
            <p className="font-[Playfair_Display,serif] text-[0.92rem] italic text-[#8B9AAD] mb-5">
              Your blessings are our greatest treasure
            </p>

            {/* Monogram */}
            <div className="flex items-center justify-center gap-2.5 mb-1.5">
              <span className="font-[Playfair_Display,serif] text-4xl font-bold text-[#2C3E50]">{brideInitial}</span>
              <span className="text-2xl text-[#E8A0A0] animate-[heartBeat_2s_ease-in-out_infinite]">♥</span>
              <span className="font-[Playfair_Display,serif] text-4xl font-bold text-[#2C3E50]">{groomInitial}</span>
            </div>

            {dateObj && (
              <p className="text-xs text-[#8B9AAD] tracking-[3px] mb-4">
                {dateObj.getFullYear() - 25} — {dateObj.getFullYear()}
              </p>
            )}

            <p className="text-[0.72rem] text-[#8B9AAD]">
              Made with 🪷 by <a href="/" className="text-[#D4AF37] font-semibold">Nimantran</a>
            </p>
          </section>

        </div>
      </div>
    </>
  )
}
