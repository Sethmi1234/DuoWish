import {
  MousePointer2,
  Mail,
  Lock,
  ImagePlus,
  Download,
  HeartHandshake,
} from 'lucide-react';

const FEATURES = [
  {
    icon: MousePointer2,
    title: 'Real-Time Dual Editing',
    description:
      'See live partner cursors, active selection outlines, and instant updates powered by Liveblocks without overwriting each other.',
  },
  {
    icon: Lock,
    title: 'Secret Wax-Seal Message',
    description:
      'Tuck away a hidden love note that opens only when your recipient breaks the digital wax seal.',
  },
  {
    icon: Mail,
    title: 'Interactive Digital Envelope',
    description:
      'Present your finished card inside a custom-lined envelope with gold foil accents and personalized recipient addressing.',
  },
  {
    icon: HeartHandshake,
    title: 'Couple Memories & Wishes',
    description:
      'Collect favorite snapshots and individual promises from both partners and place them right onto your inside spread.',
  },
  {
    icon: ImagePlus,
    title: 'Personal Photo Uploads',
    description:
      'Upload high-resolution photos, pair them with Polaroid frames, and arrange botanical Christmas illustrations effortlessly.',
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
    <section
      id="features"
      className="border-t border-border/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
            Designed For Togetherness
          </p>
          <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            Everything You Need For Heartfelt Gifting
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted">
            Built with a studio-grade canvas editor and intimate keepsake
            features—ready for Christmas today and every celebration ahead.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-border/80 bg-cream/40 p-6 transition-all duration-200 hover:border-gold/60 hover:bg-cream"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy text-gold shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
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
