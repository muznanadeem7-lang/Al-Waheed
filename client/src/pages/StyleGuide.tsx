const SWATCHES = [
  { name: 'ink', label: 'Ink Black', hex: '#121212', className: 'bg-ink' },
  { name: 'ivory', label: 'Ivory', hex: '#F8F4EC', className: 'bg-ivory border border-line' },
  { name: 'gold', label: 'Gold', hex: '#C9A659', className: 'bg-gold' },
  { name: 'gold-soft', label: 'Gold Soft', hex: '#E3CD9A', className: 'bg-gold-soft' },
  { name: 'maroon', label: 'Maroon', hex: '#7E2A3B', className: 'bg-maroon' },
  { name: 'charcoal', label: 'Charcoal', hex: '#2A2422', className: 'bg-charcoal' },
]

export default function StyleGuide() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal px-6 py-10 md:px-16">
      <p className="font-sans text-xs font-semibold uppercase tracking-widest text-gold">
        Cosmetics <span className="mx-2 text-gold">•</span> Haircare
        <span className="mx-2 text-gold">•</span> Perfumes
        <span className="mx-2 text-gold">•</span> Personal Care
      </p>
      <h1 className="font-display text-5xl font-semibold text-ink mt-2 mb-8">
        AL WAHEED STORES — Style Guide
      </h1>

      <section className="mb-12">
        <h2 className="font-display text-2xl font-semibold text-ink mb-4">Color Tokens</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {SWATCHES.map((s) => (
            <div key={s.name} className="rounded-xl overflow-hidden border border-line">
              <div className={`h-20 ${s.className}`} />
              <div className="bg-white p-3">
                <div className="text-sm font-semibold">{s.label}</div>
                <div className="text-xs text-charcoal/60">{s.hex}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl font-semibold text-ink mb-4">Typography</h2>
        <div className="space-y-3 bg-white rounded-xl border border-line p-6">
          <p className="font-display text-4xl font-semibold text-ink">
            Beauty rooted in <em className="text-maroon italic">heritage.</em>
          </p>
          <p className="font-sans text-base text-charcoal">
            Body text in Inter — needs to stay highly legible at small sizes across a catalog this large.
          </p>
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-charcoal/60">
            Skincare <span className="mx-2 text-gold">•</span> Face Makeup
            <span className="mx-2 text-gold">•</span> Eye Makeup
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold text-ink mb-4">
          Product Card (gold-foil hover)
        </h2>
        <div className="w-64">
          <div className="group rounded-[17px] p-[2px] bg-line transition-colors duration-500 hover:bg-gradient-to-br hover:from-gold hover:to-maroon">
            <div className="bg-white rounded-[15px] p-4">
              <div className="h-40 rounded-lg mb-3 bg-gradient-to-br from-[#F1E3CB] to-[#E3CD9A] flex items-center justify-center text-3xl">
                🧴
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-gold mb-1">
                Bioaqua
              </div>
              <div className="text-sm font-semibold text-ink mb-3 leading-snug">
                Moisturizing Face Sheet Masks — 10pcs
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-maroon">Rs. 999</span>
                <button className="w-8 h-8 rounded-full bg-ink text-gold-soft flex items-center justify-center hover:bg-maroon hover:text-white transition-colors">
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
