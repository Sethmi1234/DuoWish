'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';
import {
  Loader2,
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Heart,
  Eye,
  EyeOff,
  Video,
} from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import {
  FairyLights,
  FloatingHearts,
  GoldSparkles,
} from '@/components/shared/FestiveEffects';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

function getPasswordStrength(pw: string): {
  level: 0 | 1 | 2 | 3;
  label: string;
  barClass: string;
} {
  if (!pw) return { level: 0, label: '', barClass: '' };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10 || (/[A-Z]/.test(pw) && /[0-9]/.test(pw))) score += 1;
  if (/[^A-Za-z0-9]/.test(pw) && pw.length >= 8) score += 1;

  if (score <= 1) {
    return { level: 1, label: 'Keep going (6+ chars)', barClass: 'bg-burgundy/70' };
  }
  if (score === 2) {
    return { level: 2, label: 'Good password', barClass: 'bg-gold' };
  }
  return { level: 3, label: 'Strong password', barClass: 'bg-emerald-600' };
}

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loginHref = `/login${
    callbackUrl !== '/dashboard'
      ? `?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : ''
  }`;
  const strength = getPasswordStrength(password);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not create your account.');
        setLoading(false);
        return;
      }

      const loginRes = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (loginRes?.error) {
        toast.success('Account created! Please sign in.');
        router.push(loginHref);
        return;
      }

      toast.success('Welcome to DuoWish!');
      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-gradient-to-br from-[#FFFDF9] via-[#FBF7F0] to-[#F3E7D4]">
      {/* Left Warm Candlelight Form Panel */}
      <div className="relative lg:col-span-6 flex flex-col justify-between p-5 sm:p-10 lg:p-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-burgundy/10 blur-3xl"
        />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <BrandLogo href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/80 px-3 py-1.5 text-xs font-medium text-charcoal-muted shadow-sm backdrop-blur transition-colors hover:border-burgundy/40 hover:text-burgundy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>

        {/* Center Card */}
        <div className="relative z-10 mx-auto w-full max-w-md py-8 space-y-5">
          {/* Mobile Mini Couple Banner */}
          <div className="lg:hidden relative overflow-hidden rounded-2xl border border-gold/35 velvet-crimson-bg p-3.5 text-white shadow-card flex items-center gap-3.5">
            <img
              src="/images/couple-cozy-eve.jpg"
              alt="Couple celebrating Christmas Eve"
              className="h-14 w-16 shrink-0 rounded-xl object-cover ring-1 ring-gold/60"
            />
            <div className="min-w-0">
              <p className="font-script text-xl text-gold leading-none">
                Christmas Together ♡
              </p>
              <p className="mt-1 text-xs text-white/85">
                16 festive templates, live partner cursors &amp; video calls.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-gold/35 bg-white/95 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(91,10,19,0.16)] backdrop-blur-md space-y-6 animate-fade-up">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 rounded-full bg-cream-dark/80 p-1 text-xs font-semibold">
              <Link
                href={loginHref}
                className="rounded-full py-2 text-center text-charcoal-muted transition-colors hover:text-burgundy"
              >
                Sign In
              </Link>
              <span className="rounded-full bg-gradient-to-r from-burgundy to-burgundy-deep py-2 text-center text-white shadow-sm">
                Create Account
              </span>
            </div>

            <div className="space-y-1.5 text-center sm:text-left">
              <p className="font-script text-2xl text-burgundy leading-none">
                begin your holiday story
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Create your studio
              </h1>
              <p className="text-xs sm:text-sm text-charcoal-muted">
                Start crafting heartfelt Christmas cards together with your
                favorite person.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-semibold text-charcoal">
                  Your Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-burgundy/65" />
                  <Input
                    id="name"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Claire Bennett"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 rounded-xl border-gold/35 bg-cream/40 pl-10 focus-visible:border-burgundy focus-visible:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-charcoal">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-burgundy/65" />
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl border-gold/35 bg-cream/40 pl-10 focus-visible:border-burgundy focus-visible:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-semibold text-charcoal">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-burgundy/65" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 rounded-xl border-gold/35 bg-cream/40 pl-10 pr-10 focus-visible:border-burgundy focus-visible:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-3 rounded-md p-0.5 text-charcoal-muted hover:text-burgundy"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {strength.level > 0 && (
                  <div className="space-y-1 pt-1">
                    <div className="grid grid-cols-3 gap-1.5">
                      {[1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={cn(
                            'h-1 rounded-full transition-colors',
                            step <= strength.level
                              ? strength.barClass
                              : 'bg-border'
                          )}
                        />
                      ))}
                    </div>
                    <p className="text-[11px] text-charcoal-muted">
                      {strength.label}
                    </p>
                  </div>
                )}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="group relative w-full h-11 overflow-hidden rounded-full bg-gradient-to-r from-burgundy to-burgundy-deep text-white shadow-ruby transition-all duration-200 hover:-translate-y-0.5 hover:from-burgundy-hover hover:to-burgundy-deep hover:shadow-gold"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating studio...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-gold" />
                    Create Free Account
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>

            <p className="text-center text-xs sm:text-sm text-charcoal-muted">
              Already have an account?{' '}
              <Link
                href={loginHref}
                className="font-semibold text-burgundy hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <p className="relative z-10 text-center sm:text-left text-xs text-charcoal-muted">
          Free collaborative Christmas edition. ♡
        </p>
      </div>

      {/* Right Velvet Crimson Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden velvet-crimson-bg px-12 pt-16 pb-12 text-white flex-col justify-between">
        <SnowfallOverlay density="festive" tone="light" />
        <FairyLights count={14} />
        <FloatingHearts tone="gold" className="opacity-55" />
        <GoldSparkles className="opacity-70" />

        <div className="relative z-10 flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
          <Sparkles className="h-4 w-4" />
          DuoWish Studio
        </div>

        <div className="relative z-10 mx-auto max-w-lg space-y-6 text-center">
          {/* Floating Keepsake Polaroid */}
          <div className="relative mx-auto w-72 animate-envelope-float">
            <div className="rounded-2xl bg-cream p-2.5 pb-3.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65)] ring-1 ring-gold/55 rotate-2 transition-transform duration-500 hover:rotate-0">
              <div className="overflow-hidden rounded-xl">
                <img
                  src="/images/couple-cozy-eve.jpg"
                  alt="Happy couple celebrating Christmas Eve together"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-2 font-script text-2xl text-burgundy">
                Christmas Together ♡
              </p>
            </div>
            <div className="absolute -bottom-3 -left-3 flex h-11 w-11 items-center justify-center rounded-full wax-seal-gradient border border-gold/60 text-gold shadow-lg">
              <Heart className="h-5 w-5 fill-gold text-gold animate-heartbeat" />
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-serif text-4xl font-semibold leading-tight">
              Two hearts, one{' '}
              <span className="italic text-gold-shimmer animate-shimmer-text">
                shared canvas
              </span>
              .
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              Design the front cover and inside spread simultaneously, chat and
              hop on video together, upload couple photos, and seal it in a
              crimson envelope.
            </p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-gold/25 bg-white/10 p-3.5 backdrop-blur-md">
            <p className="font-serif text-lg font-semibold text-gold">
              16 Designs
            </p>
            <p className="text-[11px] text-white/80 mt-0.5">
              Romantic &amp; photo Christmas cards
            </p>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-white/10 p-3.5 backdrop-blur-md">
            <p className="flex items-center gap-1 font-serif text-lg font-semibold text-gold">
              <Video className="h-4 w-4" />
              Call &amp; Chat
            </p>
            <p className="text-[11px] text-white/80 mt-0.5">
              Live video, voice &amp; studio chat
            </p>
          </div>
          <div className="rounded-2xl border border-gold/25 bg-white/10 p-3.5 backdrop-blur-md">
            <p className="font-serif text-lg font-semibold text-gold">
              Wax Seal
            </p>
            <p className="text-[11px] text-white/80 mt-0.5">
              Secret love notes &amp; envelope
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <SignupContent />
    </Suspense>
  );
}
