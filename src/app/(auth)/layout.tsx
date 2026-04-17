export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">

      {/* ── Left brand panel (desktop only) ── */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-light)] flex-col items-center justify-center p-12">

        {/* Background texture */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[var(--color-gold)]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-white/[0.04] rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--color-gold)]/[0.06] rounded-full blur-2xl" />
          {/* Subtle dot grid */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        </div>

        {/* Floating emojis */}
        <span className="absolute top-[12%] left-[8%] text-3xl opacity-15 animate-[float_6s_ease-in-out_infinite]">🪷</span>
        <span className="absolute top-[18%] right-[10%] text-2xl opacity-15 animate-[float_5s_ease-in-out_infinite_1s]">✨</span>
        <span className="absolute bottom-[22%] left-[12%] text-2xl opacity-15 animate-[float_7s_ease-in-out_infinite_2s]">💐</span>
        <span className="absolute bottom-[28%] right-[8%] text-3xl opacity-15 animate-[float_5s_ease-in-out_infinite_0.5s]">🌸</span>

        {/* Content */}
        <div className="relative z-10 max-w-md text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg">
              <span className="text-2xl">💌</span>
            </div>
            <span className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white tracking-tight">
              Nimantran
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-[family-name:var(--font-heading)] text-4xl xl:text-5xl font-bold text-white leading-tight mb-4">
            Beautiful invitations,<br />
            <span className="text-[var(--color-gold)]">made with love</span>
          </h1>
          <p className="text-white/70 text-lg mb-12 leading-relaxed">
            Create stunning digital wedding invitations in minutes and share with everyone you love.
          </p>

          {/* Features */}
          <div className="space-y-4 text-left">
            {[
              { emoji: '🎨', title: 'Beautiful templates', desc: 'Choose from handcrafted designs' },
              { emoji: '⚡', title: 'Ready in minutes', desc: 'Fill details, go live instantly' },
              { emoji: '💬', title: 'Share anywhere', desc: 'WhatsApp, SMS, email — one tap' },
            ].map((f) => (
              <div key={f.title} className="flex items-center gap-4 bg-white/[0.07] backdrop-blur-sm rounded-2xl px-5 py-4 border border-white/10">
                <span className="text-2xl shrink-0">{f.emoji}</span>
                <div>
                  <p className="text-white font-semibold text-sm">{f.title}</p>
                  <p className="text-white/60 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              {['#E91E63', '#9C27B0', '#FF5722', '#4CAF50'].map((color, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: color }}>
                  {['P', 'R', 'A', 'S'][i]}
                </div>
              ))}
            </div>
            <p className="text-white/60 text-sm">
              <span className="text-white font-semibold">2,400+</span> couples already celebrating
            </p>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex flex-col min-h-screen lg:bg-[var(--color-bg)]">

        {/* Mobile background (only on small screens) */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-br from-[var(--color-primary-dark)] via-[var(--color-primary)] to-[var(--color-primary-light)] pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-[var(--color-gold)]/[0.08] rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[var(--color-gold)]/[0.06] rounded-full blur-3xl" />
          <span className="absolute top-[12%] left-[8%] text-2xl opacity-10">🪷</span>
          <span className="absolute top-[18%] right-[12%] text-xl opacity-10">✨</span>
          <span className="absolute bottom-[20%] left-[15%] text-xl opacity-10">💐</span>
          <span className="absolute bottom-[25%] right-[10%] text-2xl opacity-10">🌸</span>
        </div>

        {/* Form area */}
        <div className="relative flex-1 flex flex-col items-center justify-center p-5 lg:p-12">

          {/* Mobile brand header */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <span className="text-lg">💌</span>
            </div>
            <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">Nimantran</span>
          </div>

          <div className="w-full max-w-sm lg:max-w-md">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
