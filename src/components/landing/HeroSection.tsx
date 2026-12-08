'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import {
  Sparkles,
  ArrowRight,
  MousePointer2,
  Snowflake,
  Heart,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StaticCardRenderer } from '@/components/shared/StaticCardRenderer';
import { CHRISTMAS_TEMPLATES } from '@/lib/templates/christmasTemplates';
import type { CanvasElement } from '@/types/card';

const SNOWFLAKES = [
  { left: '8%', delay: '0s', duration: '11s', size: 14 },
  { left: '22%', delay: '3s', duration: '14s', size: 10 },
  { left: '38%', delay: '1.5s', duration: '12s', size: 16 },
  { left: '54%', delay: '4.2s', duration: '13s', size: 12 },
  { left: '72%', delay: '0.8s', duration: '15s', size: 14 },
  { left: '88%', delay: '2.4s', duration: '11.5s', size: 11 },
];

export function HeroSection() {
  const { data: session } = useSession();
  const heroTemplate = CHRISTMAS_TEMPLATES[0];

  const heroElements: CanvasElement[] = heroTemplate.frontElements.map(
    (el, i) => ({
      ...el,
      elementId: `hero_${i}`,
    })
  );

  return (
    <section className="relative overflow-hidden bg-cream pt-12 pb-20 sm:pt-16 sm:pb-28">
      {/* Subtle decorative radial glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-burgundy/10 blur-3xl" />

      {/* Subtle animated snowflakes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {SNOWFLAKES.map((flake, idx) => (
          <div
            key={idx}
            className="absolute -top-6 text-gold/45 animate-snowfall"
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          >
            <Snowflake style={{ width: flake.size, height: flake.size }} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial copy */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <Badge
              variant="gold"
              className="px-3.5 py-1 text-xs font-medium tracking-wide"
            >
              <Sparkles className="h-3.5 w-3.5 text-burgundy" />
              Christmas Edition Now Live — Built for Couples & Loved Ones
            </Badge>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Create Something{' '}
              <span className="italic text-burgundy">Beautiful</span>,{' '}
              <span className="text-forest">Together.</span>
            </h1>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-charcoal-muted sm:text-lg lg:mx-0">
              Miles apart this holiday season? Design one heartfelt greeting card
              side-by-side in real time. Drop in shared photos, write personal
              wishes, tuck in a secret message, and seal it in a virtual
              envelope.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link href={session?.user ? '/dashboard' : '/signup'}>
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-8 shadow-soft"
                >
                  Start Creating
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/templates">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-7 border-forest/30 text-forest hover:bg-forest/5"
                >
                  Explore Templates
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-medium text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-burgundy" />
                Live Cursors & Instant Sync
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-4 w-4 text-forest" />
                Secret Message & Digital Envelope
              </span>
            </div>
          </div>

          {/* Right visual showcase mockup */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[460px]">
              {/* Crimson Velvet Envelope backing */}
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-2xl bg-burgundy shadow-card transition-transform duration-500 rotate-2"
              />

              {/* Main Card Mockup */}
              <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-forest shadow-card">
                <StaticCardRenderer
                  background={heroTemplate.frontBackground}
                  elements={heroElements}
                  className="rounded-2xl"
                />

                {/* Simulated Live Collaboration Cursor Pills */}
                <div className="pointer-events-none absolute left-[18%] top-[24%] flex items-center gap-1 animate-float-slow">
                  <MousePointer2 className="h-5 w-5 fill-burgundy text-white drop-shadow" />
                  <span className="rounded-full bg-burgundy px-2.5 py-0.5 text-[11px] font-medium text-cream shadow">
                    Claire is editing
                  </span>
                </div>

                <div
                  className="pointer-events-none absolute right-[12%] bottom-[22%] flex items-center gap-1 animate-float-slow"
                  style={{ animationDelay: '1.2s' }}
                >
                  <MousePointer2 className="h-5 w-5 fill-gold text-charcoal drop-shadow" />
                  <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-semibold text-charcoal shadow">
                    Daniel added a wish
                  </span>
                </div>
              </div>

              {/* Floating Partner Presence Card */}
              <div className="absolute -bottom-5 -left-4 sm:-left-8 flex items-center gap-3 rounded-2xl border border-border bg-white/95 px-4 py-2.5 shadow-soft backdrop-blur">
                <div className="flex -space-x-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-burgundy text-xs font-semibold text-cream">
                    C
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-forest text-xs font-semibold text-cream">
                    D
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-charcoal">
                    2 Partners Designing Live
                  </p>
                  <p className="text-[11px] text-forest flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Changes synced automatically
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
