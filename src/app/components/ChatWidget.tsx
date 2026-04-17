'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

const WA_NUMBER = '919999999999'

const FAQS = [
  { q: 'How do I share my invitation?', a: 'You get a unique link — share it via WhatsApp, SMS, or any app. Guests open it instantly, no app needed.' },
  { q: 'Can I edit after sharing?', a: 'Yes! Edit anytime — changes reflect instantly for all guests viewing the invite.' },
  { q: 'What languages are supported?', a: 'Hindi, English, Tamil, Telugu, Marathi, Bengali & 15+ more Indian languages.' },
  { q: 'How much does it cost?', a: 'Plans start at ₹499 one-time. Your invite stays live for 6–12 months — no recurring fees.' },
]

const WIZARD_TEMPLATES = [
  { id: 'royal-rajwada',    name: 'Royal Rajwada',    colors: ['#8B1A1A','#D4AF37','#FFF8DC'], category: 'wedding' },
  { id: 'theatre-wedding',  name: 'Theatre Romance',  colors: ['#1a1a2e','#c9a84c','#f5e6d3'], category: 'wedding' },
  { id: 'pushpa-mala',      name: 'Pushpa Mala',      colors: ['#8B1A1A','#F9A8D4','#FFF0F5'], category: 'wedding' },
  { id: 'temple-bells',     name: 'Temple Bells',     colors: ['#78350f','#fbbf24','#fffbeb'], category: 'wedding' },
  { id: 'rangeen-jashn',    name: 'Rangeen Jashn',    colors: ['#7c3aed','#f59e0b','#fef3c7'], category: 'birthday' },
  { id: 'golden-milestone', name: 'Golden Milestone', colors: ['#78716c','#d4af37','#fafaf9'], category: 'anniversary' },
  { id: 'roka-elegance',    name: 'Roka Elegance',    colors: ['#be185d','#fbbf24','#fff1f2'], category: 'engagement' },
  { id: 'griha-pravesh',    name: 'Griha Pravesh',    colors: ['#c05621','#38a169','#fffaf0'], category: 'housewarming' },
]

const OCCASIONS = [
  { emoji: '💍', label: 'Wedding',       value: 'wedding',      category: 'wedding' },
  { emoji: '🎂', label: 'Birthday',      value: 'birthday',     category: 'birthday' },
  { emoji: '🥂', label: 'Anniversary',   value: 'anniversary',  category: 'anniversary' },
  { emoji: '💎', label: 'Engagement',    value: 'engagement',   category: 'engagement' },
  { emoji: '🏠', label: 'Griha Pravesh', value: 'housewarming', category: 'housewarming' },
  { emoji: '👶', label: 'Baby Shower',   value: 'baby',         category: 'wedding' },
  { emoji: '🪔', label: 'Festival',      value: 'festival',     category: 'wedding' },
]

type Tab = 'home' | 'wizard' | 'whatsapp' | 'lead'
interface Message { from: 'bot' | 'user'; text: string }
interface WizardData {
  occasion?: string; templateCategory?: string
  brideName?: string; groomName?: string; personName?: string
  eventDate?: string; venue?: string; templateId?: string
}

const WIZARD_TOTAL = 4

