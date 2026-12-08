import { PenLine, Users, Heart } from 'lucide-react';

const STEPS = [
  {
    number: '1.',
    icon: PenLine,
    title: 'Create',
    description:
      'Choose a romantic Christmas template or start from a warm blank stationery page.',
  },
  {
    number: '2.',
    icon: Users,
    title: 'Collaborate',
    description:
      'Invite your partner via a private link and design together live with cursors and doodles.',
  },
  {
    number: '3.',
    icon: Heart,
    title: 'Share',
    description:
      'Seal a secret note inside a velvet envelope or export print-ready PNG & PDF keepsakes.',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#28060B] py-16 sm:py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4 text-center">
          <span className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-gold/80" />
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
            How It Works
          </h2>
          <span className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-gold/80" />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group flex flex-col items-center text-center rounded-2xl border border-gold/25 bg-white/[0.06] px-6 py-9 shadow-card backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-white/[0.1]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-burgundy to-burgundy-deep text-gold ring-1 ring-gold/30 transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-white">
                  <span className="text-gold mr-1.5">{step.number}</span>
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75 max-w-xs">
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
