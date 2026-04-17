const languages = [
  { name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
  { name: 'English', native: 'English', flag: '🇮🇳' },
  { name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
  { name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
  { name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳' },
  { name: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
  { name: 'Marathi', native: 'मराठी', flag: '🇮🇳' },
  { name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳' },
  { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { name: 'Odia', native: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { name: 'Assamese', native: 'অসমীয়া', flag: '🇮🇳' },
  { name: 'Urdu', native: 'اردو', flag: '🇮🇳' },
  { name: 'Sindhi', native: 'سنڌي', flag: '🇮🇳' },
  { name: 'Sanskrit', native: 'संस्कृतम्', flag: '🇮🇳' },
]

const doubled = [...languages, ...languages]

export default function Languages() {
  return (
    <section className="relative overflow-hidden bg-white py-16">
      <div className="mx-auto mb-10 max-w-2xl px-5 text-center">
        <span className="section-badge mb-4">Truly Indian</span>
        <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
          Your Invitation,{' '}
          <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Your</span>{' '}
          Language
        </h2>
        <p className="mt-4 text-[var(--color-text-light)]">
          India speaks many languages, and so do our invitations.
        </p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute top-0 left-0 z-10 h-full w-32 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute top-0 right-0 z-10 h-full w-32 bg-gradient-to-l from-white to-transparent" />

        <div
          className="flex gap-3"
          style={{ animation: 'marquee 50s linear infinite', width: 'max-content' }}
        >
          {doubled.map((lang, i) => (
            <div
              key={`${lang.name}-${i}`}
              className="flex flex-shrink-0 items-center gap-3 rounded-full border border-black/[0.04] bg-white px-5 py-3 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="text-base">{lang.flag}</span>
              <span className="text-base font-bold text-[var(--color-primary)]">{lang.native}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
        Each invitation supports up to <strong>3 languages</strong> — guests can switch between them easily.
      </p>
    </section>
  )
}