export default function ChatWidget() {
  const router = useRouter()
  const [open, setOpen]         = useState(false)
  const [tab, setTab]           = useState<Tab>('home')
  const [pulse, setPulse]       = useState(true)
  const [openFaq, setOpenFaq]   = useState<number | null>(null)

  // Lead
  const [leadName, setLeadName]             = useState('')
  const [leadPhone, setLeadPhone]           = useState('')
  const [leadEmail, setLeadEmail]           = useState('')
  const [leadSubmitted, setLeadSubmitted]   = useState(false)
  const [leadLoading, setLeadLoading]       = useState(false)

  // Wizard
  const [messages, setMessages]     = useState<Message[]>([])
  const [wizardData, setWizardData] = useState<WizardData>({})
  const [wizardStep, setWizardStep] = useState(0)
  const [wizardInput, setWizardInput] = useState('')
  const [wizardDone, setWizardDone] = useState(false)
  const [creating, setCreating]     = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef       = useRef<HTMLInputElement>(null)

  useEffect(() => { const t = setTimeout(() => setPulse(false), 5000); return () => clearTimeout(t) }, [])
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])
  useEffect(() => { if (wizardStep >= 1 && wizardStep <= 3) inputRef.current?.focus() }, [wizardStep])

  const addBot  = (text: string) => setMessages(p => [...p, { from: 'bot',  text }])
  const addUser = (text: string) => setMessages(p => [...p, { from: 'user', text }])

  function switchToWizard() {
    setTab('wizard')
    if (messages.length === 0) {
      setTimeout(() => addBot("Hi! Let's create your invitation ✨\n\nWhat are you celebrating?"), 350)
    }
  }

  function handleOccasion(occ: typeof OCCASIONS[0]) {
    addUser(occ.emoji + ' ' + occ.label)
    setWizardData(d => ({ ...d, occasion: occ.value, templateCategory: occ.category }))
    setWizardStep(1)
    const isWedding = occ.value === 'wedding' || occ.value === 'engagement'
    setTimeout(() => addBot(isWedding ? "Beautiful! What's the bride's name?" : `Lovely! Who is this celebration for?`), 420)
  }

  function handleNamesInput(val: string) {
    const isWedding = wizardData.occasion === 'wedding' || wizardData.occasion === 'engagement'
    if (isWedding && !wizardData.brideName) {
      addUser(val)
      setWizardData(d => ({ ...d, brideName: val }))
      setTimeout(() => addBot(`Lovely name! And the groom's name?`), 420)
    } else if (isWedding && wizardData.brideName && !wizardData.groomName) {
      addUser(val)
      setWizardData(d => ({ ...d, groomName: val }))
      setWizardStep(2)
      setTimeout(() => addBot(`${wizardData.brideName} & ${val} — perfect! 💛\n\nWhen is the event?`), 420)
    } else {
      addUser(val)
      setWizardData(d => ({ ...d, personName: val, brideName: val, groomName: 'Guest' }))
      setWizardStep(2)
      setTimeout(() => addBot(`${val} — love it! 🎉 When is the celebration?`), 420)
    }
    setWizardInput('')
  }

  function handleDateInput(val: string) {
    addUser(val)
    setWizardData(d => ({ ...d, eventDate: val }))
    setWizardStep(3)
    setWizardInput('')
    setTimeout(() => addBot(`Noted — saving the date! 📅\n\nWhere is the venue?`), 420)
  }

  function handleVenueInput(val: string) {
    addUser(val)
    setWizardData(d => ({ ...d, venue: val }))
    setWizardStep(4)
    setWizardInput('')
    setTimeout(() => addBot(`Almost there! Pick a style for your invitation:`), 420)
  }

  function handleTemplate(tpl: typeof WIZARD_TEMPLATES[0]) {
    addUser(tpl.name)
    setWizardData(d => ({ ...d, templateId: tpl.id }))
    setWizardStep(5)
    const a = wizardData.brideName || wizardData.personName || 'you'
    const b = wizardData.groomName && wizardData.groomName !== 'Guest' ? ` & ${wizardData.groomName}` : ''
    setTimeout(() => { addBot(`Creating the invitation for ${a}${b}... 🪷`); handleCreate({ ...wizardData, templateId: tpl.id }) }, 420)
  }

  async function handleCreate(data: WizardData) {
    setCreating(true)
    try {
      const res  = await fetch('/api/weddings', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateId: data.templateId, brideName: data.brideName || data.personName || 'Guest', groomName: data.groomName || 'Guest' }),
      })
      const json = await res.json()
      if (json.success && json.wedding?.id) {
        setWizardDone(true)
        setTimeout(() => { addBot('Your invitation is ready! Opening editor... 🎊'); setTimeout(() => { setOpen(false); router.push(`/dashboard/${json.wedding.id}/edit`) }, 1400) }, 700)
      } else if (json.message === 'Unauthorized') {
        addBot('You need to log in first. Redirecting...')
        setTimeout(() => { setOpen(false); router.push('/login?redirect=/') }, 1400)
      } else {
        addBot('Something went wrong. Try again or browse the template gallery.')
      }
    } catch { addBot('Could not connect right now. Please try again.') }
    finally   { setCreating(false) }
  }

  function onWizardSubmit(e: React.FormEvent) {
    e.preventDefault()
    const val = wizardInput.trim()
    if (!val) return
    if (wizardStep === 1) handleNamesInput(val)
    else if (wizardStep === 2) handleDateInput(val)
    else if (wizardStep === 3) handleVenueInput(val)
  }

  function resetWizard() {
    setMessages([]); setWizardData({}); setWizardStep(0)
    setWizardInput(''); setWizardDone(false); setCreating(false)
  }

  async function onLeadSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!leadName || !leadPhone) return
    setLeadLoading(true)
    try {
      await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: leadName, phone: leadPhone, email: leadEmail }) })
      setLeadSubmitted(true)
    } catch { setLeadSubmitted(true) }
    finally { setLeadLoading(false) }
  }

  const displayTpls   = (() => { const f = WIZARD_TEMPLATES.filter(t => !wizardData.templateCategory || t.category === wizardData.templateCategory); return f.length ? f : WIZARD_TEMPLATES.slice(0, 4) })()
  const progressPct   = wizardStep > 0 ? Math.min((wizardStep / WIZARD_TOTAL) * 100, 100) : 0
  const tabTitle      = tab === 'wizard' ? 'Design My Invite' : tab === 'whatsapp' ? 'WhatsApp' : 'Request Callback'

  return (
    <>
      {/* FAB */}
      <button
        className={`chat-fab${open ? ' open' : ''}${pulse ? ' pulse' : ''}`}
        onClick={() => { setOpen(o => !o); setPulse(false) }}
        aria-label="Open assistant"
      >
        <span className="chat-fab-inner">
          {open
            ? <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            : <svg viewBox="0 0 28 28" fill="none">
                <path d="M24 17.5a2.5 2.5 0 01-2.5 2.5H8L4 24V5.5A2.5 2.5 0 016.5 3h15A2.5 2.5 0 0124 5.5z" fill="white" opacity="0.95"/>
                <circle cx="10" cy="11.5" r="1.4" fill="#8B1A1A"/>
                <circle cx="14" cy="11.5" r="1.4" fill="#8B1A1A"/>
                <circle cx="18" cy="11.5" r="1.4" fill="#8B1A1A"/>
              </svg>
          }
        </span>
        {!open && <span className="chat-fab-label">Need help?</span>}
        {!open && pulse && <span className="chat-ping" />}
      </button>

      {/* Panel */}
      {open && (
        <div className="chat-panel">

          {/* Top bar */}
          <div className="chat-topbar">
            <div className="chat-brand">
              <span className="chat-brand-icon">🪷</span>
              <span className="chat-brand-name">Nimantran</span>
            </div>
            <div className="chat-topbar-right">
              <span className="chat-live-pill"><span className="chat-live-dot" />Live</span>
              <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 5L5 15M5 5l10 10"/></svg>
              </button>
            </div>
          </div>

          {/* Hero — only on home */}
          {tab === 'home' && (
            <div className="chat-hero">
              <p className="chat-hero-wave">Hey there 👋</p>
              <h2 className="chat-hero-title">How can we help?</h2>
              <p className="chat-hero-sub">Beautiful digital invitations for every celebration.</p>
            </div>
          )}

          {/* Sub-header for non-home tabs */}
          {tab !== 'home' && (
            <div className="chat-subheader">
              <button className="chat-back-pill" onClick={() => { setTab('home'); if (tab === 'wizard') resetWizard() }}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 3L5 8l5 5"/></svg>
                Back
              </button>
              <span className="chat-subheader-title">{tabTitle}</span>
              {tab === 'wizard' && wizardStep > 0 && (
                <span className="chat-step-badge">{Math.min(wizardStep, WIZARD_TOTAL)}/{WIZARD_TOTAL}</span>
              )}
            </div>
          )}

          {/* Progress bar (wizard only) */}
          {tab === 'wizard' && wizardStep > 0 && (
            <div className="chat-progress-track">
              <div className="chat-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          )}

          {/* Main scrollable content */}
          <div className="chat-content">

            {/* HOME: FAQs */}
            {tab === 'home' && (
              <div className="chat-faqs">
                <p className="chat-faqs-label">
                  <svg viewBox="0 0 16 16" fill="none" width="13" height="13"><circle cx="8" cy="8" r="6.5" stroke="#aaa" strokeWidth="1.5"/><path d="M8 11V9.5M8 5a1.5 1.5 0 010 3V9" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  Frequently asked questions
                </p>
                {FAQS.map((f, i) => (
                  <div key={i} className={`chat-faq${openFaq === i ? ' open' : ''}`}>
                    <button className="chat-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      <span>{f.q}</span>
                      <svg className="chat-faq-caret" viewBox="0 0 16 16" fill="none" width="14" height="14">
                        <path d="M4 6l4 4 4-4" stroke="#999" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                    {openFaq === i && <p className="chat-faq-a">{f.a}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* WHATSAPP */}
            {tab === 'whatsapp' && (
              <div className="chat-wa-body">
                <div className="chat-wa-icon-wrap">
                  <svg viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="32" fill="#25D366"/>
                    <path d="M44 37.5c-.8-.4-4.7-2.3-5.4-2.6-.7-.3-1.2-.4-1.7.4-.5.8-2 2.6-2.5 3.1-.5.5-.9.6-1.7.2-.8-.4-3.4-1.2-6.4-3.9-2.4-2.1-4-4.7-4.5-5.5-.5-.8 0-1.2.3-1.6.4-.4.8-.9 1.2-1.4.4-.5.5-.8.8-1.3.3-.5.1-1-.1-1.4-.2-.4-1.7-4.3-2.4-5.9-.6-1.6-1.3-1.3-1.7-1.4-.4 0-.9-.1-1.4-.1-1 0-2 .4-2.5 1-.6.6-2.1 1.6-2.1 4 0 2.4.7 4.6 2.3 6.5 1.5 1.9 5.6 8.6 13.7 12 2 .8 3.6 1.3 4.8 1.7 2 .6 3.8.5 5.3.3 1.6-.2 4.7-1.9 5.4-3.8.7-1.9.7-3.5.5-3.8-.2-.4-.7-.5-1.5-.9z" fill="white"/>
                  </svg>
                </div>
                <h3 className="chat-wa-title">Chat with our team</h3>
                <p className="chat-wa-desc">Available Mon–Sat, 10am–7pm IST.<br/>We usually reply within minutes.</p>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=Hi%2C%20I%27m%20interested%20in%20creating%20a%20digital%20invitation%20on%20Nimantran.`}
                  target="_blank" rel="noreferrer"
                  className="chat-wa-cta"
                >
                  <svg viewBox="0 0 24 24" fill="white" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Open WhatsApp
                </a>
              </div>
            )}

            {/* LEAD CAPTURE */}
            {tab === 'lead' && (
              <div className="chat-lead-body">
                {leadSubmitted ? (
                  <div className="chat-success">
                    <div className="chat-success-ring">
                      <svg viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="26" stroke="#16a34a" strokeWidth="2.5"/><path d="M16 28l8 8 16-16" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <h3 className="chat-success-title">You're all set!</h3>
                    <p className="chat-success-sub">We'll call you back within 1 business day.</p>
                  </div>
                ) : (
                  <>
                    <p className="chat-lead-intro">Leave your details and our team will reach out to help you create the perfect invitation.</p>
                    <form className="chat-lead-form" onSubmit={onLeadSubmit}>
                      <div className="chat-field-wrap">
                        <label className="chat-label">Your name *</label>
                        <input className="chat-field" type="text" placeholder="Full name" value={leadName} onChange={e => setLeadName(e.target.value)} required />
                      </div>
                      <div className="chat-field-wrap">
                        <label className="chat-label">Phone number *</label>
                        <input className="chat-field" type="tel" placeholder="+91 98765 43210" value={leadPhone} onChange={e => setLeadPhone(e.target.value)} required />
                      </div>
                      <div className="chat-field-wrap">
                        <label className="chat-label">Email <span style={{opacity:0.45,fontWeight:400}}>(optional)</span></label>
                        <input className="chat-field" type="email" placeholder="email@example.com" value={leadEmail} onChange={e => setLeadEmail(e.target.value)} />
                      </div>
                      <button type="submit" className="chat-submit" disabled={leadLoading}>
                        {leadLoading ? 'Sending...' : 'Request Callback →'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* WIZARD: messages */}
            {tab === 'wizard' && (
              <div className="chat-messages">
                {messages.map((m, i) => (
                  <div key={i} className={`chat-msg chat-msg--${m.from}`}>
                    {m.from === 'bot' && (
                      <span className="chat-msg-av">
                        <svg viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="11" fill="#8B1A1A"/><circle cx="11" cy="9" r="3.5" fill="#D4AF37"/><path d="M4 19c0-3.9 3.1-6 7-6s7 2.1 7 6" fill="#D4AF37" opacity="0.55"/></svg>
                      </span>
                    )}
                    <div className="chat-msg-text">{m.text}</div>
                  </div>
                ))}
                {creating && (
                  <div className="chat-msg chat-msg--bot">
                    <span className="chat-msg-av">
                      <svg viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="11" fill="#8B1A1A"/><circle cx="11" cy="9" r="3.5" fill="#D4AF37"/><path d="M4 19c0-3.9 3.1-6 7-6s7 2.1 7 6" fill="#D4AF37" opacity="0.55"/></svg>
                    </span>
                    <div className="chat-msg-text chat-dots"><span/><span/><span/></div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}

          </div>
          {/* end chat-content */}

          {/* Wizard interactive zone: lives between content and tabbar */}
          {tab === 'wizard' && (
            <div className="chat-wizard-zone">
              {wizardStep === 0 && messages.length > 0 && (
                <div className="chat-occasion-grid">
                  {OCCASIONS.map(o => (
                    <button key={o.value} className="chat-occasion-chip" onClick={() => handleOccasion(o)}>
                      <span className="chip-emoji">{o.emoji}</span>
                      <span className="chip-label">{o.label}</span>
                    </button>
                  ))}
                </div>
              )}
              {wizardStep === 4 && (
                <div className="chat-tpl-scroll">
                  {displayTpls.map(tpl => (
                    <button key={tpl.id} className="chat-tpl" onClick={() => handleTemplate(tpl)}>
                      <div className="chat-tpl-preview" style={{ background: tpl.colors[0] }}>
                        <div className="chat-tpl-card">
                          <div style={{ width: 22, height: 2.5, background: tpl.colors[1], borderRadius: 2, margin: '0 auto 4px', opacity: 0.9 }}/>
                          <div style={{ width: 16, height: 2, background: tpl.colors[1], borderRadius: 2, margin: '0 auto 3px', opacity: 0.6 }}/>
                          <div style={{ width: 12, height: 2, background: tpl.colors[2], borderRadius: 2, margin: '0 auto', opacity: 0.7 }}/>
                        </div>
                      </div>
                      <span className="chat-tpl-name">{tpl.name}</span>
                    </button>
                  ))}
                </div>
              )}
              {wizardStep >= 1 && wizardStep <= 3 && !wizardDone && (
                <form className="chat-input-row" onSubmit={onWizardSubmit}>
                  <input
                    ref={inputRef}
                    className="chat-input"
                    value={wizardInput}
                    onChange={e => setWizardInput(e.target.value)}
                    placeholder={
                      wizardStep === 1
                        ? (wizardData.occasion === 'wedding' || wizardData.occasion === 'engagement')
                          ? wizardData.brideName ? "Groom's name..." : "Bride's name..."
                          : 'Name...'
                        : wizardStep === 2 ? 'e.g. 15 Feb 2026'
                        : 'Venue or city...'
                    }
                  />
                  <button type="submit" className="chat-send" aria-label="Send">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" stroke="white"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2" fill="white" opacity="0.9"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Bottom tab bar — always visible */}
          <div className="chat-tabbar">
            <button
              className={`chat-tab${tab === 'wizard' ? ' active' : ''}`}
              onClick={switchToWizard}
            >
              <span className="chat-tab-icon">
                <svg viewBox="0 0 22 22" fill="none"><path d="M11 1.5l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z" fill={tab === 'wizard' ? '#8B1A1A' : 'none'} stroke={tab === 'wizard' ? '#8B1A1A' : '#888'} strokeWidth="1.6" strokeLinejoin="round"/></svg>
              </span>
              <span className="chat-tab-label">Design Invite</span>
            </button>
            <button
              className={`chat-tab${tab === 'whatsapp' ? ' active' : ''}`}
              onClick={() => setTab('whatsapp')}
            >
              <span className="chat-tab-icon">
                <svg viewBox="0 0 22 22" fill="none"><path d="M18 14.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.4.2-.7.1-.3-.2-1.3-.4-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.2 5 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.6.3-1.2.2-1.3z" fill={tab === 'whatsapp' ? '#25D366' : 'none'} stroke={tab === 'whatsapp' ? '#25D366' : '#888'} strokeWidth="1.4" strokeLinejoin="round"/><path d="M3.5 18.5l1.1-3.9A8.5 8.5 0 1111 19.5h-.1L3.5 18.5z" stroke={tab === 'whatsapp' ? '#25D366' : '#888'} strokeWidth="1.4" strokeLinejoin="round" fill="none"/></svg>
              </span>
              <span className="chat-tab-label">WhatsApp</span>
            </button>
            <button
              className={`chat-tab${tab === 'lead' ? ' active' : ''}`}
              onClick={() => setTab('lead')}
            >
              <span className="chat-tab-icon">
                <svg viewBox="0 0 22 22" fill="none"><path d="M20 14.9v2.5a1.7 1.7 0 01-1.8 1.7 16.4 16.4 0 01-7.2-2.6 15.8 15.8 0 01-5-5 16.4 16.4 0 01-2.6-7.2 1.7 1.7 0 011.7-1.8h2.5a1.7 1.7 0 011.7 1.5c.1.8.3 1.6.6 2.3a1.7 1.7 0 01-.4 1.8l-1.1 1.1a13.3 13.3 0 005 5l1.1-1.1a1.7 1.7 0 011.8-.4c.7.3 1.5.5 2.3.6a1.7 1.7 0 011.4 1.6z" stroke={tab === 'lead' ? '#3b82f6' : '#888'} fill={tab === 'lead' ? '#dbeafe' : 'none'} strokeWidth="1.5" strokeLinejoin="round"/></svg>
              </span>
              <span className="chat-tab-label">Callback</span>
            </button>
          </div>

        </div>
      )}
    </>
  )
}
