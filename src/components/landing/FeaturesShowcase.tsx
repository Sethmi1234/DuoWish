import {
  MousePointer2,
  Mail,
  Lock,
  ImagePlus,
  Download,
  Pencil,
  Video,
  MessageCircleHeart,
} from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { FloatingHearts } from '@/components/shared/FestiveEffects';

const FEATURES = [
  {
    icon: MousePointer2,
    title: 'Real-Time Dual Editing',
    description:
      'See each other’s cursors, selections and edits instantly—like sitting side by side on the couch.',
  },
  {
    icon: Video,
    title: 'Talk While You Create',
    description:
      'Start a private video or voice call right inside the studio so you can laugh, plan and design together.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Cozy Studio Chat',
    description:
      'Send little notes and festive reactions—❤️ 🎄 ✨—without ever leaving your card.',
  },
  {
    icon: Pencil,
    title: 'Freehand Draw & DIY Kit',
    description:
      'Sketch hearts, borders and handwritten notes with pens, markers, highlighters and 14 festive shapes.',
  },
  {
    icon: Lock,
    title: 'Secret Wax-Seal Message',
    description:
      'Tuck away a hidden love note that only reveals itself when your sweetheart breaks the digital wax seal.',
  },
  {
    icon: Mail,
    title: 'Interactive Velvet Envelope',
    description:
      'Present your card inside a custom-lined crimson envelope with your initials pressed into the seal.',
  },
  {
    icon: ImagePlus,
    title: 'Couple Photos & Memories',
    description:
      'Drop your favourite snapshots into angled Polaroid frames and collect wishes on the inside spread.',
  },
  {
    icon: Download,
    title: 'Crisp PNG & Multi-Page PDF',
    description:
      'Export front and inside pages at 2× resolution for printing, framing or instant digital gifting.',
  },
];

export function FeaturesShowcase() {
  return (
    <section
      id="features"
      className="relative overflow-hidden cozy-velvet-section py-20 sm:py-28 text-white"
    >
      <FloatingHearts tone="gold" className="opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Designed For Romance
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            Everything You Need For{' '}
            <span className="italic text-gold-shimmer animate-shimmer-text">
              Heartfelt
            </span>{' '}
            Gifting
          </h2>
          <p className="text-sm sm:text-base text-white/75">
            A modern creative studio wrapped in candlelight—for Christmas today
            and every celebration you share ahead.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <Reveal key={feat.title} delay={(i % 4) * 110}>
                <div className="romance-card group h-full rounded-3xl border border-gold/15 bg-white/[0.05] p-6 shadow-card backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.09]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-burgundy to-burgundy-deep text-gold ring-1 ring-gold/35 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:shadow-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/72">
                    {feat.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
