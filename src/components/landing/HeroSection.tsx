'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  ArrowRight,
  MousePointer2,
  Heart,
  Users,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';

export function HeroSection() {
  const { data: session } = useSession();

  return (
    <section className="relative overflow-hidden velvet-crimson-bg pt-24 pb-24 sm:pt-28 sm:pb-32 text-white">
      {/* Falling Snow & Twinkling Stars */}
      <SnowfallOverlay density="festive" tone="light" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-burgundy/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-white/10 px-4 py-1.5 text-xs font-medium text-gold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Romantic Christmas Edition • Design Live Together
            </div>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
              Create Something{' '}
              <span className="italic font-normal text-gold">Beautiful</span>,{' '}
              <span className="block sm:inline">Together.</span>
            </h1>

            <p className="mx-auto max-w-xl font-serif text-lg sm:text-xl leading-relaxed text-white/85 lg:mx-0">
              Design and share heartfelt Christmas greeting cards in real time,
              even when miles apart. Add shared snapshots, hand-draw doodles,
              tuck in a secret message, and seal it in a crimson envelope.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link href={session?.user ? '/dashboard' : '/signup'} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-8 shadow-ruby bg-burgundy hover:bg-burgundy-hover text-white"
                >
                  Start Creating
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/templates" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-7 border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 hover:text-white"
                >
                  Explore Templates
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-3 text-xs font-medium text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold" />
                Live Partner Cursors &amp; Sync
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-4 w-4 text-gold fill-gold/40" />
                Secret Wax-Seal Message
              </span>
            </div>
          </div>

          {/* Right Bespoke Envelope Illustration + Live Collaboration Pills */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[490px]">
              <div className="relative overflow-hidden rounded-[2rem] shadow-card ring-1 ring-gold/25">
                <img
                  src="/images/hero-envelope.jpg"
                  alt="Romantic Christmas greeting card peeking out of a deep crimson velvet envelope with a wax heart seal"
                  className="w-full aspect-square object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/15"
                />
              </div>

              {/* Floating Live Partner Cursors */}
              <div className="pointer-events-none absolute left-2 top-8 sm:-left-4 flex items-center gap-1 animate-float-slow">
                <MousePointer2 className="h-5 w-5 fill-burgundy text-white drop-shadow" />
                <span className="rounded-full border border-white/25 bg-burgundy/95 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-white shadow-card backdrop-blur">
                  Claire is designing
                </span>
              </div>

              <div
                className="pointer-events-none absolute right-2 bottom-16 sm:-right-4 flex items-center gap-1 animate-float-slow"
                style={{ animationDelay: '1.3s' }}
              >
                <MousePointer2 className="h-5 w-5 fill-gold text-charcoal drop-shadow" />
                <span className="rounded-full bg-gold px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-charcoal shadow-card">
                  Daniel added a wish ♡
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Snowy Wave Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 leading-none"
      >
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44 C260 92, 540 12, 860 44 C1120 70, 1300 26, 1440 42 L1440 96 L0 96 Z"
            fill="#28060B"
          />
        </svg>
      </div>
    </section>
  );
}
