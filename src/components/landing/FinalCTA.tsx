import Link from 'next/link';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/shared/Reveal';
import {
  FairyLights,
  FloatingHearts,
  GoldSparkles,
} from '@/components/shared/FestiveEffects';

export function FinalCTA() {
  return (
    <section className="cozy-velvet-deep border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/35 velvet-crimson-bg px-6 pt-16 pb-12 text-white shadow-card sm:px-12 sm:pt-20 sm:pb-16">
            <FairyLights count={16} />
            <FloatingHearts tone="gold" className="opacity-55" />
            <GoldSparkles className="opacity-70" />

            <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-gold/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-burgundy/40 blur-2xl" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/10 px-3.5 py-1 text-xs font-medium text-gold backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Ready in under 60 seconds
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
                  Start Your Shared{' '}
                  <span className="italic text-gold-shimmer animate-shimmer-text">
                    Christmas Card
                  </span>{' '}
                  Tonight
                </h2>
                <p className="mx-auto max-w-xl text-sm sm:text-base text-white/80 lg:mx-0">
                  Create your private design studio, send an invite link to your
                  favorite person, and craft a holiday keepsake together.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                  <Link href="/signup" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="group relative w-full sm:w-auto overflow-hidden rounded-full px-8 font-semibold bg-white text-burgundy-deep hover:bg-cream shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold"
                    >
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      Create Free Account
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/templates" className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto rounded-full border-white/35 bg-white/10 px-7 text-white hover:bg-white/20 hover:border-gold/60 hover:text-white"
                    >
                      Browse Templates
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Romantic Couple Keepsake Polaroid Stack */}
              <div className="relative mx-auto flex w-full max-w-sm items-center justify-center py-4 lg:col-span-5">
                <div className="relative w-64 sm:w-72 animate-envelope-float">
                  {/* Back Polaroid */}
                  <div className="absolute -right-6 -top-5 hidden w-44 rotate-6 rounded-2xl bg-white p-2 pb-3 shadow-card ring-1 ring-gold/40 sm:block">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/couple-sidebar.jpg"
                        alt="Happy couple under winter snowfall"
                        className="aspect-square w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Front Main Polaroid */}
                  <div className="relative -rotate-2 rounded-2xl bg-white p-2.5 pb-4 shadow-card ring-1 ring-gold/50 transition-transform duration-500 hover:rotate-0 hover:scale-[1.02]">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/couple-cozy-eve.jpg"
                        alt="Romantic couple embracing beside a Christmas tree"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <p className="mt-2.5 text-center font-script text-2xl text-burgundy">
                      Made for Two ♡
                    </p>
                  </div>

                  {/* Gold Heart Seal Badge */}
                  <div className="absolute -bottom-3 -left-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-br from-gold to-gold-hover text-burgundy-deep shadow-gold">
                    <Heart className="h-5 w-5 fill-current animate-heartbeat" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
