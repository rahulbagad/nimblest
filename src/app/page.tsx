'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import './landing.css'
import ChatWidget from './components/ChatWidget'

export default function Home() {
  const router = useRouter()
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  const [creatingTemplate, setCreatingTemplate] = useState<string | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const heroCardsRef = useRef<HTMLDivElement>(null)

  const handleUseTemplate = async (templateId: string, templateName: string) => {
    setCreatingTemplate(templateId)
    try {
      const res = await fetch('/api/weddings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId,
          brideName: 'Bride',
          groomName: 'Groom',
        }),
      })

      if (res.status === 401) {
        router.push('/login?redirect=/templates')
        return
      }

      const data = await res.json()
      if (!data.success) {
        toast.error(data.message || 'Failed to create invitation')
        return
      }

      toast.success(`"${templateName}" created! Opening editor...`)
      router.push(`/dashboard/${data.wedding.id}/edit`)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setCreatingTemplate(null)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50)
      setShowBackToTop(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const revealEls = document.querySelectorAll(
      '.occasion-card, .template-card, .feature-card, .step, .pricing-card, .review-card, .comparison-card, .faq-item, .section-header'
    )
    revealEls.forEach(el => el.classList.add('reveal'))

    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    revealEls.forEach(el => observer.observe(el))

    const grids = document.querySelectorAll('.features-grid, .templates-grid, .reviews-grid')
    grids.forEach(grid => {
      const gridObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((child, i) => {
              ;(child as HTMLElement).style.transitionDelay = `${i * 0.08}s`
              child.classList.add('visible')
            })
            gridObs.unobserve(entry.target)
          }
        })
      }, { threshold: 0.1 })
      gridObs.observe(grid)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const cards = heroCardsRef.current
    if (!cards) return
    const handleMove = (e: MouseEvent) => {
      const rect = cards.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      cards.querySelectorAll('.hero-card').forEach((card, i) => {
        const factor = (i - 1) * 5
        ;(card as HTMLElement).style.transform = `translateY(${i === 1 ? -20 : 0}px) rotate(${(i - 1) * 5 + x * factor}deg) translateX(${x * factor}px)`
      })
    }
    const handleLeave = () => {
      cards.querySelectorAll('.hero-card').forEach((card, i) => {
        const el = card as HTMLElement
        if (i === 0) el.style.transform = 'rotate(-5deg)'
        else if (i === 1) el.style.transform = 'translateY(-20px)'
        else el.style.transform = 'rotate(5deg)'
      })
    }
    cards.addEventListener('mousemove', handleMove)
    cards.addEventListener('mouseleave', handleLeave)
    return () => {
      cards.removeEventListener('mousemove', handleMove)
      cards.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const templates = [
    {
      category: 'wedding', preview: 'royal-wedding', badge: 'Popular', badgeClass: '',
      templateId: 'royal-rajwada', previewUrl: '/templates/royal-rajwada.html',
      title: 'Royal Rajwada', desc: 'Majestic palace-inspired design with gold accents',
      tag: 'Wedding', colors: ['#8B1A1A','#D4AF37','#FFF8DC'],
      visual: (
        <div className="tpl-invite">
          <svg className="tpl-frame-svg" viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <rect x="10" y="10" width="180" height="300" fill="none" stroke="rgba(212,175,55,0.4)" strokeWidth="1.2"/>
            <rect x="16" y="16" width="168" height="288" fill="none" stroke="rgba(212,175,55,0.2)" strokeWidth="0.6"/>
            <path d="M10 10 L32 10 M10 10 L10 32" stroke="rgba(212,175,55,0.7)" strokeWidth="2"/>
            <path d="M190 10 L168 10 M190 10 L190 32" stroke="rgba(212,175,55,0.7)" strokeWidth="2"/>
            <path d="M10 310 L32 310 M10 310 L10 288" stroke="rgba(212,175,55,0.7)" strokeWidth="2"/>
            <path d="M190 310 L168 310 M190 310 L190 288" stroke="rgba(212,175,55,0.7)" strokeWidth="2"/>
            <path d="M70 168 Q100 158 130 168" stroke="rgba(212,175,55,0.45)" strokeWidth="0.8" fill="none"/>
            <circle cx="100" cy="168" r="2.5" fill="rgba(212,175,55,0.5)"/>
            <path d="M70 172 Q100 182 130 172" stroke="rgba(212,175,55,0.45)" strokeWidth="0.8" fill="none"/>
            <circle cx="100" cy="80" r="18" fill="none" stroke="rgba(212,175,55,0.25)" strokeWidth="1"/>
            <circle cx="100" cy="80" r="12" fill="none" stroke="rgba(212,175,55,0.15)" strokeWidth="0.8"/>
          </svg>
          <div className="tpl-content" style={{ color: 'white' }}>
            <div className="tpl-emoji">🪷</div>
            <div className="tpl-event-label" style={{ color: 'rgba(212,175,55,0.8)' }}>Wedding Invitation</div>
            <div className="tpl-names">Priya<br/>&amp; Arjun</div>
            <div className="tpl-divider" style={{ background: 'rgba(212,175,55,0.5)' }} />
            <div className="tpl-date-label">24 December 2026</div>
            <div className="tpl-venue">The Palace Grounds, Jaipur</div>
          </div>
        </div>
      ),
    },
    {
      category: 'wedding', preview: 'theatre-wedding', badge: 'New', badgeClass: 'new-badge',
      templateId: 'theatre-wedding', previewUrl: '/templates/theatre-wedding.html',
      title: 'Theatre Romance', desc: 'Elegant theatre curtain reveal with vintage charm',
      tag: 'Wedding', colors: ['#5c1a1a','#f5f0e8','#D4AF37'],
      visual: (
        <img src="/template-previews/theatre-romance-preview.jpg" alt="Theatre Romance wedding invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'wedding', preview: 'floral-wedding', badge: '', badgeClass: '',
      templateId: 'pushpa-mala', previewUrl: '',
      title: 'Pushpa Mala', desc: 'Soft floral elegance with sage & dusty rose on warm ivory',
      tag: 'Wedding', colors: ['#7B9470','#C49A8E','#F7F3EE'],
      visual: (
        <img src="/template-previews/pushpa-mala-preview.jpg" alt="Pushpa Mala floral wedding invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'wedding', preview: 'south-indian', badge: '', badgeClass: '',
      templateId: 'temple-bells', previewUrl: '',
      title: 'Temple Bells', desc: 'South Indian elegance on warm ivory — muted gold temple arch with soft terracotta',
      tag: 'Wedding', colors: ['#FBF7EF','#A8823A','#5E8A6A'],
      visual: (
        <img src="/template-previews/temple-bells-preview.jpg" alt="Temple Bells South Indian wedding invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'birthday', preview: 'kids-birthday', badge: '', badgeClass: '',
      templateId: 'rangeen-jashn', previewUrl: '',
      title: 'Rangeen Jashn', desc: 'Soft peach & warm coral birthday design with delicate botanical borders',
      tag: 'Birthday', colors: ['#FEF8F2','#C97860','#A85C3C'],
      visual: (
        <img src="/template-previews/rangeen-jashn-preview.jpg" alt="Rangeen Jashn birthday invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'birthday', preview: 'elegant-birthday', badge: '', badgeClass: '',
      templateId: 'golden-milestone', previewUrl: '',
      title: 'Golden Milestone', desc: 'Warm champagne cream design with muted gold typography for milestone birthdays',
      tag: 'Birthday', colors: ['#FDFAF0','#B89030','#5A4010'],
      visual: (
        <img src="/template-previews/golden-milestone-preview.jpg" alt="Golden Milestone birthday invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'anniversary', preview: 'silver-anniversary', badge: '', badgeClass: '',
      templateId: 'golden-anniversary', previewUrl: '/templates/golden-anniversary.html',
      title: 'Silver Jubilee', desc: 'Soft silver-lavender design with two interlocking rings for 25th anniversaries',
      tag: 'Anniversary', colors: ['#F8F7FC','#8888A8','#3A3A5A'],
      visual: (
        <img src="/template-previews/silver-jubilee-preview.jpg" alt="Silver Jubilee anniversary invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'engagement', preview: 'roka-card', badge: '', badgeClass: '',
      templateId: 'roka-celebrations', previewUrl: '',
      title: 'Roka Celebrations', desc: 'Romantic ivory & dusty rose engagement design with delicate ring motif',
      tag: 'Engagement', colors: ['#FAF4F0','#C4888A','#C9A462'],
      visual: (
        <img src="/template-previews/roka-celebrations-preview.jpg" alt="Roka Celebrations engagement invitation" className="tpl-img-preview" />
      ),
    },
    {
      category: 'housewarming', preview: 'housewarming-card', badge: '', badgeClass: '',
      templateId: 'griha-pravesh', previewUrl: '',
      title: 'Shubh Griha Pravesh', desc: 'Warm ivory & saffron design with an elegant house arch and diya motif',
      tag: 'Housewarming', colors: ['#FAF2DF','#C08A3A','#3D2B1F'],
      visual: (
        <img src="/template-previews/griha-pravesh-preview.jpg" alt="Shubh Griha Pravesh housewarming invitation" className="tpl-img-preview" />
      ),
    },
  ]

  const faqs = [
    { q: 'How do I share the invitation with my guests?', a: "You'll receive a unique link for your invitation. Share it directly via WhatsApp, SMS, Email, Instagram, or any messaging app. Guests simply tap the link to view your beautiful invitation — no app download needed!" },
    { q: "Can I edit the invitation after it's shared?", a: 'Absolutely! You can update text, venue details, timings, or any information anytime. Changes reflect instantly for all guests. This is one of the biggest advantages over paper invitations.' },
    { q: 'How quickly will my invitation be ready?', a: 'Starter & Premium plans are ready within 24-48 hours. Royal (custom design) plans take 5-7 business days depending on complexity. Need it faster? Ask about our express delivery option!' },
    { q: 'Can I add multiple events in one invitation?', a: 'Yes! Premium and Royal plans support multiple events (Mehendi, Sangeet, Haldi, Wedding, Reception) within a single invitation. Each event has its own section with separate RSVP tracking.' },
    { q: 'Is there a limit on the number of guests?', a: "Starter plan supports up to 100 RSVPs. Premium and Royal plans have unlimited guest support. The invitation link itself can be viewed by anyone — there's no view limit!" },
    { q: 'What payment methods do you accept?', a: "We accept UPI (GPay, PhonePe, Paytm), credit/debit cards, net banking, and wallets. It's a one-time payment — no subscriptions, no hidden charges." },
  ]

  const filteredTemplates = activeFilter === 'all' ? templates : templates.filter(t => t.category === activeFilter)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Nimantran',
    url: 'https://nimantran.in',
    description: 'Create beautiful digital wedding, birthday & celebration invitations. 200+ templates in 15+ Indian languages.',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: '0',
      highPrice: '2999',
      priceCurrency: 'INR',
      offerCount: '3',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '10000',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Floating Decorative Elements */}
      <div className="floating-decor">
        <span className="diya diya-1">🪔</span>
        <span className="diya diya-2">✦</span>
        <span className="diya diya-3">❋</span>
        <span className="diya diya-4">✧</span>
        <span className="diya diya-5">🪷</span>
      </div>

      {/* Navigation */}
      <header>
      <nav className={`navbar${navScrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">🪷</span>
            <span className="logo-text">Nimantran</span>
          </a>
          {mobileMenuOpen && <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)} />}
          <div className={`nav-links${mobileMenuOpen ? ' active' : ''}`} id="navLinks">
            <div className="mobile-menu-header">
              <a href="/" className="logo">
                <span className="logo-icon">🪷</span>
                <span className="logo-text">Nimantran</span>
              </a>
            </div>
            <div className="mobile-menu-body">
              <p className="mobile-menu-label">Explore</p>
              {['templates','features','how-it-works','pricing','reviews'].map(id => (
                <a key={id} href={`#${id}`} className="mobile-menu-item" onClick={e => { e.preventDefault(); scrollTo(id); setMobileMenuOpen(false) }}>
                  {id === 'how-it-works' ? 'How It Works' : id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              ))}
            </div>
            <div className="mobile-menu-footer">
              <Link href="/login" className="mobile-login-btn" onClick={() => setMobileMenuOpen(false)}>Login / Sign Up</Link>
              <a href="#pricing" className="mobile-create-btn" onClick={e => { e.preventDefault(); scrollTo('pricing'); setMobileMenuOpen(false) }}>Create Invitation</a>
            </div>
          </div>
          <div className="nav-actions">
            <Link href="/login" className="btn btn-outline btn-sm">Login</Link>
            <a href="#pricing" className="btn btn-primary btn-sm" onClick={e => { e.preventDefault(); scrollTo('pricing') }}>Create Invitation</a>
            <button className={`mobile-menu-btn${mobileMenuOpen ? ' active' : ''}`} aria-label="Toggle menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>
      </header>

      <main>
      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-bg-pattern" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Trusted by 10,000+ Indian families
          </div>
          <h1 className="hero-title">
            <span className="hero-line-1">Beautiful Digital</span>
            <span className="hero-line-2"><em className="script-text">Invitations</em></span>
            <span className="hero-line-3">for Every Celebration</span>
          </h1>
          <p className="hero-subtitle">
            From grand weddings to intimate birthdays — create stunning, shareable invitations
            in Hindi, English, Tamil, Telugu &amp; 15+ Indian languages. Share via WhatsApp in seconds.
          </p>
          <div className="hero-cta">
            <a href="#templates" className="btn btn-primary btn-lg" onClick={e => { e.preventDefault(); scrollTo('templates') }}>
              <span>Browse Templates</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
            <a href="#how-it-works" className="btn btn-ghost btn-lg" onClick={e => { e.preventDefault(); scrollTo('how-it-works') }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              <span>View Live Demo</span>
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat"><div className="stat-number">10K+</div><div className="stat-label">Happy Families</div></div>
            <div className="stat-divider" />
            <div className="stat"><div className="stat-number">200+</div><div className="stat-label">Templates</div></div>
            <div className="stat-divider" />
            <div className="stat"><div className="stat-number">4.9★</div><div className="stat-label">Rating</div></div>
            <div className="stat-divider" />
            <div className="stat"><div className="stat-number">15+</div><div className="stat-label">Languages</div></div>
          </div>
        </div>

        <div className="hero-cards" ref={heroCardsRef}>
          <div className="hero-card hero-card-1">
            <div className="card-inner">
              <div className="card-pattern wedding-pattern" />
              <div className="card-content">
                <svg className="hero-card-icon" viewBox="0 0 64 64" fill="none">
                  {/* Left ring */}
                  <circle cx="24" cy="34" r="12" fill="none" stroke="white" strokeWidth="3.5" opacity="0.9"/>
                  <circle cx="24" cy="34" r="12" fill="white" opacity="0.06"/>
                  <ellipse cx="18" cy="30" rx="3" ry="2" fill="white" opacity="0.12" transform="rotate(-20 18 30)"/>
                  {/* Right ring */}
                  <circle cx="40" cy="34" r="12" fill="none" stroke="white" strokeWidth="3.5" opacity="0.9"/>
                  <circle cx="40" cy="34" r="12" fill="white" opacity="0.06"/>
                  <ellipse cx="34" cy="30" rx="3" ry="2" fill="white" opacity="0.12" transform="rotate(-20 34 30)"/>
                  {/* Diamond on top */}
                  <path d="M28 14l4-6 4 6-4 5z" fill="white" opacity="0.95"/>
                  <path d="M28 14l4 5 4-5" fill="white" opacity="0.15"/>
                  <path d="M28 14h8" stroke="white" strokeWidth="0.8" opacity="0.3"/>
                  <ellipse cx="31" cy="12" rx="1.2" ry="1.8" fill="white" opacity="0.2"/>
                  {/* Sparkles */}
                  <path d="M20 16l-1-3 1 3 3-1-3 1-1 3 1-3-3 1 3-1z" fill="white" opacity="0.4"/>
                  <path d="M44 16l-1-3 1 3 3-1-3 1-1 3 1-3-3 1 3-1z" fill="white" opacity="0.35"/>
                  <circle cx="38" cy="11" r="1" fill="white" opacity="0.25"/>
                  <circle cx="26" cy="11" r="0.8" fill="white" opacity="0.2"/>
                </svg>
                <span className="card-type">Wedding</span>
                <span className="card-names">Priya &amp; Arjun</span>
              </div>
            </div>
          </div>
          <div className="hero-card hero-card-2">
            <div className="card-inner">
              <div className="card-pattern birthday-pattern" />
              <div className="card-content">
                <svg className="hero-card-icon" viewBox="0 0 64 64" fill="none">
                  <rect x="14" y="30" width="36" height="20" rx="4" fill="white" opacity="0.95"/>
                  <rect x="14" y="36" width="36" height="5" rx="0" fill="white" opacity="0.15"/>
                  <rect x="18" y="26" width="28" height="4" rx="2" fill="white" opacity="0.7"/>
                  <rect x="29" y="14" width="6" height="12" rx="2.5" fill="white" opacity="0.85"/>
                  <ellipse cx="32" cy="11" rx="3" ry="4" fill="#FFE082"/>
                  <ellipse cx="32" cy="10.5" rx="1.5" ry="2.2" fill="#FFCC02" opacity="0.8"/>
                  <ellipse cx="31.5" cy="9.5" rx="0.8" ry="1.2" fill="white" opacity="0.5"/>
                  <circle cx="22" cy="38" r="1.5" fill="white" opacity="0.15"/>
                  <circle cx="42" cy="38" r="1.5" fill="white" opacity="0.15"/>
                  <circle cx="32" cy="44" r="1.5" fill="white" opacity="0.12"/>
                </svg>
                <span className="card-type">Birthday</span>
                <span className="card-names">Aarav turns 5!</span>
              </div>
            </div>
          </div>
          <div className="hero-card hero-card-3">
            <div className="card-inner">
              <div className="card-pattern anniversary-pattern" />
              <div className="card-content">
                <svg className="hero-card-icon" viewBox="0 0 64 64" fill="none">
                  {/* Left glass */}
                  <path d="M14 12 C14 12 12 28 20 34 L20 46" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9"/>
                  <path d="M26 12 C26 12 28 28 20 34" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9"/>
                  <path d="M14 12 L26 12" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
                  <path d="M14 46 L26 46" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
                  <path d="M14 12 C14 12 12 26 20 32 C28 26 26 12 26 12" fill="white" opacity="0.15"/>
                  {/* Right glass */}
                  <path d="M38 12 C38 12 36 28 44 34 L44 46" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9"/>
                  <path d="M50 12 C50 12 52 28 44 34" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9"/>
                  <path d="M38 12 L50 12" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
                  <path d="M38 46 L50 46" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"/>
                  <path d="M38 12 C38 12 36 26 44 32 C52 26 50 12 50 12" fill="white" opacity="0.15"/>
                  {/* Clink sparkle */}
                  <circle cx="32" cy="8" r="2.5" fill="white" opacity="0.85"/>
                  <circle cx="32" cy="8" r="1.2" fill="white" opacity="0.4"/>
                  <path d="M32 3 L32 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
                  <path d="M28 5 L29.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                  <path d="M36 5 L34.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                  <circle cx="29" cy="11" r="1" fill="white" opacity="0.25"/>
                  <circle cx="35" cy="10" r="0.8" fill="white" opacity="0.2"/>
                </svg>
                <span className="card-type">Anniversary</span>
                <span className="card-names">25 Golden Years</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <div className="scroll-line" />
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Templates Showcase */}
      <section className="templates" id="templates">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Every Occasion, Handcrafted</span>
            <h2 className="section-title">Choose Your <em className="script-text">Perfect</em> Template</h2>
            <p className="section-desc">From traditional Indian ceremonies to modern milestones — lovingly designed templates you can customize and share.</p>
          </div>

          <div className="template-filters-iconic">
            <button className={`filter-pill${activeFilter === 'all' ? ' active' : ''}`} onClick={() => setActiveFilter('all')}>
              <span className="filter-pill-icon" style={{ background: '#F5F3FF' }}>
                <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="2" fill="#8B5CF6" opacity="0.85"/><rect x="14" y="3" width="7" height="7" rx="2" fill="#8B5CF6" opacity="0.6"/><rect x="3" y="14" width="7" height="7" rx="2" fill="#8B5CF6" opacity="0.6"/><rect x="14" y="14" width="7" height="7" rx="2" fill="#8B5CF6" opacity="0.85"/></svg>
              </span>
              <span className="filter-pill-label">All</span>
            </button>
            {[
              { filter: 'wedding', bg: '#FFF5F5', title: 'Wedding',
                icon: <svg viewBox="0 0 56 56" fill="none"><circle cx="20" cy="30" r="11" fill="none" stroke="#C53030" strokeWidth="3" opacity="0.85"/><circle cx="36" cy="30" r="11" fill="none" stroke="#C53030" strokeWidth="3" opacity="0.85"/><circle cx="20" cy="30" r="11" fill="#C53030" opacity="0.05"/><circle cx="36" cy="30" r="11" fill="#C53030" opacity="0.05"/><path d="M24 12l4-5 4 5-4 4z" fill="#C53030" opacity="0.8"/></svg> },
              { filter: 'birthday', bg: '#FFF7ED', title: 'Birthday',
                icon: <svg viewBox="0 0 56 56" fill="none"><rect x="10" y="26" width="36" height="20" rx="4" fill="#ED8936" opacity="0.85"/><rect x="14" y="22" width="28" height="4" rx="2" fill="#ED8936" opacity="0.6"/><rect x="25" y="10" width="6" height="12" rx="2.5" fill="#ED8936" opacity="0.75"/><ellipse cx="28" cy="7.5" rx="3" ry="4" fill="#FEFCBF"/></svg> },
              { filter: 'anniversary', bg: '#FFFFF0', title: 'Anniversary',
                icon: <svg viewBox="0 0 56 56" fill="none"><path d="M12 10 C12 10 10 24 18 30 L18 40" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85"/><path d="M24 10 C24 10 26 24 18 30" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85"/><path d="M12 10 L24 10" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" opacity="0.85"/><path d="M12 40 L24 40" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" opacity="0.85"/><path d="M32 10 C32 10 30 24 38 30 L38 40" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85"/><path d="M44 10 C44 10 46 24 38 30" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85"/><path d="M32 10 L44 10" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" opacity="0.85"/><path d="M32 40 L44 40" stroke="#B7791F" strokeWidth="2.5" strokeLinecap="round" opacity="0.85"/></svg> },
              { filter: 'engagement', bg: '#FFF5F7', title: 'Engagement',
                icon: <svg viewBox="0 0 56 56" fill="none"><defs><linearGradient id="eng1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#D53F8C"/><stop offset="100%" stopColor="#ED64A6"/></linearGradient></defs><circle cx="28" cy="30" r="12" fill="none" stroke="url(#eng1)" strokeWidth="3.5"/><path d="M21 18l7-8 7 8" fill="url(#eng1)"/><rect x="25.5" y="18" width="5" height="6" rx="1" fill="url(#eng1)"/><circle cx="28" cy="10.5" r="3" fill="#ECC94B"/></svg> },
              { filter: 'baby', bg: '#F0FFF4', title: 'Baby Shower',
                icon: <svg viewBox="0 0 56 56" fill="none"><path d="M16 18 C16 18 14 18 14 22 L14 36 C14 38 16 40 18 40 L38 40 C40 40 42 38 42 36 L42 24 C42 20 38 18 38 18" stroke="#38A169" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.85"/><path d="M16 18 C16 18 18 8 28 8 C38 8 40 18 40 18" fill="#38A169" opacity="0.7"/><path d="M40 18 L46 10" stroke="#38A169" strokeWidth="2.8" strokeLinecap="round" opacity="0.85"/><circle cx="20" cy="44" r="4" fill="#38A169" opacity="0.8"/><circle cx="36" cy="44" r="4" fill="#38A169" opacity="0.8"/></svg> },
              { filter: 'housewarming', bg: '#FFFAF0', title: 'Griha Pravesh',
                icon: <svg viewBox="0 0 56 56" fill="none"><ellipse cx="28" cy="42" rx="12" ry="4" fill="#C05621" opacity="0.8"/><path d="M16 42 V30 C16 24 20 20 28 20 C36 20 40 24 40 30 V42" fill="#C05621" opacity="0.75"/><ellipse cx="28" cy="20" rx="8" ry="3" fill="#C05621" opacity="0.9"/><circle cx="28" cy="14" r="5" fill="#8B5E3C" opacity="0.8"/><path d="M28 18 C24 14 18 12 16 14 C18 14 24 16 28 18z" fill="#38A169" opacity="0.7"/><path d="M28 18 C32 14 38 12 40 14 C38 14 32 16 28 18z" fill="#38A169" opacity="0.7"/></svg> },
              { filter: 'festival', bg: '#FFF5F5', title: 'Festivals',
                icon: <svg viewBox="0 0 56 56" fill="none"><ellipse cx="28" cy="40" rx="14" ry="5" fill="#C53030" opacity="0.8"/><path d="M14 40 C14 32 18 28 28 28 C38 28 42 32 42 40" fill="#C53030" opacity="0.7"/><ellipse cx="28" cy="28" rx="10" ry="3" fill="#C53030" opacity="0.85"/><rect x="27" y="18" width="2.5" height="10" rx="1" fill="#C53030" opacity="0.6"/><path d="M28.2 6 C24 12 24 16 28.2 18 C32.4 16 32.4 12 28.2 6z" fill="#ECC94B" opacity="0.9"/></svg> },
            ].map(o => (
              <button key={o.filter} className={`filter-pill${activeFilter === o.filter ? ' active' : ''}`} onClick={() => setActiveFilter(o.filter)}>
                <span className="filter-pill-icon" style={{ background: o.bg }}>
                  {o.icon}
                </span>
                <span className="filter-pill-label">{o.title}</span>
              </button>
            ))}
          </div>

          <div className="templates-grid">
            {filteredTemplates.map(t => (
              <div key={t.title} className="template-card" data-category={t.category}>
                <div className={`template-preview ${t.preview}`}>
                  {t.badge && <div className={`template-badge ${t.badgeClass}`}>{t.badge}</div>}
                  <div className="template-overlay">
                    <button className="btn btn-white btn-sm" onClick={() => {
                      if (t.previewUrl) window.open(t.previewUrl, '_blank')
                      else toast('Preview coming soon for this template!')
                    }}>Preview</button>
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={creatingTemplate === t.templateId}
                      onClick={() => handleUseTemplate(t.templateId, t.title)}
                    >
                      {creatingTemplate === t.templateId ? 'Creating...' : 'Use Template'}
                    </button>
                  </div>
                  <div className="template-visual">{t.visual}</div>
                </div>
                <div className="template-info">
                  <h4>{t.title}</h4>
                  <p>{t.desc}</p>
                  <div className="template-meta">
                    <span className="template-tag">{t.tag}</span>
                    <span className="template-colors">
                      {t.colors.map((c, i) => <i key={i} className="color-dot" style={{ background: c }} />)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="templates-cta">
            <p>Can&apos;t find your style? <a href="#contact" onClick={e => { e.preventDefault(); scrollTo('contact') }}>Tell us your vision</a> — we&apos;ll craft it for you.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Nimantran?</span>
            <h2 className="section-title">Everything You Need, <em className="script-text">Nothing</em> You Don&apos;t</h2>
            <p className="section-desc">More than just a pretty card — it&apos;s a complete digital invitation experience.</p>
          </div>
          <div className="features-grid">
            {[
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <rect x="6" y="10" width="28" height="28" rx="6" fill="#8B1A1A" opacity="0.08"/>
                  <rect x="6" y="10" width="28" height="28" rx="6" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <path d="M10 32 L18 22 L23 27 L28 20 L34 28" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.5"/>
                  <circle cx="36" cy="14" r="10" fill="#25D366"/>
                  <path d="M30 14 c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6c-1.1 0-2.1-.3-3-.8l-3.5 1 1-3.3c-.3-.8-.5-1.9-.5-2.9z" fill="white" opacity="0.95"/>
                  <path d="M33.5 12.5 c.2-.4.5-.4.7-.4l.6.01c.2 0 .5.07.8.5l.6 1c.2.3.1.7-.1.9l-.4.5c-.1.1-.1.3 0 .4.5.8 1.2 1.5 2 2 .1.1.3.1.4 0l.5-.4c.2-.2.6-.3.9-.1l1 .6c.4.3.5.6.5.8 0 .4-.4 1.3-1.3 1.5-.9.2-2.3.1-4.2-1.8-1.9-1.9-2-3.3-1.8-4.2.1-.6.7-1.1 1.1-1.3z" fill="#25D366"/>
                </svg>, title: 'WhatsApp Sharing', desc: 'One-tap sharing via WhatsApp, SMS, Email & social media. Guests open it instantly — no app downloads needed.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <rect x="6" y="8" width="36" height="32" rx="6" fill="#8B1A1A" opacity="0.08"/>
                  <rect x="6" y="8" width="36" height="32" rx="6" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <rect x="6" y="8" width="36" height="10" rx="6" fill="#8B1A1A" opacity="0.12"/>
                  <path d="M14 13 h6" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
                  <circle cx="34" cy="13" r="3" fill="#8B1A1A" opacity="0.3"/>
                  <path d="M12 25 h8" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                  <path d="M12 31 h5" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.35"/>
                  <circle cx="34" cy="28" r="8" fill="#D4AF37" opacity="0.9"/>
                  <path d="M30 28 l2.5 2.5 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>, title: 'RSVP & Guest List', desc: 'Track confirmations in real-time. Manage dietary preferences, plus-ones, and export everything to Excel.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="18" fill="#8B1A1A" opacity="0.07"/>
                  <circle cx="24" cy="24" r="18" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.18"/>
                  <circle cx="24" cy="24" r="10" fill="#8B1A1A" opacity="0.1"/>
                  <path d="M24 14 v10 l7 4" stroke="#8B1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="24" cy="24" r="2.5" fill="#8B1A1A" opacity="0.7"/>
                  <path d="M14 10 l2 2M34 10 l-2 2M8 24 h2M38 24 h2" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                </svg>, title: 'Multi-Event Support', desc: 'One invitation for all functions — Mehendi, Sangeet, Haldi, Wedding & Reception with separate RSVP.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="6" width="32" height="36" rx="6" fill="#8B1A1A" opacity="0.08"/>
                  <rect x="8" y="6" width="32" height="36" rx="6" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <path d="M16 16 h7" stroke="#8B1A1A" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
                  <path d="M16 22 h10" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.45"/>
                  <path d="M16 28 h6" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.3"/>
                  <circle cx="33" cy="15" r="7" fill="#D4AF37" opacity="0.9"/>
                  <path d="M30 15 l1.5 1.5 3.5-3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M29 37 c0-2.8 1.8-4 4-4s4 1.2 4 4" stroke="#8B1A1A" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
                  <circle cx="33" cy="30" r="2.5" fill="#8B1A1A" opacity="0.2"/>
                </svg>, title: '15+ Indian Languages', desc: 'Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi & many more.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <rect x="10" y="14" width="20" height="26" rx="4" fill="#8B1A1A" opacity="0.08"/>
                  <rect x="10" y="14" width="20" height="26" rx="4" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <path d="M14 20 h12M14 25 h8M14 30 h10" stroke="#8B1A1A" strokeWidth="1.5" strokeLinecap="round" opacity="0.35"/>
                  <circle cx="35" cy="18" r="9" fill="#8B1A1A" opacity="0.9"/>
                  <path d="M31 18 l3 3 5-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0"/>
                  <path d="M32 16 c0-1.7 1.3-3 3-3s3 1.3 3 3v4h-6z" fill="white" opacity="0.9"/>
                  <rect x="32" y="20" width="6" height="5" rx="1" fill="white" opacity="0.9"/>
                  <rect x="33.5" y="21.5" width="1.2" height="2" rx="0.6" fill="#8B1A1A" opacity="0.7"/>
                  <circle cx="34.1" cy="21.2" r="0.8" fill="#8B1A1A" opacity="0.5"/>
                </svg>, title: 'Music & Animations', desc: 'Add your favorite Bollywood track or devotional song. Beautiful opening animations for that wow factor.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="22" r="14" fill="#8B1A1A" opacity="0.08"/>
                  <circle cx="24" cy="22" r="14" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <circle cx="24" cy="22" r="4" fill="#8B1A1A" opacity="0.7"/>
                  <circle cx="24" cy="22" r="8" fill="none" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.3"/>
                  <path d="M24 36 L24 42" stroke="#8B1A1A" strokeWidth="2.5" strokeLinecap="round" opacity="0.5"/>
                  <path d="M20 40 L24 42 L28 40" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4"/>
                  <circle cx="24" cy="22" r="1.5" fill="white"/>
                  <path d="M14 8 l2 3M34 8 l-2 3M8 20 l3 1M40 20 l-3 1" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" opacity="0.55"/>
                </svg>, title: 'Google Maps & Location', desc: 'Embedded venue maps with directions. Guests navigate to your venue effortlessly with one tap.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="6" width="26" height="36" rx="5" fill="#8B1A1A" opacity="0.08"/>
                  <rect x="8" y="6" width="26" height="36" rx="5" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <path d="M14 15 h14M14 21 h10M14 27 h12M14 33 h7" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.4"/>
                  <circle cx="36" cy="30" r="9" fill="#D4AF37" opacity="0.85"/>
                  <path d="M32 30 l2 2 4.5-4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M31 16 c1-3 6-3 6 0 l-1 6 h-4z" fill="#D4AF37" opacity="0.5"/>
                  <circle cx="34" cy="16" r="2.5" fill="#D4AF37" opacity="0.4"/>
                </svg>, title: 'Fully Customizable', desc: 'Change colors, fonts, photos, text & layout. Your invitation, your way — we just give you the canvas.' },
              { icon: <svg viewBox="0 0 48 48" fill="none">
                  <rect x="6" y="14" width="36" height="22" rx="5" fill="#8B1A1A" opacity="0.08"/>
                  <rect x="6" y="14" width="36" height="22" rx="5" stroke="#8B1A1A" strokeWidth="1.5" opacity="0.2"/>
                  <path d="M10 25 h6M32 25 h6" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.35"/>
                  <rect x="17" y="18" width="14" height="14" rx="3" fill="#8B1A1A" opacity="0.1"/>
                  <path d="M20 25 h3M25 22 v6" stroke="#8B1A1A" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                  <circle cx="38" cy="10" r="6" fill="#D4AF37" opacity="0.9"/>
                  <path d="M38 7 v3 l2 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 38 l2-3M38 38 l-2-3M6 25 l-2-2M42 25 l2-2" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                </svg>, title: 'Live Countdown Timer', desc: 'Build excitement with a beautiful countdown to your big day, visible to every guest.' },
            ].map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="comparison" id="comparison">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Smart Choice</span>
            <h2 className="section-title">Paper vs <em className="script-text">Digital</em></h2>
            <p className="section-desc">We love tradition. But sometimes, the smarter choice is also the beautiful one.</p>
          </div>
          <div className="comparison-cards">
            <div className="comparison-card paper-card">
              <div className="comparison-header">
                <h3>Paper Invitation</h3>
                <p>Approx. cost for 200 guests</p>
              </div>
              <div className="comparison-body">
                {[['Design & Typesetting','₹5,000'],['Printing (200 cards)','₹15,000'],['Envelopes & Packaging','₹3,000'],['Courier / Hand Delivery','₹5,000']].map(([l,r]) => (
                  <div key={l} className="cost-row"><span>{l}</span><span>{r}</span></div>
                ))}
                <div className="cost-total"><span>Total Cost</span><span>~₹28,000</span></div>
              </div>
            </div>
            <div className="comparison-card digital-card">
              <div className="comparison-ribbon">Save ₹25,000+</div>
              <div className="comparison-header">
                <h3>Digital Invitation</h3>
                <p>The smarter, greener choice</p>
              </div>
              <div className="comparison-body">
                <div className="comparison-features">
                  {['No printing or delivery costs','Real-time RSVP tracking','Share via WhatsApp instantly','Update info anytime','Music, maps & animations','Always on guest\'s phone','Eco-friendly 🌿'].map(f => (
                    <div key={f} className="comp-feature"><span className="check">✓</span> {f}</div>
                  ))}
                </div>
                <div className="cost-total digital-total"><span>Starting from</span><span>₹499</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Simple Process</span>
            <h2 className="section-title">Ready in <em className="script-text">3 Simple</em> Steps</h2>
            <p className="section-desc">No design skills needed. Just pick, customize, and share.</p>
          </div>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h3>Pick a Template</h3>
                <p>Browse our collection and choose a design that resonates with your celebration&apos;s vibe and style.</p>
              </div>
              <div className="step-visual">
                <svg className="step-icon-bare" viewBox="0 0 80 80" fill="none">
                  <rect x="8" y="8" width="44" height="56" rx="8" fill="none" stroke="#B8860B" strokeWidth="3"/>
                  <rect x="14" y="16" width="32" height="18" rx="4" fill="#B8860B" opacity="0.12"/>
                  <rect x="14" y="40" width="20" height="3.5" rx="1.75" fill="#B8860B" opacity="0.35"/>
                  <rect x="14" y="48" width="28" height="3.5" rx="1.75" fill="#B8860B" opacity="0.2"/>
                  <rect x="14" y="55" width="15" height="3.5" rx="1.75" fill="#B8860B" opacity="0.15"/>
                  <path d="M56 36 L64 28 C66 26 70 28 68 31 L62 42 L66 42 C68 42 70 44 70 46 L70 56 C70 60 67 63 63 63 L56 63 C52 63 49 60 49 56 L49 42 C49 40 51 38 53 38 L56 38 Z" fill="#D4AF37" opacity="0.85"/>
                  <path d="M56 36 L64 28 C66 26 70 28 68 31 L62 42" fill="white" opacity="0.1"/>
                  <ellipse cx="60" cy="32" rx="2" ry="1.5" fill="white" opacity="0.2"/>
                </svg>
              </div>
            </div>
            <div className="step-connector">
              <svg width="100" height="40" viewBox="0 0 100 40"><path d="M0 20 Q50 0 100 20" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5" /></svg>
            </div>
            <div className="step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h3>Customize It</h3>
                <p>Add your details — names, date, venue, photos, music. Adjust colors, fonts &amp; language. Make it yours.</p>
              </div>
              <div className="step-visual">
                <svg className="step-icon-bare" viewBox="0 0 80 80" fill="none">
                  <line x1="10" y1="70" x2="46" y2="34" stroke="#B8860B" strokeWidth="4" strokeLinecap="round"/>
                  <rect x="42" y="28" width="12" height="12" rx="2" fill="#B8860B" transform="rotate(45 48 34)"/>
                  <rect x="42" y="28" width="12" height="12" rx="2" fill="white" opacity="0.15" transform="rotate(45 48 34)"/>
                  <path d="M58 14 L60 8 L62 14 L68 16 L62 18 L60 24 L58 18 L52 16 Z" fill="#D4AF37"/>
                  <ellipse cx="58.5" cy="13" rx="1.5" ry="1" fill="white" opacity="0.3"/>
                  <path d="M36 10 L37.5 6 L39 10 L43 11.5 L39 13 L37.5 17 L36 13 L32 11.5 Z" fill="#D4AF37" opacity="0.6"/>
                  <path d="M68 36 L69.5 32 L71 36 L75 37.5 L71 39 L69.5 43 L68 39 L64 37.5 Z" fill="#B8860B" opacity="0.4"/>
                  <circle cx="28" cy="18" r="2.5" fill="#D4AF37" opacity="0.5"/>
                  <circle cx="72" cy="24" r="2" fill="#B8860B" opacity="0.35"/>
                </svg>
              </div>
            </div>
            <div className="step-connector">
              <svg width="100" height="40" viewBox="0 0 100 40"><path d="M0 20 Q50 40 100 20" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="5,5" /></svg>
            </div>
            <div className="step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h3>Share &amp; Track</h3>
                <p>Get your unique link. Share on WhatsApp, track RSVPs, manage your guest list — all from one dashboard.</p>
              </div>
              <div className="step-visual">
                <svg className="step-icon-bare" viewBox="0 0 80 80" fill="none">
                  <rect x="18" y="4" width="34" height="62" rx="6" fill="none" stroke="#B8860B" strokeWidth="3"/>
                  <rect x="18" y="4" width="34" height="62" rx="6" fill="#B8860B" opacity="0.06"/>
                  <line x1="18" y1="14" x2="52" y2="14" stroke="#B8860B" strokeWidth="2" opacity="0.3"/>
                  <line x1="18" y1="56" x2="52" y2="56" stroke="#B8860B" strokeWidth="2" opacity="0.3"/>
                  <rect x="31" y="59" width="8" height="3" rx="1.5" fill="#B8860B" opacity="0.3"/>
                  <circle cx="60" cy="28" r="14" fill="#D4AF37" opacity="0.85"/>
                  <circle cx="60" cy="28" r="14" fill="white" opacity="0.06"/>
                  <path d="M54 28c0-3.3 2.7-6 6-6s6 2.7 6 6c0 2.5-1.5 4.6-3.6 5.5L62 37l-3.4-1.7c-.6.1-1 .2-1.6.2-3.3 0-6-2.7-6-6z" fill="white" opacity="0.9"/>
                  <ellipse cx="58.5" cy="26.5" rx="1.5" ry="1" fill="#D4AF37" opacity="0.5"/>
                  <path d="M56 48 L66 42 L56 36" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6"/>
                  <line x1="66" y1="42" x2="44" y2="42" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" opacity="0.45"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="dashboard-preview" id="dashboard">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Your Command Center</span>
            <h2 className="section-title">Manage Everything, <em className="script-text">Effortlessly</em></h2>
            <p className="section-desc">A private dashboard to track every RSVP, manage guests, and keep everything organized.</p>
          </div>
          <div className="dashboard-mockup">
            <div className="dashboard-window">
              <div className="window-bar">
                <div className="window-dots"><span /><span /><span /></div>
                <div className="window-url">dashboard.nimantran.in</div>
              </div>
              <div className="dashboard-content">
                <div className="dash-sidebar">
                  <div className="dash-logo">
                    <svg className="dash-nav-icon" viewBox="0 0 20 20" fill="none"><path d="M10 2C7 2 4 5 4 8c0 2 1.5 3.5 3 4.5L10 18l3-5.5c1.5-1 3-2.5 3-4.5 0-3-3-6-6-6z" fill="#8B1A1A" opacity="0.8"/><circle cx="10" cy="8" r="2" fill="white" opacity="0.5"/></svg>
                    Nimantran
                  </div>
                  <div className="dash-nav">
                    <div className="dash-nav-item active">
                      <svg className="dash-nav-icon" viewBox="0 0 20 20" fill="none"><rect x="2" y="10" width="4" height="8" rx="1" fill="currentColor" opacity="0.7"/><rect x="8" y="6" width="4" height="12" rx="1" fill="currentColor" opacity="0.85"/><rect x="14" y="2" width="4" height="16" rx="1" fill="currentColor"/></svg>
                      Overview
                    </div>
                    <div className="dash-nav-item">
                      <svg className="dash-nav-icon" viewBox="0 0 20 20" fill="none"><circle cx="7" cy="7" r="3.5" fill="currentColor" opacity="0.7"/><circle cx="13" cy="7" r="3.5" fill="currentColor" opacity="0.5"/><path d="M2 17c0-3 2.2-5 5-5s5 2 5 5" fill="currentColor" opacity="0.6"/><path d="M8 17c0-3 2.2-5 5-5s5 2 5 5" fill="currentColor" opacity="0.4"/></svg>
                      Guests
                    </div>
                    <div className="dash-nav-item">
                      <svg className="dash-nav-icon" viewBox="0 0 20 20" fill="none"><rect x="3" y="2" width="14" height="16" rx="2" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.5"/><path d="M7 8l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><line x1="7" y1="14" x2="13" y2="14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/></svg>
                      RSVP
                    </div>
                    <div className="dash-nav-item">
                      <svg className="dash-nav-icon" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="12" r="6" fill="currentColor" opacity="0.12" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="12" r="2.5" fill="currentColor" opacity="0.5"/><path d="M10 4V2M4 10H2M16 10h2M5.5 5.5L4 4M14.5 5.5L16 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.6"/></svg>
                      Design
                    </div>
                    <div className="dash-nav-item">
                      <svg className="dash-nav-icon" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" fill="currentColor" opacity="0.1" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="10" r="2.5" fill="currentColor" opacity="0.6"/><path d="M10 5v-1M10 16v-1M15 10h1M4 10h1M13.5 6.5l.7-.7M5.8 14.2l.7-.7M13.5 13.5l.7.7M5.8 5.8l.7.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                      Settings
                    </div>
                  </div>
                </div>
                <div className="dash-main">
                  <div className="dash-stats-row">
                    <div className="dash-stat confirmed"><div className="dash-stat-num">142</div><div className="dash-stat-label">Confirmed</div></div>
                    <div className="dash-stat pending"><div className="dash-stat-num">38</div><div className="dash-stat-label">Pending</div></div>
                    <div className="dash-stat declined"><div className="dash-stat-num">12</div><div className="dash-stat-label">Declined</div></div>
                    <div className="dash-stat total"><div className="dash-stat-num">192</div><div className="dash-stat-label">Total Guests</div></div>
                  </div>
                  <div className="dash-guest-list">
                    <div className="dash-guest-header"><span>Guest Name</span><span>Status</span><span>Events</span></div>
                    <div className="dash-guest-row"><span>Rajesh Sharma</span><span className="status-badge confirmed"><svg className="status-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" fill="#38A169" opacity="0.15"/><path d="M5 8l2.5 2.5L11.5 6" stroke="#38A169" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg> Confirmed</span><span>All Events</span></div>
                    <div className="dash-guest-row"><span>Priya Patel</span><span className="status-badge confirmed"><svg className="status-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" fill="#38A169" opacity="0.15"/><path d="M5 8l2.5 2.5L11.5 6" stroke="#38A169" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg> Confirmed</span><span>Wedding + Reception</span></div>
                    <div className="dash-guest-row"><span>Amit Kumar</span><span className="status-badge pending-badge"><svg className="status-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" fill="#D69E2E" opacity="0.15"/><circle cx="8" cy="8" r="5" fill="none" stroke="#D69E2E" strokeWidth="1.5"/><path d="M8 5v3.5l2.5 1.5" stroke="#D69E2E" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg> Pending</span><span>—</span></div>
                    <div className="dash-guest-row"><span>Fatima Khan</span><span className="status-badge confirmed"><svg className="status-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" fill="#38A169" opacity="0.15"/><path d="M5 8l2.5 2.5L11.5 6" stroke="#38A169" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg> Confirmed</span><span>Reception Only</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="languages" id="languages">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Truly Indian</span>
            <h2 className="section-title">Your Invitation, <em className="script-text">Your</em> Language</h2>
            <p className="section-desc">India speaks many languages, and so do our invitations.</p>
          </div>
          <div className="languages-marquee">
            <div className="marquee-track">
              {[...Array(2)].map((_, setIdx) =>
                ['🇮🇳 हिन्दी','🇮🇳 English','🇮🇳 தமிழ்','🇮🇳 తెలుగు','🇮🇳 ಕನ್ನಡ','🇮🇳 മലയാളം','🇮🇳 বাংলা','🇮🇳 मराठी','🇮🇳 ગુજરાતી','🇮🇳 ਪੰਜਾਬੀ','🇮🇳 ଓଡ଼ିଆ','🇮🇳 অসমীয়া','🇮🇳 اردو','🇮🇳 سنڌي','🇮🇳 संस्कृतम्'].map((lang, i) => (
                  <div key={`${setIdx}-${i}`} className="lang-chip">{lang}</div>
                ))
              )}
            </div>
          </div>
          <p className="language-note">Each invitation supports up to <strong>3 languages</strong> — guests can switch between them easily.</p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing" id="pricing">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Transparent Pricing</span>
            <h2 className="section-title">Simple Plans, <em className="script-text">No</em> Hidden Fees</h2>
            <p className="section-desc">One-time payment. No subscriptions. No per-guest charges.</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="pricing-header"><h3>Starter</h3><p>Perfect for birthdays &amp; small events</p></div>
              <div className="pricing-amount"><span className="currency">₹</span><span className="price">499</span><span className="period">one-time</span></div>
              <ul className="pricing-features">
                {['1 template design','Customizable text & colors','WhatsApp sharing link','RSVP tracking (up to 100)','1 language','Google Maps embed','6 months active'].map(f => (
                  <li key={f}><span className="check-icon">✓</span> {f}</li>
                ))}
              </ul>
              <Link href="/login" className="btn btn-outline btn-block">Get Started</Link>
            </div>
            <div className="pricing-card popular">
              <div className="popular-badge">Most Popular</div>
              <div className="pricing-header"><h3>Premium</h3><p>Ideal for weddings &amp; big celebrations</p></div>
              <div className="pricing-amount"><span className="currency">₹</span><span className="price">1,499</span><span className="period">one-time</span></div>
              <ul className="pricing-features">
                {['Premium template design','Full customization','WhatsApp + SMS + Email','Unlimited RSVP tracking','Up to 3 languages','Multi-event support','Background music','Photo gallery','Countdown timer','12 months active'].map(f => (
                  <li key={f}><span className="check-icon">✓</span> {f}</li>
                ))}
              </ul>
              <Link href="/login" className="btn btn-primary btn-block">Choose Premium</Link>
            </div>
            <div className="pricing-card">
              <div className="pricing-header"><h3>Royal</h3><p>Bespoke design for grand occasions</p></div>
              <div className="pricing-amount"><span className="currency">₹</span><span className="price">3,999</span><span className="period">one-time</span></div>
              <ul className="pricing-features">
                {['100% custom design','Dedicated designer','Custom animations','Unlimited everything','Video invitation option','Priority support','Digital envelope with seal','24 months active'].map(f => (
                  <li key={f}><span className="check-icon">✓</span> {f}</li>
                ))}
              </ul>
              <Link href="/login" className="btn btn-outline btn-block">Go Royal</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews" id="reviews">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Love from Families</span>
            <h2 className="section-title">What Our <em className="script-text">Families</em> Say</h2>
            <p className="section-desc">Join 10,000+ happy families across India</p>
          </div>
          <div className="reviews-grid">
            {[
              { initials: 'PS', name: 'Priya & Saurabh', loc: 'Wedding, Jaipur', stars: '★★★★★', text: '"Our wedding invitation was absolutely stunning! The Rajwada template looked so royal — every guest complimented it. Sharing via WhatsApp made everything so easy."' },
              { initials: 'AK', name: 'Anita Kapoor', loc: 'Birthday, Mumbai', stars: '★★★★', text: '"Used it for my daughter\'s first birthday. The design was so cute and colorful! The RSVP feature helped us plan the catering perfectly. Took a little time to customise but totally worth it."' },
              { initials: 'RG', name: 'Rahul Gupta', loc: 'Anniversary, Delhi', stars: '★★★★★', text: '"My parents\' 50th anniversary invitation in Hindi was perfect. The music feature playing their favorite song made everyone emotional. Truly special experience."' },
              { initials: 'NM', name: 'Neha Mehta', loc: 'Wedding Planner, Bangalore', stars: '★★★★★', text: '"As a wedding planner, I recommend Nimantran to all my clients. The quality is outstanding and the dashboard makes managing 500+ guests a breeze. Game changer!"' },
              { initials: 'LV', name: 'Lakshmi & Venkatesh', loc: 'Wedding, Chennai', stars: '★★★★', text: '"The Temple Bells template for our South Indian wedding was beautiful. Having the invite in both Tamil and English was a huge plus. Would love even more South Indian designs."' },
              { initials: 'DP', name: 'Deepak Patel', loc: 'Housewarming, Ahmedabad', stars: '★★★★★', text: '"Created a Griha Pravesh invitation in Gujarati and it was beautiful! The rangoli animation when opening the card was such a nice touch. Highly recommended!"' },
            ].map(r => (
              <div key={r.initials} className="review-card">
                <div className="review-stars">{r.stars}</div>
                <p className="review-text">{r.text}</p>
                <div className="review-author">
                  <div className="review-avatar">{r.initials}</div>
                  <div><strong>{r.name}</strong><span>{r.loc}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Strip */}
      <section className="press-strip">
        <div className="container">
          <p className="press-strip-label">As featured in</p>
          <div className="press-logos">
            {[
              { name: 'Times of India', beat: 'Digital Lifestyle' },
              { name: 'YourStory', beat: 'Startup Feature' },
              { name: 'Inc42', beat: 'Top Startup' },
              { name: 'Outlook', beat: 'Wedding Tech' },
              { name: 'Femina', beat: 'Wedding Guide' },
            ].map(p => (
              <a key={p.name} href="#" className="press-logo">
                <span className="press-logo-name">{p.name}</span>
                <span className="press-logo-beat">{p.beat}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq" id="faq">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Got Questions?</span>
            <h2 className="section-title">Frequently Asked <em className="script-text">Questions</em></h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item${activeFaq === i ? ' active' : ''}`}>
                <button className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <svg className="faq-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer"><p>{faq.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="contact">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Create Something <em className="script-text">Unforgettable?</em></h2>
            <p>Your celebration deserves an invitation that&apos;s as special as the occasion itself. Let&apos;s make it happen.</p>
            <div className="cta-buttons">
              <Link href="/login" className="btn btn-white btn-lg">
                <span>Create My Invitation</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
              <a href="https://wa.me/919999999999" className="btn btn-outline-white btn-lg" target="_blank" rel="noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.359 0-4.542-.816-6.26-2.18l-.438-.362-3.168 1.062 1.062-3.168-.362-.438A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <div className="cta-trust">
              <span>🔒 Secure Payment</span>
              <span>⚡ Ready in 24hrs</span>
              <span>💯 Satisfaction Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter" id="newsletter">
        <div className="container">
          <div className="newsletter-inner">
            <span className="newsletter-emoji">💌</span>
            <h2 className="newsletter-title">Get Invitation Inspiration &amp; <em className="script-text">Exclusive Offers</em></h2>
            <p className="newsletter-subtitle">Join 5,000+ families who receive our seasonal template drops, wedding planning tips, and early-bird pricing — straight to their inbox.</p>
            <form className="newsletter-form" onSubmit={e => { e.preventDefault(); toast.success('Subscribed successfully!') }}>
              <input type="email" placeholder="Enter your email address" required aria-label="Email address" />
              <button type="submit" className="btn btn-primary">Subscribe Free</button>
            </form>
            <p className="newsletter-note">🔒 No spam, ever. Unsubscribe anytime with one click.</p>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="/" className="logo">
                <span className="logo-icon">🪷</span>
                <span className="logo-text">Nimantran</span>
              </a>
              <p>Beautiful digital invitations for every Indian celebration. Share joy, save trees.</p>
              <div className="footer-social">
                <a href="#" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg></a>
                <a href="#" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg></a>
                <a href="#" aria-label="Twitter"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
              </div>
            </div>
            <div className="footer-links">
              <h3>Templates</h3>
              <a href="#">Wedding</a><a href="#">Birthday</a><a href="#">Anniversary</a><a href="#">Engagement</a><a href="#">Baby Shower</a><a href="#">Housewarming</a>
            </div>
            <div className="footer-links">
              <h3>Company</h3>
              <a href="#">About Us</a><a href="#">Blog</a><a href="#">Careers</a><a href="#">Contact</a><a href="#">For Planners</a>
            </div>
            <div className="footer-links">
              <h3>Support</h3>
              <a href="#">Help Center</a><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Refund Policy</a><a href="#">Sitemap</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Nimantran. Made with 🪷 in India. All rights reserved.</p>
            <div className="payment-methods">
              <span>UPI</span><span>Visa</span><span>Mastercard</span><span>RuPay</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        className={`back-to-top${showBackToTop ? ' visible' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
      </button>

      {/* Chat Widget */}
      <ChatWidget />
    </>
  )
}
