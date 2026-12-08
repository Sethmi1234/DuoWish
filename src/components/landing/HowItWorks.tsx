import { Palette, UserPlus, Send } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: Palette,
    title: 'Pick a Festive Template',
    description:
      'Start from our curated Christmas collection—romantic, cute, minimal, or photo keepsakes—or begin with a blank canvas.',
    accent: 'bg-burgundy/10 text-burgundy',
  },
  {
    number: '02',
    icon: UserPlus,
    title: 'Invite & Design Live Together',
    description:
      'Share a private invitation link. See your partner’s cursor glide across the canvas as you both add photos, wishes, and stickers.',
    accent: 'bg-forest/10 text-forest',
  },
  {
    number: '03',
    icon: Send,
    title: 'Seal & Share Forever',
    description:
      'Hide a secret message behind a wax seal, wrap your card in a digital envelope, and export crisp print-ready PNG or PDF files.',
    accent: 'bg-gold/25 text-charcoal',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
            How CardTogether Works
          </p>
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            From Two Screens to One Keepsake
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted">
            Built so distance never gets in the way of creating something deeply
            personal together.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-border/80 bg-cream/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${step.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-3xl font-semibold text-gold/60">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
