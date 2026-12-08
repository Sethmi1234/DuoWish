import {
  MousePointer2,
  Mail,
  Lock,
  ImagePlus,
  Download,
  Pencil,
} from 'lucide-react';

const FEATURES = [
  {
    icon: MousePointer2,
    title: 'Real-Time Dual Editing',
    description:
      'See live partner cursors, active selection outlines, and instant updates powered by Liveblocks without overwriting each other.',
  },
  {
    icon: Pencil,
    title: 'Freehand Draw & DIY Kit',
    description:
      'Sketch hearts, borders, and handwritten notes together using Pen, Pencil, Marker, Highlighter, and 14 festive shapes.',
  },
  {
    icon: Lock,
    title: 'Secret Wax-Seal Message',
    description:
      'Tuck away a hidden love note that opens with a romantic reveal only when your recipient breaks the digital wax seal.',
  },
  {
    icon: Mail,
    title: 'Interactive Velvet Envelope',
    description:
      'Present your finished card inside a custom-lined crimson envelope with personalized addressing and wax seal initials.',
  },
  {
    icon: ImagePlus,
    title: 'Couple Photos & Memories',
    description:
      'Upload shared photographs into angled Polaroid frames and collect individual wishes right onto your inside spread.',
  },
  {
    icon: Download,
    title: 'Crisp PNG & Multi-Page PDF',
    description:
      'Export front and inside card pages at 2x resolution for printing, framing, or instant digital gifting.',
  },
];

export function FeaturesShowcase() {
  return (
    <section id="features" className="cozy-velvet-section py-20 sm:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Designed For Romance
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            Everything You Need For Heartfelt Gifting
          </h2>
          <p className="text-sm sm:text-base text-white/75">
            Built with a modern creative studio and intimate keepsake
            features—for Christmas today and every celebration ahead.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-gold/20 bg-white/[0.06] p-6 shadow-card backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white/[0.1]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-burgundy to-burgundy-deep text-gold ring-1 ring-gold/30 shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
