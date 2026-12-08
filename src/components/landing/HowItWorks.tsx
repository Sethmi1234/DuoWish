import { PenLine, Users, Heart } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';
import { GoldSparkles } from '@/components/shared/FestiveEffects';

const STEPS = [
  {
    number: '01',
    icon: PenLine,
    title: 'Create',
    description:
      'Pick a romantic Christmas template or start from a warm blank stationery page.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Collaborate',
    description:
      'Invite your partner with a private link—design live with cursors, doodles, chat and video.',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Share',
    description:
      'Seal a secret love note inside a velvet envelope or export print-ready PNG & PDF keepsakes.',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#28060B] py-20 sm:py-28 text-white"
    >
      <GoldSparkles className="opacity-60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center space-y-3">
          <p className="font-script text-3xl text-gold">our little ritual</p>
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-gold/80" />
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              How It Works
            </h2>
            <span className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-gold/80" />
          </div>
        </Reveal>

        <div className="relative mt-14">
          {/* Dashed ribbon connecting the steps */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-[12%] right-[12%] top-6 hidden h-14 w-[76%] md:block"
          >
            <path
              d="M0 30 C 160 -10, 340 70, 500 30 S 840 -10, 1000 30"
              fill="none"
              stroke="#D9A657"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeDasharray="6 9"
            />
          </svg>

          <div className="relative grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={i * 180}>
                  <div className="romance-card group flex h-full flex-col items-center text-center rounded-3xl border border-gold/20 bg-white/[0.05] px-6 pb-9 pt-10 shadow-card backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.09] hover:shadow-[0_24px_60px_-18px_rgba(217,166,87,0.35)]">
                    <div className="relative">
                      <span className="absolute -inset-2 rounded-full bg-gold/20 blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-burgundy to-burgundy-deep text-gold ring-2 ring-gold/40 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[8deg]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="absolute -right-3 -top-2 rounded-full bg-gold px-1.5 py-0.5 text-[10px] font-bold text-burgundy-deep shadow">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-3xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75 max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
