'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  ArrowRight,
  MousePointer2,
  Heart,
  Users,
  Sparkles,
  Gift,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import {
  FairyLights,
  FloatingHearts,
  GoldSparkles,
  HangingOrnaments,
} from '@/components/shared/FestiveEffects';

const HEADLINE: { text: string; accent?: boolean; breakBefore?: boolean }[] = [
  { text: 'Create' },
  { text: 'Something' },
  { text: 'Beautiful,', accent: true },
  { text: 'Together.', breakBefore: true },
];

function useChristmasCountdown() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let target = new Date(now.getFullYear(), 11, 25);
    if (today > target) target = new Date(now.getFullYear() + 1, 11, 25);
    setDays(Math.round((target.getTime() - today.getTime()) / 86400000));
  }, []);
  return days;
}

export function HeroSection() {
  const { data: session } = useSession();
  const days = useChristmasCountdown();

  const countdownLabel =
    days === null
      ? 'Romantic Christmas Edition'
      : days === 0
        ? 'Merry Christmas, lovebirds!'
        : days === 1
          ? 'Christmas Eve is tonight'
          : `${days} days until Christmas`;

  return (
    <section className="relative overflow-hidden velvet-crimson-bg pt-28 pb-28 sm:pt-32 sm:pb-36 text-white">
      {/* Atmosphere layers */}
      <SnowfallOverlay density="festive" tone="light" />
      <FairyLights className="top-16" />
      <HangingOrnaments className="top-[70px]" />
      <FloatingHearts className="opacity-70" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-burgundy/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[420px] w-[420px] rounded-full bg-gold/15 blur-3xl animate-twinkle"
        style={{ animationDuration: '7s' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 text-xs font-medium text-gold backdrop-blur-sm animate-fade-up"
              style={{ animationDelay: '0.1s' }}
            >
              <Gift className="h-3.5 w-3.5" />
              <span>{countdownLabel}</span>
              <span className="h-1 w-1 rounded-full bg-gold/70" />
              <span className="text-white/85">Design live, together</span>
            </div>

            <h1
              className="font-serif text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.4rem] lg:leading-[1.02]"
              style={{ perspective: '800px' }}
            >
              {HEADLINE.map((w, i) => (
                <span key={w.text}>
                  {w.breakBefore && <br className="hidden sm:block" />}
                  <span
                    className={
                      w.accent
                        ? 'inline-block italic font-normal text-gold-shimmer animate-[wordRise_0.9s_cubic-bezier(0.22,1,0.36,1)_both,shimmerText_4.5s_linear_infinite]'
                        : 'inline-block animate-word-rise'
                    }
                    style={{
                      animationDelay: w.accent
                        ? `${(0.25 + i * 0.14).toFixed(2)}s, 1.4s`
                        : `${(0.25 + i * 0.14).toFixed(2)}s`,
                    }}
                  >
                    {w.text}
                  </span>{' '}
                </span>
              ))}
            </h1>

            <p
              className="mx-auto max-w-xl font-serif text-lg sm:text-xl leading-relaxed text-white/85 lg:mx-0 animate-fade-up"
              style={{ animationDelay: '0.9s' }}
            >
              A cozy little studio for two. Design heartfelt Christmas cards in
              real time—even when you&apos;re miles apart. Doodle, share
              snapshots, whisper over a live call, and seal it all in a crimson
              envelope.
            </p>

            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2 animate-fade-up"
              style={{ animationDelay: '1.1s' }}
            >
              <Link href={session?.user ? '/dashboard' : '/signup'} className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="group relative w-full sm:w-auto overflow-hidden rounded-full px-8 shadow-ruby bg-burgundy hover:bg-burgundy-hover text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-gold"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <Heart className="h-4 w-4 fill-white/30 transition-transform group-hover:scale-125" />
                  Start Creating Together
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/templates" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-7 border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-gold/60 hover:text-white"
                >
                  <Sparkles className="h-4 w-4 text-gold" />
                  Explore Templates
                </Button>
              </Link>
            </div>

            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-3 text-xs font-medium text-white/75 animate-fade-up"
              style={{ animationDelay: '1.3s' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gold" />
                Live cursors &amp; video calls
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-4 w-4 text-gold fill-gold/40 animate-heartbeat" />
                Secret wax-seal love notes
              </span>
            </div>
          </div>

          {/* Right: Frameless Seamless Crimson Velvet Envelope Keepsake */}
          <div
            className="lg:col-span-6 relative flex items-center justify-center animate-fade-up"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="relative w-full max-w-[540px]">
              {/* Soft golden candlelight halo behind envelope */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-10 rounded-full bg-gold/25 blur-3xl animate-twinkle"
                style={{ animationDuration: '5.5s' }}
              />

              {/* Frameless Floating Envelope seamlessly dissolved into crimson hero */}
              <div className="relative animate-envelope-float">
                <div className="relative [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_58%,transparent_98%)] [-webkit-mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black_58%,transparent_98%)]">
                  <img
                    src="/images/hero-envelope.jpg?v=2"
                    alt="Romantic Christmas greeting card peeking out of a deep crimson velvet envelope with a ruby heart wax seal, evergreen pine, ribbon, and gift"
                    className="w-full aspect-square object-cover rotate-[2deg] scale-[1.03] select-none"
                  />
                </div>
                <GoldSparkles />
              </div>

              {/* Floating Live Partner Cursors */}
              <div className="pointer-events-none absolute left-2 top-10 sm:left-0 flex items-center gap-1 animate-float-slow">
                <MousePointer2 className="h-5 w-5 fill-burgundy text-white drop-shadow" />
                <span className="rounded-full border border-white/25 bg-burgundy/95 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-white shadow-card backdrop-blur">
                  Claire is drawing a heart
                </span>
              </div>

              <div
                className="pointer-events-none absolute right-2 bottom-16 sm:right-0 flex items-center gap-1 animate-float-slow"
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
