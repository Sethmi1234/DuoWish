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
  ArrowRight,
  ArrowLeft,
  Heart,
  Eye,
  EyeOff,
  Sparkles,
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

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const signupHref = `/signup${
    callbackUrl !== '/dashboard'
      ? `?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : ''
  }`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Invalid email or password. Please try again.');
        setLoading(false);
        return;
      }

      toast.success('Welcome back to DuoWish');
      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError('Something went wrong while signing in.');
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
              src="/images/couple-sidebar.jpg"
              alt="Couple celebrating Christmas"
              className="h-14 w-14 shrink-0 rounded-xl object-cover object-top ring-1 ring-gold/60"
            />
            <div className="min-w-0">
              <p className="font-script text-xl text-gold leading-none">
                Together Always ♡
              </p>
              <p className="mt-1 text-xs text-white/85">
                Jump back into your private Christmas card studio.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-gold/35 bg-white/95 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(91,10,19,0.16)] backdrop-blur-md space-y-6 animate-fade-up">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 rounded-full bg-cream-dark/80 p-1 text-xs font-semibold">
              <span className="rounded-full bg-gradient-to-r from-burgundy to-burgundy-deep py-2 text-center text-white shadow-sm">
                Sign In
              </span>
              <Link
                href={signupHref}
                className="rounded-full py-2 text-center text-charcoal-muted transition-colors hover:text-burgundy"
              >
                Create Account
              </Link>
            </div>

            <div className="space-y-1.5 text-center sm:text-left">
              <p className="font-script text-2xl text-burgundy leading-none">
                welcome back, love
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Sign in to DuoWish
              </h1>
              <p className="text-xs sm:text-sm text-charcoal-muted">
                Continue designing your shared Christmas cards &amp; keepsakes.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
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
                    placeholder="••••••••"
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
                    Signing in...
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4 fill-gold/40 text-gold" />
                    Sign In to Studio
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>

            <p className="text-center text-xs sm:text-sm text-charcoal-muted">
              New to DuoWish?{' '}
              <Link
                href={signupHref}
                className="font-semibold text-burgundy hover:underline"
              >
                Create a free account
              </Link>
            </p>
          </div>
        </div>

        <p className="relative z-10 text-center sm:text-left text-xs text-charcoal-muted">
          Create something beautiful, together. ♡
        </p>
      </div>

      {/* Right Romantic Velvet Crimson Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden velvet-crimson-bg px-12 pt-16 pb-12 text-white flex-col justify-between">
        <SnowfallOverlay density="festive" tone="light" />
        <FairyLights count={14} />
        <FloatingHearts tone="gold" className="opacity-55" />
        <GoldSparkles className="opacity-70" />

        <div className="relative z-10 flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
          <Sparkles className="h-4 w-4" />
          Romantic Holiday Studio
        </div>

        <div className="relative z-10 mx-auto max-w-lg space-y-6 text-center">
          {/* Floating Keepsake Polaroid */}
          <div className="relative mx-auto w-64 animate-envelope-float">
            <div className="rounded-2xl bg-cream p-2.5 pb-3.5 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65)] ring-1 ring-gold/55 -rotate-2 transition-transform duration-500 hover:rotate-0">
              <div className="overflow-hidden rounded-xl">
                <img
                  src="/images/couple-sidebar.jpg"
                  alt="Couple smiling together in snowy Christmas portrait"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
              <p className="mt-2 font-script text-2xl text-burgundy">
                Together Always ♡
              </p>
            </div>
            <div className="absolute -bottom-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full wax-seal-gradient border border-gold/60 text-gold shadow-lg">
              <Heart className="h-5 w-5 fill-gold text-gold animate-heartbeat" />
            </div>
          </div>

          <blockquote className="font-serif text-3xl leading-snug text-white">
            “Distance only means so much when you can sit in the same{' '}
            <span className="italic text-gold-shimmer animate-shimmer-text">
              cozy room
            </span>{' '}
            and craft a memory side by side.”
          </blockquote>
        </div>

        <div className="relative z-10 rounded-2xl border border-gold/30 bg-white/10 p-5 backdrop-blur-md">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gold">
            <Heart className="h-3.5 w-3.5 fill-gold" />
            Tip for Couples
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/85">
            After signing in, open any card and click “Invite Partner” to share
            a private link—then hop on a live video call &amp; chat while you
            design together.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <LoginContent />
    </Suspense>
  );
}
